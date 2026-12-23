import { unstable_cache } from "next/cache";
import { CATALOG_REVALIDATE, getCatalog, type MalfiniCatalog } from "./malfini";
import { indexModels, type CatalogIndex, type CatalogMembership } from "./malfini-filter";
import snapshot from "./malfini-facets.json";

export type { CatalogIndex } from "./malfini-filter";

type Facets = Record<"category" | "trademark", string[]>;

// Veřejný katalog visibly.cz u MALFINI. Snímek obsahuje jen přiřazení kódů,
// ceny, barvy a údaje na kartě se z něj nikdy nepřebírají.
async function loadMembership(facets: Facets): Promise<CatalogMembership> {
  const membership: CatalogMembership = { category: {}, trademark: {} };
  const jobs = (["category", "trademark"] as const).flatMap(kind =>
    facets[kind].map(code => ({ kind, code })),
  );
  // Při změně sortimentu necháme běžet nejvýš čtyři dotazy najednou.
  async function worker() {
    for (let job = jobs.pop(); job; job = jobs.pop()) {
      const result = await getCatalog({ [job.kind]: job.code });
      if (!result) {
        jobs.length = 0;
        throw new Error("Nedostupné zařazení modelů MALFINI");
      }
      membership[job.kind][job.code] = result.groups.flatMap(g => g.products.map(p => p.code));
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  return membership;
}

const cachedMembership = unstable_cache(loadMembership, ["malfini-membership-v1"], {
  revalidate: CATALOG_REVALIDATE,
});

export async function getCatalogIndex(catalog: MalfiniCatalog): Promise<CatalogIndex> {
  const codes = (key: string) => catalog.facets.find(f => f.code === key)?.options.map(o => o.code) ?? [];
  const facets = { category: codes("category"), trademark: codes("trademark") };
  const index = indexModels(catalog, snapshot);
  const known = catalog.groups.every(g => g.products.every(p => index.brands[p.code] && index.categories[p.code]));
  if (known && facets.category.every(k => Object.hasOwn(snapshot.category, k)) &&
    facets.trademark.every(k => Object.hasOwn(snapshot.trademark, k))) return index;

  // Nový model, kategorie nebo značka. Při výpadku zůstávají dostupné
  // známé značky, pro neúplný výběr použije prohlížeč původní endpoint.
  try {
    return indexModels(catalog, await cachedMembership(facets));
  } catch {
    return index;
  }
}
