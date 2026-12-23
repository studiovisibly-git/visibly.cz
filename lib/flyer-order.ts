/** Rozměry rozloženého listu v mm. Pořadí stran určuje také směr skládání. */
export const flyerFormats = {
  A6: [105, 148],
  DL: [99, 210],
  A5: [148, 210],
  A4: [210, 297],
} as const;

export const flyerPapers = {
  ofset: "Nenatíraný papír",
  matny: "Matná křída",
  lesk: "Lesklá křída",
} as const;

const printSides = { "1": "Jednostranný tisk", "2": "Oboustranný tisk" };
const folds = {
  bez: "Bez skladu",
  pul: "Přehyb na polovinu",
  z: "Sklad do Z (harmonika)",
  c: "Sklad do C (zavinutí)",
};

export type FlyerPaper = keyof typeof flyerPapers;
export type FlyerSides = keyof typeof printSides;
export type FlyerFold = keyof typeof folds;

function isChoice<T extends object>(options: T, value: string | null): value is keyof T & string {
  return typeof value === "string" && Object.hasOwn(options, value);
}

export const flyerMm = (value: string) => /^\d{1,5}$/.test(value) ? Number(value) : 0;
export const flyerCount = (value: string) => /^\d{1,6}$/.test(value) ? Number(value) : 0;

export function flyerPaperHref(paper: FlyerPaper) {
  const choice = isChoice(flyerPapers, paper) ? `&papir=${paper}` : "";
  return `/kontakt?sluzba=letaky${choice}#poptavka`;
}

export function flyerOrder(
  width: string, height: string, pieces: string, compare: string,
  paper: FlyerPaper | undefined, sides: FlyerSides, fold: FlyerFold,
) {
  if (!isChoice(printSides, sides) || !isChoice(folds, fold) ||
      (paper !== undefined && !isChoice(flyerPapers, paper))) return null;
  const w = flyerMm(width), h = flyerMm(height);
  const count = flyerCount(pieces);
  const other = compare === "" ? null : flyerCount(compare);
  if (!w || !h || !count || other === 0 || other === count) return null;

  const format = Object.entries(flyerFormats).find(([, [a, b]]) =>
    (w === a && h === b) || (w === b && h === a)
  )?.[0] ?? null;
  const dimensions = `${w} × ${h} mm`;
  const size = format ? `${format} (${dimensions})` : dimensions;
  const comparison = other ? `&porovnat=${other}` : "";
  const choice = paper ? `&papir=${paper}` : "";
  const href = `/kontakt?sluzba=letaky&sirka=${w}&vyska=${h}&pocet=${count}${comparison}${choice}&strany=${sides}&sklad=${fold}#poptavka`;
  return { w, h, count, compare: other, format, size, href };
}

/** Volbu samotného papíru lze předat i bez rozměrů. Neúplný výpočet nepřebíráme. */
export function flyerFields(params: Pick<URLSearchParams, "get" | "getAll" | "has">) {
  if (params.get("sluzba") !== "letaky" || params.getAll("sluzba").length !== 1 ||
      params.has("produkt") || params.has("vyber") || params.has("realizace")) return null;

  const paper = params.get("papir");
  if (paper !== null && (!isChoice(flyerPapers, paper) || params.getAll("papir").length !== 1)) return null;
  const stock = paper ? `Papír: ${flyerPapers[paper]}\n` : "";
  const keys = ["sirka", "vyska", "pocet", "porovnat", "strany", "sklad"];
  if (!keys.some(key => params.has(key))) return { description: stock, rozmer: "", pocet: "" };
  if (keys.some(key => params.getAll(key).length > 1) || params.get("porovnat") === "") return null;

  const sides = params.get("strany"), fold = params.get("sklad");
  if (!isChoice(printSides, sides) || !isChoice(folds, fold)) return null;
  const order = flyerOrder(
    params.get("sirka") ?? "", params.get("vyska") ?? "", params.get("pocet") ?? "",
    params.get("porovnat") ?? "", paper ?? undefined, sides, fold,
  );
  if (!order) return null;
  const direction = fold === "bez" ? "" : " podél výšky listu. Rozměr je před složením";
  const description = `${printSides[sides]}. ${folds[fold]}${direction}.\n${stock}`;
  const pocet = order.compare ? `Porovnat ${order.count} a ${order.compare} ks` : String(order.count);
  return { description, rozmer: order.size, pocet };
}
