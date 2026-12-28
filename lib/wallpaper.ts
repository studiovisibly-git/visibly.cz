const motifs = { les: "Horský les", kvetiny: "Květy", tvary: "Geometrie", vlastni: "Vlastní motiv" };
const surfaces = { hladka: "Hladká stěna.", hruba: "Hrubá stěna.", nevim: "Potřebuji poradit s povrchem stěny." };

export type Wallpaper = {
  width: number;
  height: number;
  motif: keyof typeof motifs;
  surface: keyof typeof surfaces;
  install: boolean;
  x: number;
  y: number;
  zoom: number;
};

function inRange(value: number, min: number, max: number) {
  return Number.isInteger(value) && value >= min && value <= max;
}

type Candidate = Omit<Wallpaper, "motif" | "surface" | "install"> & {
  motif: string;
  surface: string;
  install: boolean | null;
};

function valid(value: Candidate): value is Wallpaper {
  return !!value && inRange(value.width, 30, 2000) && inRange(value.height, 30, 600) &&
    typeof value.motif === "string" && Object.hasOwn(motifs, value.motif) &&
    typeof value.surface === "string" && Object.hasOwn(surfaces, value.surface) &&
    typeof value.install === "boolean" &&
    inRange(value.x, 0, 100) && inRange(value.y, 0, 100) && inRange(value.zoom, 100, 200);
}

/** Vlastní obrázek zůstává u zákazníka. Do odkazu patří pouze nastavení náhledu. */
export function wallpaperUrl(value: Wallpaper): string {
  if (!valid(value)) return "/kontakt?sluzba=tapety#poptavka";
  const query = new URLSearchParams({
    sluzba: "tapety", sirka: String(value.width), vyska: String(value.height),
    motiv: value.motif, povrch: value.surface, montaz: value.install ? "1" : "0",
    x: String(value.x), y: String(value.y), zoom: String(value.zoom),
  });
  return `/kontakt?${query}#poptavka`;
}

export function wallpaperFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== "tapety" ||
      ["produkt", "vyber", "realizace", "predmety", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "tiskovina", "papir", "pobocky", "darek", "prilezitost", "varianta", "strany", "grafika", "akce", "predani"]
        .some(key => params.has(key))) return null;

  const integer = (key: string) => {
    const value = single(key);
    return /^(0|[1-9]\d{0,3})$/.test(value) ? Number(value) : NaN;
  };
  const install = single("montaz");
  const order = {
    width: integer("sirka"), height: integer("vyska"), motif: single("motiv"), surface: single("povrch"),
    install: install === "1" ? true : install === "0" ? false : null,
    x: integer("x"), y: integer("y"), zoom: integer("zoom"),
  };

  const question = "Jakou tapetu potřebujete?";
  const files = "Přidejte fotku celé stěny a detail povrchu. Soubory můžete přiložit i k odpovědi na potvrzovací e-mail.";
  if (!valid(order)) {
    return {
      description: "", rozmer: "", pocet: "", question, files,
      hint: "Popište motiv a povrch stěny. Pokud chcete i lepení, připište město nebo obec.",
    };
  }

  const area = (order.width * order.height / 10000).toLocaleString("cs-CZ", { maximumFractionDigits: 4 });
  const own = order.motif === "vlastni";
  const description = [
    `Plocha stěny v náhledu ${area} m².`,
    own ? "Vlastní motiv." : `Ilustrační motiv – ${motifs[order.motif]}.`,
    `Výřez – ${order.x} % zleva, ${order.y} % shora, přiblížení ${order.zoom} %.`,
    surfaces[order.surface],
    order.install ? "Prosím o tisk i nalepení tapety." : "Prosím o tisk bez lepení.",
  ].join("\n") + "\n";
  return {
    description, rozmer: `${order.width} × ${order.height} cm`, pocet: "1", question,
    hint: (order.install ? "Uveďte město nebo obec, kde máme tapetu nalepit." : "Napište, kde si tapetu převezmete.")
      + " Připište, jestli jsou na stěně okna, dveře nebo zásuvky.",
    files: (own ? "Obrázek z náhledu se neodesílá. Vložte prosím odkaz na originál. " : "") + files,
  };
}
