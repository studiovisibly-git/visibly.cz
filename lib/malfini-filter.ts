import type { BrandIndex, CatalogFilters, MalfiniCatalog } from "./malfini";

export type CatalogIndex = { brands: BrandIndex; categories: Record<string, string[]> };
export type CatalogMembership = Record<"category" | "trademark", Record<string, string[]>>;

/** Dodavatel vyjmenovává modely v kategorii a značce. Karty potřebují opačný směr. */
export function indexModels(catalog: MalfiniCatalog, membership: CatalogMembership): CatalogIndex {
  const brands: BrandIndex = {};
  const categories: Record<string, string[]> = {};
  for (const facet of catalog.facets) {
    if (facet.code === "trademark") {
      for (const option of facet.options) {
        for (const model of membership.trademark[option.code] ?? []) brands[model] = option.name;
      }
    }
    if (facet.code === "category") {
      for (const option of facet.options) {
        for (const model of membership.category[option.code] ?? []) (categories[model] ??= []).push(option.code);
      }
    }
  }
  return { brands, categories };
}

/** Při neúplném zařazení modelů musí výběr podle značky nebo kategorie ověřit API. */
export function filterCatalog(
  catalog: MalfiniCatalog,
  index: CatalogIndex,
  { category, trademark, color }: CatalogFilters,
): MalfiniCatalog | null {
  const brands = catalog.facets.find(f => f.code === "trademark")?.options ?? [];
  const brandCodes = new Map(brands.map(b => [b.name, b.code]));
  const available: Record<string, Set<string>> = {
    trademark: new Set(), category: new Set(), color: new Set(),
  };

  let incomplete = false;
  const groups = catalog.groups.map(group => ({
    ...group,
    products: group.products.filter(product => {
      const categories = index.categories[product.code];
      const brand = brandCodes.get(index.brands[product.code]);
      if (!categories?.length || !brand) incomplete = true;
      const byType = !category || categories?.includes(category);
      const byBrand = !trademark || brand === trademark;
      const byColor = !color || product.colors.includes(color);

      // V každém filtru zachováme i ostatní možnosti vyhovující zbylým dvěma.
      if (byType && byColor && brand) available.trademark.add(brand);
      if (byBrand && byColor) categories?.forEach(code => available.category.add(code));
      if (byBrand && byType) product.colors.forEach(code => available.color.add(code));
      return byType && byBrand && byColor;
    }),
  })).filter(group => group.products.length);

  if (incomplete && (category || trademark)) return null;
  const selected: Record<string, string | undefined> = { category, trademark, color };
  const facets = catalog.facets.map(facet => ({
    ...facet,
    options: facet.options.filter(option =>
      (incomplete && facet.code !== "color") || selected[facet.code] === option.code ||
      (available[facet.code]?.has(option.code) ?? true),
    ),
  }));
  return { ...catalog, groups, facets };
}
