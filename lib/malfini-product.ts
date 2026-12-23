import { cache } from "react";
import { getCatalog, getProductDetail, type MalfiniColor, type MalfiniDetail, type MalfiniProduct } from "./malfini";
import { getCatalogIndex } from "./malfini-index";

/** Vše, co potřebuje stránka i modál produktu — poskládané na serveru. */
export type ProductPage = {
  product: MalfiniProduct;
  colors: Record<string, MalfiniColor>;
  brand?: string;
  /** Barva, kterou stránka opravdu ukazuje — z adresy, nebo první v řadě. */
  color: string;
  detail: MalfiniDetail | null;
};

/** Pro metadata a obsah téže stránky stačí načíst variantu jednou. */
export const getProductPage = cache(async (code: string, colorCode?: string): Promise<ProductPage | null> => {
  const catalog = await getCatalog();
  if (!catalog) return null;

  const wanted = code.toLowerCase();
  const product = catalog.groups
    .flatMap((g) => g.products)
    .find((p) => p.code.toLowerCase() === wanted);
  if (!product) return null;

  /* Barvu z adresy bereme jen tehdy, když ji produkt opravdu má — jinak by
     ceník i fotka byly prázdné. */
  const asked = colorCode?.toLowerCase() ?? "";
  const color = asked && product.colors.includes(asked) ? asked : (product.colors[0] ?? "");

  const [{ brands }, detail] = await Promise.all([
    getCatalogIndex(catalog),
    getProductDetail(product.code, color),
  ]);

  return { product, colors: catalog.colors, brand: brands[product.code], color, detail };
});
