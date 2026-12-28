export const CUT_SLUG = "rezana-grafika";

const surfaces = { sklo: "Na sklo", auto: "Na auto", deska: "Na desku", interier: "Do interiéru" };
const motifs = { napis: "Nápis", logo: "Logo", symbol: "Piktogram" };
const colors = { bila: "Bílá fólie", cerna: "Černá fólie", zlata: "Zlatá fólie", cervena: "Červená fólie", vlastni: "Jiný odstín fólie" };
const installs = { montaz: "Prosím o montáž", sam: "Grafiku si nalepím svépomocí" };

export type CutOrder = {
  surface: keyof typeof surfaces | null;
  motif: keyof typeof motifs | null;
  color: keyof typeof colors | null;
  install: keyof typeof installs | null;
  width: string;
  height: string;
  count: string;
};

function option<T extends string>(labels: Record<T, string>, value: string | null): value is T {
  return typeof value === "string" && Object.hasOwn(labels, value);
}

export function cutSize(value: string): number | null {
  if (typeof value !== "string" || !/^\d{1,4}([.,]\d)?$/.test(value)) return null;
  const cm = Number(value.replace(",", "."));
  return cm > 0 && cm <= 9999 ? cm : null;
}

export function cutCount(value: string): number | null {
  return typeof value === "string" && /^\d{1,6}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

export function cutInquiryUrl(order: CutOrder | null) {
  const query = new URLSearchParams({ sluzba: CUT_SLUG });
  if (order) {
    const { surface, motif, color, install } = order;
    const width = cutSize(order.width), height = cutSize(order.height), count = cutCount(order.count);
    if (option(surfaces, surface)) query.set("povrch", surface);
    if (option(motifs, motif)) query.set("motiv", motif);
    if (option(colors, color)) query.set("barva", color);
    if (option(installs, install)) query.set("lepeni", install);
    if (width) query.set("sirka", String(width));
    if (height) query.set("vyska", String(height));
    if (count) query.set("pocet", String(count));
  }
  return `/kontakt?${query}#poptavka`;
}

export function cutFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== CUT_SLUG ||
      ["produkt", "vyber", "realizace", "predmety", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "folie", "skla", "tiskovina", "papir", "pobocky", "darek", "prilezitost", "varianta", "strany",
        "grafika", "material", "podklad", "montaz"].some(key => params.has(key))) return null;

  const surface = single("povrch"), motif = single("motiv"), color = single("barva"), install = single("lepeni");
  let description = "";
  if (option(motifs, motif)) description += motifs[motif] + "\n";
  if (option(surfaces, surface)) description += surfaces[surface] + "\n";
  if (option(colors, color)) description += colors[color] + "\n";
  if (option(installs, install)) description += installs[install] + "\n";

  // Stačí i jediný rozměr. Druhý se určí z poměru stran dodané grafiky.
  const width = cutSize(single("sirka"))?.toString().replace(".", ",");
  const height = cutSize(single("vyska"))?.toString().replace(".", ",");
  const count = cutCount(single("pocet"));
  let hint = surface === "sklo" ? "Napište, ze které strany skla má být grafika čitelná."
    : surface === "auto" ? "Připište značku a model vozu a kam na něj grafika přijde."
    : surface === "deska" ? "Z čeho je deska a bude venku, nebo uvnitř?"
    : surface === "interier" ? "Popište povrch, třeba hladké dveře nebo malovanou stěnu."
    : "Popište povrch a kam na něj grafika přijde.";
  if (color === "vlastni") hint += " Upřesněte odstín.";
  if (install === "montaz") hint += " Doplňte obec montáže.";

  return {
    description, pocet: count ? String(count) : "",
    rozmer: width && height ? `${width} × ${height} cm` : width ? `šířka ${width} cm` : height ? `výška ${height} cm` : "",
    question: motif === "napis" ? "Jak přesně má nápis znít?" : "Co máme z fólie vyřezat?",
    hint,
    files: "Pomůže fotka celé plochy a grafika v křivkách, třeba v PDF nebo SVG. Soubory můžete přiložit i k odpovědi na potvrzovací e-mail.",
  };
}
