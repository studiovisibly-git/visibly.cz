import type { MalfiniProduct } from "./malfini";

// Kódy filtrů dodavatele a názvy ve výběru Visibly.
export const textileCategories = [
  ["t-shirts", "Trička"], ["polo-shirts", "Polokošile"], ["sweatshirts", "Mikiny"],
  ["bags", "Tašky"], ["caps", "Čepice"], ["jackets-vests", "Bundy a vesty"],
] as const;

// V úvodu ukazujeme stejnou variantu jako v katalogu bez filtru barvy.
export const featuredTextiles = [
  ["129", "01"], ["900", "10"], ["305", "06"], ["431", "02"],
  ["259", "00"], ["522", "07"], ["903", "44"], ["922", "01"],
  ["141", "07"], ["813", "05"], ["101", "00"], ["414", "12"],
] as const;

export function displayColor(product: MalfiniProduct) {
  const preferred = featuredTextiles.find(([code]) => code === product.code)?.[1];
  return preferred && product.colors.includes(preferred) ? preferred : product.colors[0] ?? "00";
}
