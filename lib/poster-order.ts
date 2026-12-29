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

export type PosterValues = {
  width: string;
  height: string;
  pieces: string;
  compare: string;
  paper?: PosterPaper;
};

// Celý rozpis musí nechat místo pro další pokyny ve formuláři.
export const maxPosterItems = 12;

/** Z velkoformátu přichází celá trojice, už přepočtená na milimetry. */
export function readPosterSize(params: Params): PosterValues | null {
  if (["format", "orientace", "sluzba", "plakat", "papir", "porovnat"].some(key => params.has(key)) ||
      ["sirka", "vyska", "pocet"].some(key => params.getAll(key).length !== 1)) return null;
  const order = posterOrder(params.get("sirka")!, params.get("vyska")!, params.get("pocet")!);
  if (!order) return null;
  return { width: String(order.w), height: String(order.h), pieces: String(order.count), compare: "" };
}

export function posterItem({ width, height, pieces, compare, paper }: PosterValues) {
  const order = posterOrder(width, height, pieces, compare, paper);
  return order && { ...order, paper };
}

/** První položka zachovává původní odkaz. Další formáty nesou rozměry, náklad, porovnání a papír. */
export function posterBatch(items: ReturnType<typeof posterItem>[]) {
  if (!items.length || items.length > maxPosterItems || !items.every(item => item !== null)) return null;
  const extra = items.slice(1).map(({ w, h, count, compare, paper }) =>
    `&plakat=${[w, h, count, compare, paper].join(",")}`
  ).join("");
  const href = items[0].href.replace("#poptavka", extra + "#poptavka");
  const total = items.some(item => item.compare) ? null : items.reduce((sum, item) => sum + item.count, 0);
  return { href, items, total };
}

function readExtra(value: string) {
  const fields = value.split(",");
  if (fields.length !== 5) return null;
  const [width, height, pieces, compare, paper] = fields;
  if (paper !== "" && !isPaper(paper)) return null;
  return posterItem({ width, height, pieces, compare, paper: paper || undefined });
}

/** Papír lze vybrat samostatně. Rozpis s neúplnou položkou nepřebíráme ani zčásti. */
export function posterFields(params: Params) {
  if (params.get("sluzba") !== "plakaty" || params.getAll("sluzba").length !== 1 ||
      params.has("produkt") || params.has("vyber") || params.has("realizace")) return null;

  const paper = params.get("papir");
  if (paper !== null && (!isPaper(paper) || params.getAll("papir").length !== 1)) return null;
  const description = paper ? `Papír: ${posterPapers[paper]}\n` : "";
  const keys = ["sirka", "vyska", "pocet", "porovnat"];
  const extra = params.getAll("plakat");
  if (!extra.length && !keys.some(key => params.has(key))) return { description, rozmer: "", pocet: "" };
  if (extra.length >= maxPosterItems || keys.some(key => params.getAll(key).length > 1) || params.get("porovnat") === "") return null;
  const order = posterItem({
    width: params.get("sirka") ?? "", height: params.get("vyska") ?? "", pieces: params.get("pocet") ?? "",
    compare: params.get("porovnat") ?? "", paper: paper ?? undefined,
  });
  if (!order) return null;
  if (!extra.length) {
    const pocet = order.compare ? `Porovnat ${order.count} a ${order.compare} ks` : String(order.count);
    return { description, rozmer: order.size, pocet };
  }

  const batch = posterBatch([order, ...extra.map(readExtra)]);
  if (!batch) return null;
  const lines = batch.items.map(({ size, count, compare, paper }) => {
    const quantity = compare ? `porovnat ${count} a ${compare} ks` : `${count} ks`;
    const stock = paper ? posterPapers[paper] : "s výběrem papíru prosím poradit";
    return `${size} – ${quantity}, ${stock}\n`;
  });
  const sizes = batch.items.map(item => item.format && item.format !== "50 × 70" ? item.format : item.size).join(" + ");
  return {
    description: lines.join(""),
    rozmer: sizes.length <= 100 ? sizes : `${lines.length} položek dle zadání`,
    pocet: batch.total ? `${batch.total} ks celkem` : "Porovnat náklady dle zadání",
  };
}
