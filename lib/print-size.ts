import type { BannerDistance } from "./banner-reading";

/** Centimetry ve formuláři i v odkazu. Přijímáme desetinnou čárku i tečku. */
export function printDimension(value: string | null) {
  return value && /^\d{1,5}([.,]\d)?$/.test(value) ? Number(value.replace(",", ".")) : 0;
}

export function printSize(width: string | null, height: string | null) {
  const w = printDimension(width), h = printDimension(height);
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

export function bannerCount(value: string | null) {
  return value && /^\d{1,4}$/.test(value) ? Number(value) : 0;
}

/** Modelový lem vede po celém obvodu každého kusu. Neurčuje počet ani rozteč ok. */
export function bannerSize(width: string | null, height: string | null, quantity: string | null, distance?: BannerDistance) {
  const size = printSize(width, height);
  const count = bannerCount(quantity);
  if (!size || !count) return null;
  // Desetiny cm převedeme na celé milimetry a zaokrouhlíme až součet.
  const w = Math.round(size.w * 10), h = Math.round(size.h * 10);
  const sqm = w * h * count / 1_000_000;
  const edge = 2 * (w + h) * count / 1000;
  const format = (n: number) => n < .01 ? "< 0,01" : n.toLocaleString("cs-CZ", { maximumFractionDigits: 2 });
  return {
    ...size, count,
    area: format(sqm), hem: format(edge),
    href: `/kontakt?sluzba=bannery-a-plachty&sirka=${size.w}&vyska=${size.h}&pocet=${count}${distance ? "&vzdalenost=" + distance : ""}#poptavka`,
  };
}
