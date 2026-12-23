/** Rozměry papíru v mm. Rám 50 × 70 cm je o 7 mm kratší než B2. */
export const posterFormats = {
  A4: [210, 297],
  A3: [297, 420],
  A2: [420, 594],
  A1: [594, 841],
  A0: [841, 1189],
  B3: [353, 500],
  B2: [500, 707],
  B1: [707, 1000],
  B0: [1000, 1414],
  "50 × 70": [500, 700],
} as const;

export const posterPapers = {
  vylep: "Plakátový papír na výlep",
  matny: "Silnější matný papír",
  foto: "Fotopapír",
} as const;
export type PosterPaper = keyof typeof posterPapers;

function isPaper(value: string): value is PosterPaper {
  return Object.hasOwn(posterPapers, value);
}

export function posterPaperHref(paper: PosterPaper) {
  const choice = isPaper(paper) ? `&papir=${paper}` : "";
  return `/kontakt?sluzba=plakaty${choice}#poptavka`;
}

export const posterMm = (value: string) => /^\d{1,5}$/.test(value) ? Number(value) : 0;
export const posterCount = (value: string) => /^\d{1,6}$/.test(value) ? Number(value) : 0;

export function posterOrder(width: string, height: string, pieces: string, compare = "", paper?: PosterPaper) {
  if (paper !== undefined && !isPaper(paper)) return null;
  const w = posterMm(width), h = posterMm(height);
  const count = posterCount(pieces);
  const other = compare === "" ? null : posterCount(compare);
  if (!w || !h || !count || other === 0 || other === count) return null;

  const format = Object.entries(posterFormats).find(([, [a, b]]) =>
    (w === a && h === b) || (w === b && h === a)
  )?.[0] ?? null;
  const dimensions = `${w} × ${h} mm`;
  const size = format && format !== "50 × 70" ? `${format} (${dimensions})` : dimensions;
  const comparison = other ? `&porovnat=${other}` : "";
  const choice = paper ? `&papir=${paper}` : "";
  const href = `/kontakt?sluzba=plakaty&sirka=${w}&vyska=${h}&pocet=${count}${comparison}${choice}#poptavka`;
  return { w, h, count, compare: other, format, size, href };
}

type Params = Pick<URLSearchParams, "get" | "getAll" | "has">;

/** Papír lze vybrat samostatně. Rozměry a oba náklady přebíráme jen společně. */
export function posterFields(params: Params) {
  if (params.get("sluzba") !== "plakaty" || params.getAll("sluzba").length !== 1 ||
      params.has("produkt") || params.has("vyber") || params.has("realizace")) return null;

  const paper = params.get("papir");
  if (paper !== null && (!isPaper(paper) || params.getAll("papir").length !== 1)) return null;
  const description = paper ? `Papír: ${posterPapers[paper]}\n` : "";
  const keys = ["sirka", "vyska", "pocet", "porovnat"];
  if (!keys.some(key => params.has(key))) return { description, rozmer: "", pocet: "" };
  if (keys.some(key => params.getAll(key).length > 1) || params.get("porovnat") === "") return null;
  const order = posterOrder(
    params.get("sirka") ?? "", params.get("vyska") ?? "", params.get("pocet") ?? "", params.get("porovnat") ?? "",
  );
  if (!order) return null;
  const pocet = order.compare ? `Porovnat ${order.count} a ${order.compare} ks` : String(order.count);
  return { description, rozmer: order.size, pocet };
}
