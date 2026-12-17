/** Text do zadání bereme jen ze známých položek nabídky. */
export const objectNames = {
  propisky: "Propisky",
  metry: "Metry",
  cedulky: "Cedulky",
  privesky: "Klíčenky",
  elektronika: "USB disky a powerbanky",
  kryty: "Kryty na mobil",
  plakety: "Plakety",
  stitky: "Výrobní štítky",
} as const;

export type PrintObject = keyof typeof objectNames;

export function objectInquiry(ids: PrintObject[]) {
  return ids.length ? `/kontakt?sluzba=potisk-predmetu&predmety=${ids.join(",")}#poptavka` : null;
}

export function objectDescription(param: string | null) {
  if (!param) return "";
  const keys = new Set(param.split(","));
  return Array.from(keys)
    .filter((key): key is PrintObject => Object.hasOwn(objectNames, key))
    .map(key => `• ${objectNames[key]}`).join("\n");
}
