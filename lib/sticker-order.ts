export type StickerShape = "kruh" | "obdelnik" | "obrys";

export function millimetres(value: string | null) {
  return value && /^\d{1,4}([.,]\d)?$/.test(value) ? Number(value.replace(",", ".")) : 0;
}

export function stickerCount(value: string | null, kind: "pieces" | "designs") {
  const pattern = kind === "pieces" ? /^\d{1,6}$/ : /^\d{1,3}$/;
  return value && pattern.test(value) ? Number(value) : 0;
}

/** Šířka u kruhu znamená průměr. Počet kusů zadáváme pro každý motiv zvlášť. */
export function stickerOrder(
  shape: string | null,
  width: string | null,
  height: string | null,
  pieces: string | null,
  designs: string | null,
) {
  if (shape !== "kruh" && shape !== "obdelnik" && shape !== "obrys") return null;
  const w = millimetres(width);
  const h = shape === "kruh" ? w : millimetres(height);
  const count = stickerCount(pieces, "pieces");
  const variants = stickerCount(designs, "designs");
  if (!w || !h || !count || !variants) return null;

  const mm = (value: number) => value.toString().replace(".", ",");
  const size = shape === "kruh"
    ? `Kruh, Ø ${mm(w)} mm`
    : `${shape === "obdelnik" ? "Obdélník" : "Po obrysu"}, ${mm(w)} × ${mm(h)} mm`;
  const total = count * variants;
  const number = (value: number) => value.toLocaleString("cs-CZ");
  const breakdown = variants === 1 ? "1 motiv" : `${variants} ${variants < 5 ? "motivy" : "motivů"} po ${number(count)} ks`;
  const quantity = `${number(total)} ks (${breakdown})`;
  const dimensions = shape === "kruh" ? `sirka=${w}` : `sirka=${w}&vyska=${h}`;
  const href = `/kontakt?sluzba=samolepky-a-folie&tvar=${shape}&${dimensions}&pocet=${count}&motivy=${variants}#poptavka`;
  return { w, h, total, size, quantity, href };
}

/** Z neúplného odkazu nepřebíráme žádné rozměry ani počty. */
export function stickerFields(params: Pick<URLSearchParams, "get">) {
  const order = stickerOrder(
    params.get("tvar"), params.get("sirka"), params.get("vyska"), params.get("pocet"), params.get("motivy"),
  );
  return order ? { rozmer: order.size, pocet: order.quantity } : null;
}
