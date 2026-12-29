export type StickerShape = "kruh" | "obdelnik" | "obrys";
type Params = Pick<URLSearchParams, "get" | "getAll" | "has">;

// I se šestimístnými náklady musí v zadání zbýt prostor pro povrch, dokončení a termín.
export const maxStickerBreakdown = 100;

export function millimetres(value: string | null) {
  return value && /^\d{1,4}([.,]\d)?$/.test(value) ? Number(value.replace(",", ".")) : 0;
}

export function stickerCount(value: string | null, kind: "pieces" | "designs") {
  const pattern = kind === "pieces" ? /^\d{1,6}$/ : /^\d{1,3}$/;
  return value && pattern.test(value) ? Number(value) : 0;
}

/** Velkoformát předává jeden obdélníkový motiv v mm. Návody mají vlastní volby. */
export function stickerFromQuery(params: Params) {
  if (["etiketa", "vyrez", "qr", "motivy", "naklady", "tvar"].some(key => params.has(key)) ||
      ["sirka", "vyska", "pocet"].some(key => params.getAll(key).length !== 1)) return null;
  const width = millimetres(params.get("sirka"));
  const height = millimetres(params.get("vyska"));
  const pieces = stickerCount(params.get("pocet"), "pieces");
  if (!width || !height || !pieces) return null;
  return {
    width: String(width).replace(".", ","), height: String(height).replace(".", ","),
    pieces: String(pieces), designs: "1",
  };
}

/** Šířka u kruhu znamená průměr. Náklad je společný nebo rozepsaný v pořadí motivů. */
export function stickerOrder(
  shape: string | null,
  width: string | null,
  height: string | null,
  pieces: string | string[] | null,
  designs: string | null,
) {
  if (shape !== "kruh" && shape !== "obdelnik" && shape !== "obrys") return null;
  const w = millimetres(width);
  const h = shape === "kruh" ? w : millimetres(height);
  const variants = stickerCount(designs, "designs");
  if (!w || !h || !variants) return null;
  if (Array.isArray(pieces) && (pieces.length !== variants || variants > maxStickerBreakdown)) return null;
  const counts = (Array.isArray(pieces) ? pieces : [pieces]).map(value => stickerCount(value, "pieces"));
  if (counts.includes(0)) return null;
  const mixed = counts.some(value => value !== counts[0]);

  const mm = (value: number) => value.toString().replace(".", ",");
  const size = shape === "kruh"
    ? `Kruh, Ø ${mm(w)} mm`
    : `${shape === "obdelnik" ? "Obdélník" : "Po obrysu"}, ${mm(w)} × ${mm(h)} mm`;
  const total = mixed ? counts.reduce((sum, count) => sum + count, 0) : counts[0] * variants;
  const number = (value: number) => value.toLocaleString("cs-CZ");
  const motifs = variants === 1 ? "1 motiv" : `${variants} ${variants < 5 ? "motivy" : "motivů"}`;
  const breakdown = variants === 1 || mixed ? motifs : `${motifs} po ${number(counts[0])} ks`;
  const quantity = `${number(total)} ks (${breakdown})`;
  const dimensions = shape === "kruh" ? `sirka=${w}` : `sirka=${w}&vyska=${h}`;
  const amounts = mixed ? `naklady=${counts.join(",")}` : `pocet=${counts[0]}`;
  const href = `/kontakt?sluzba=samolepky-a-folie&tvar=${shape}&${dimensions}&${amounts}&motivy=${variants}#poptavka`;
  const description = mixed ? counts.map((count, i) => `Motiv ${i + 1} – ${number(count)} ks\n`).join("") : "";
  return { w, h, total, size, quantity, href, ...(description && { description }) };
}

/** Z neúplného odkazu nepřebíráme žádné rozměry ani počty. */
export function stickerFields(params: Params) {
  if (params.get("sluzba") !== "samolepky-a-folie" || params.has("pocet") === params.has("naklady") ||
      ["produkt", "vyber", "realizace", "tiskovina"].some(key => params.has(key)) ||
      ["sluzba", "tvar", "sirka", "vyska", "pocet", "motivy", "naklady"].some(key => params.getAll(key).length > 1)) return null;
  const list = params.get("naklady");
  if (list !== null && list.length > maxStickerBreakdown * 7 - 1) return null;
  const order = stickerOrder(
    params.get("tvar"), params.get("sirka"), params.get("vyska"), list?.split(",") ?? params.get("pocet"), params.get("motivy"),
  );
  return order ? { rozmer: order.size, pocet: order.quantity, ...(order.description && { description: order.description }) } : null;
}
