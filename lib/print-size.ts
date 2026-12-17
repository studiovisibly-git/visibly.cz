/** Centimetry ve formuláři i v odkazu. Přijímáme desetinnou čárku i tečku. */
export function printSize(width: string | null, height: string | null) {
  function cm(value: string | null) {
    return value && /^\d{1,5}([.,]\d)?$/.test(value) ? Number(value.replace(",", ".")) : 0;
  }
  const w = cm(width), h = cm(height);
  if (!w || !h) return null;
  const short = Math.min(w, h);
  const number = (n: number) => n.toString().replace(".", ",");
  const area = w * h / 10000;
  return {
    w, h, short,
    area: area < .01 ? "< 0,01" : number(Number(area.toFixed(2))),
    size: `${number(w)} × ${number(h)} cm`,
    href: `/kontakt?sluzba=velkoformatovy-tisk&sirka=${w}&vyska=${h}#poptavka`,
  };
}
