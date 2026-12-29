export const OUTDOOR_SLUG = "billboardy-a-citylighty";

const kinds = {
  billboard: "Tisk na billboard.",
  citylight: "Tisk do podsvíceného citylightu.",
  jiny: "Tisk na jinou reklamní plochu.",
};
const materials = {
  blueback: "Prosím o tisk na papír blueback.",
  backlit: "Prosím o tisk na materiál backlit.",
  nevim: "Materiál prosím zvolte podle specifikace provozovatele.",
};
const deliveries = {
  vyroba: "Tisk si vyzvednu v Opavě.",
  vylep: "Tisk prosím předejte výlepové firmě.",
  nevim: "Na předání se potřebuji domluvit.",
};

export type OutdoorOrder = {
  kind: keyof typeof kinds;
  material?: keyof typeof materials;
  width: string;
  height: string;
  count: string;
  date: string;
  delivery: keyof typeof deliveries;
};

function option<T extends string>(labels: Record<T, string>, value: string): value is T {
  return typeof value === "string" && Object.hasOwn(labels, value);
}

function acceptsMaterial(kind: string, value?: string): value is keyof typeof materials {
  if (!option(kinds, kind) || !value || !option(materials, value)) return false;
  return value === "nevim" || kind === "jiny" || (kind === "billboard" ? value === "blueback" : value === "backlit");
}

export function outdoorCm(value: string): number | null {
  if (typeof value !== "string" || !/^\d{1,5}([.,]\d)?$/.test(value)) return null;
  const cm = Number(value.replace(",", "."));
  return cm > 0 ? cm : null;
}

export function outdoorCount(value: string): number | null {
  return typeof value === "string" && /^\d{1,6}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

export function outdoorDate(value: string): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return null;
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null;
  const [year, month, day] = value.split("-");
  return `${day}. ${month}. ${year}`;
}

export function outdoorUrl(order: OutdoorOrder | null): string {
  const query = new URLSearchParams({ sluzba: OUTDOOR_SLUG });
  if (order) {
    const { kind, material, width, height, count, date, delivery } = order;
    const w = outdoorCm(width), h = outdoorCm(height), copies = outdoorCount(count);
    if (option(kinds, kind)) query.set("nosic", kind);
    if (acceptsMaterial(kind, material)) query.set("material", material);
    if (w) query.set("sirka", String(w));
    if (h) query.set("vyska", String(h));
    if (copies) query.set("pocet", String(copies));
    if (outdoorDate(date)) query.set("vylep", date);
    if (option(deliveries, delivery)) query.set("predani", delivery);
  }
  return `/kontakt?${query}#poptavka`;
}

export function outdoorFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== OUTDOOR_SLUG ||
      ["produkt", "vyber", "realizace", "predmety", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "tiskovina", "papir", "pobocky", "darek", "prilezitost", "varianta", "strany", "grafika",
        "akce", "motiv", "montaz", "povrch", "zoom"].some(key => params.has(key))) return null;

  const kind = single("nosic"), material = single("material"), delivery = single("predani");
  const width = outdoorCm(single("sirka")), height = outdoorCm(single("vyska"));
  const count = outdoorCount(single("pocet")), date = outdoorDate(single("vylep"));
  const cm = (n: number) => String(n).replace(".", ",");
  const rozmer = width && height ? `${cm(width)} × ${cm(height)} cm`
    : width ? `šířka ${cm(width)} cm` : height ? `výška ${cm(height)} cm` : "";

  let description = "";
  if (option(kinds, kind)) description += kinds[kind] + "\n";
  if (acceptsMaterial(kind, material)) description += materials[material] + "\n";
  // Výlep může proběhnout až několik dní po předání tisku.
  if (date) description += `Datum výlepu – ${date}.\n`;
  if (option(deliveries, delivery)) description += deliveries[delivery] + "\n";

  let hint = delivery === "vylep" ? "Napište, která výlepová firma tisk převezme a kde."
    : delivery === "vyroba" ? "Napište, kdo tisk v Opavě vyzvedne."
    : "Pokud už víte, kdo a kde tisk převezme, připište to.";
  if (!date) hint += " Znáte už datum výlepu? Přidejte ho k zadání.";

  return {
    description, rozmer, pocet: count ? String(count) : "",
    question: kind === "billboard" || kind === "citylight" ? "Co máme vytisknout?" : "Na jakou plochu budeme tisknout?",
    hint,
    files: "Vložte odkaz na složku se specifikací plochy od provozovatele a s tiskovými daty. Soubory můžete přiložit i k odpovědi na potvrzovací e-mail.",
  };
}
