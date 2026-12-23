/**
 * Data katalogu textilu z API dodavatele.
 *
 * Katalog na onlinecatalog.malfini.com je React aplikace nad veřejným JSON
 * API na naší vlastní adrese (store „visibly.cz"). Tahat data přímo znamená,
 * že katalog vykreslíme ve vlastním designu — místo iframu, ze kterého
 * neumíme přenést výběr do poptávky ani ho nechat zaindexovat.
 *
 * Pozn.: API není dokumentované. Kdyby přestalo odpovídat, stránka to pozná
 * (getCatalog vrátí null) a nabídne odkaz na původní katalog.
 */

const STORE = "visibly.cz";
const HOST = "https://onlinecatalog.malfini.com";
const API = `${HOST}/api/v2/${STORE}`;

/** Jak často se katalog přegeneruje (vteřiny). Sortiment se mění po sezónách. */
export const CATALOG_REVALIDATE = 60 * 60 * 12;

type Localized = { cs?: string } & Record<string, string | undefined>;

export type MalfiniProduct = {
  code: string;
  seoName: string;
  name: string;
  subName: string;
  colors: string[];
};

export type MalfiniGroup = {
  name: string;
  products: MalfiniProduct[];
};

export type MalfiniColor = { code: string; name: string };

export type MalfiniFacetOption = { code: string; name: string; count: number };
export type MalfiniFacet = { code: string; name: string; options: MalfiniFacetOption[] };

export type MalfiniCatalog = {
  groups: MalfiniGroup[];
  colors: Record<string, MalfiniColor>;
  facets: MalfiniFacet[];
};

/** Filtry, které nabízíme v UI. Víc jich API umí, tyhle dávají smysl zákazníkovi. */
export type CatalogFilters = { category?: string; trademark?: string; color?: string };

/** Značka produktu podle kódu, např. „MALFINI®" nebo „RIMECK®". */
export type BrandIndex = Record<string, string>;

/** Cena a dostupnost jedné velikosti. */
export type MalfiniPrice = {
  size: string;
  value: number;
  valueWithVat: number;
  availability: number;
};

export type MalfiniAttribute = { title: string; text: string };

export type MalfiniDetail = {
  code: string;
  name: string;
  subName: string;
  specificationHtml: string;
  descriptionHtml: string;
  attributes: MalfiniAttribute[];
  colors: string[];
  views: string[];
  sizeChartPdf: string | null;
};

const cs = (v: Localized | string | undefined | null): string =>
  typeof v === "string" ? v : (v?.cs ?? "");

/**
 * Kód, jak ho chce API. Na kartě produktu svítí velkými („F29"), jenže ceník
 * i detail rozumí jen malému tvaru — `seoName`, což je vždycky totéž malými.
 * S velkým kódem ceník vrátí chybu, ne prázdno; proto to dřív u ~160 produktů
 * vypadalo, že cenu prostě nemají. Totéž platí pro kódy barev („a1" vs „A1").
 */
const apiCode = (code: string): string => code.toLowerCase();

/** Výchozí fotka v přehledu a ve vzorníku. Detail může začínat jiným pohledem. */
export const PRIMARY_VIEW = "c";

/**
 * Pohledy se liší i mezi barvami stejného modelu. Pořadí a názvy souborů
 * určuje dodavatel (např. „view_d“ a „d“ nemusí být stejná fotka).
 */
export function productGallery(
  details: ReadonlyMap<string, Pick<MalfiniDetail, "views">>,
  color: string,
  selected?: string,
  unavailable: readonly string[] = [],
) {
  const available = details.get(color)?.views ?? [];
  const views = available.filter(v => !unavailable.includes(v));
  const fallback = !available.length && !unavailable.includes(PRIMARY_VIEW) ? PRIMARY_VIEW : undefined;
  const view = selected && views.includes(selected) ? selected : views[0] ?? fallback;
  return { view, views };
}

/** URL fotky produktu. `view` je pohled (a/b/c/e…), `width` šířka v px. */
export function productImage(code: string, colorCode: string, view = PRIMARY_VIEW, width = 640): string {
  return `${HOST}/image/product/${code}/${code}_${colorCode}_${view}~w${width}.jpg`;
}

/** Odkaz na PDF (tabulka velikostí apod.). */
export function fileUrl(path: string): string {
  return `${HOST}/file/${path}`;
}

/** Filtry, které vůbec ukazujeme — zbylých ~19 facetů je na katalog k potisku
 *  příliš podrobných (šířka obuvi, bezpečnostní kategorie…). */
const UI_FACETS = ["category", "trademark", "color"];

/**
 * Sortiment, který na web nepatří — propagační a obalový materiál.
 * Skrýváme jak produkty, tak celé skupiny i volbu ve filtru.
 */
const HIDDEN_CATEGORIES = ["promotional-materials"];
const HIDDEN_GROUPS = ["PROPAGAČNÍ MATERIÁL", "OBALOVÝ MATERIÁL"];

const isHiddenGroup = (name: string) => HIDDEN_GROUPS.includes(name.trim().toUpperCase());

/**
 * Katalog — skupiny, produkty, barvy a nabídka filtrů.
 * Seznam produktů doplňujeme o index značek a kategorií. Při obnově indexu
 * nebo neúplných datech umí dodavatel filtrovat i na své straně.
 */
export async function getCatalog(filters: CatalogFilters = {}): Promise<MalfiniCatalog | null> {
  try {
    const qs = new URLSearchParams();
    if (filters.category) qs.set("category", filters.category);
    if (filters.trademark) qs.set("trademark", filters.trademark);
    if (filters.color) qs.set("color", filters.color);
    const url = `${API}/product${qs.toString() ? `?${qs}` : ""}`;

    const res = await fetch(url, { next: { revalidate: CATALOG_REVALIDATE }, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;
    const raw = await res.json();

    const groups: MalfiniGroup[] = (raw.productGroups ?? [])
      .map((g: Record<string, unknown>) => ({
        name: cs(g.name as Localized),
        products: ((g.products as Record<string, unknown>[]) ?? []).map((p) => ({
          code: String(p.code ?? ""),
          seoName: String(p.seoName ?? p.code ?? ""),
          name: cs(p.name as Localized),
          subName: cs(p.subName as Localized),
          colors: (p.colors as string[]) ?? [],
        })),
      }))
      .filter((g: MalfiniGroup) => g.products.length > 0 && !isHiddenGroup(g.name));

    const colors: Record<string, MalfiniColor> = {};
    for (const [code, c] of Object.entries<Record<string, unknown>>(raw.color ?? {})) {
      if (c?.isValid === false) continue;
      colors[code] = { code, name: cs(c.name as Localized) };
    }

    const facets: MalfiniFacet[] = (raw.facets ?? [])
      .filter((f: Record<string, unknown>) => UI_FACETS.includes(String(f.code)))
      .map((f: Record<string, unknown>) => ({
        code: String(f.code),
        name: cs(f.name as Localized),
        options: ((f.options as Record<string, unknown>[]) ?? [])
          .filter(
            (o) =>
              o.isValid !== false &&
              Number(o.count ?? 0) > 0 &&
              !HIDDEN_CATEGORIES.includes(String(o.code)),
          )
          .map((o) => ({
            code: String(o.code ?? ""),
            name: cs(o.name as Localized),
            count: Number(o.count ?? 0),
          })),
      }))
      /* Pořadí jako v UI_FACETS — kategorie první, značka druhá. */
      .sort(
        (a: MalfiniFacet, b: MalfiniFacet) =>
          UI_FACETS.indexOf(a.code) - UI_FACETS.indexOf(b.code),
      );

    return { groups, colors, facets };
  } catch {
    return null;
  }
}

/**
 * Ceny a dostupnost po velikostech pro jednu barvu. Bez nich zákazník netuší,
 * na čem je. Barva je povinná schválně: ceník je po barvách a bez ní vrátí
 * API ceny první barvy v řadě — tedy skoro vždy něčeho jiného, než co má
 * zákazník na obrazovce.
 */
export async function getPrices(code: string, colorCode: string): Promise<MalfiniPrice[] | null> {
  try {
    const res = await fetch(
      `${API}/product/${encodeURIComponent(apiCode(code))}/price/CZK?colorCode=${encodeURIComponent(apiCode(colorCode))}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5_000) },
    );
    if (!res.ok) return null;
    const raw = await res.json();
    if (!Array.isArray(raw)) return null;

    return raw
      .map((r: Record<string, unknown>) => {
        // Množstevní slevu nikdy nezobrazujeme jako cenu jednoho kusu.
        const p = (r.prices as Record<string, unknown>[] | undefined)?.find((tier) => Number(tier.limit) === 1);
        return {
          size: cs(r.size as Localized),
          value: Number(p?.value),
          valueWithVat: Number(p?.valueWithVat),
          availability: Math.max(0, Number(r.availability) || 0),
        };
      })
      .filter((p: MalfiniPrice) => p.size && Number.isFinite(p.value) && p.value > 0 &&
        Number.isFinite(p.valueWithVat) && p.valueWithVat >= p.value);
  } catch {
    return null;
  }
}

/** Začínáme cenou dostupné velikosti. U dočasně vyprodané barvy použijeme ceník. */
export function lowestPrice(prices: MalfiniPrice[] | null): MalfiniPrice | null {
  if (!prices?.length) return null;
  const available = prices.filter((p) => p.availability > 0);
  return (available.length ? available : prices).reduce((min, p) => p.value < min.value ? p : min);
}

/** Detail jednoho produktu v konkrétní barvě. Volá se až při otevření karty. */
export async function getProductDetail(
  code: string,
  colorCode: string,
): Promise<MalfiniDetail | null> {
  try {
    const res = await fetch(
      `${API}/product/${encodeURIComponent(apiCode(code))}/detail?colorCode=${encodeURIComponent(apiCode(colorCode))}`,
      { next: { revalidate: CATALOG_REVALIDATE }, signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) return null;
    const d = await res.json();

    return {
      code: String(d.code ?? code),
      name: cs(d.name),
      subName: cs(d.subName),
      specificationHtml: cs(d.specification),
      descriptionHtml: cs(d.description),
      attributes: (d.attributes ?? [])
        .map((a: Record<string, unknown>) => ({
          title: cs(a.title as Localized),
          text: cs(a.text as Localized),
        }))
        .filter((a: MalfiniAttribute) => a.title && a.text),
      /* Detail posílá u barvy `code` velkými („A1") — jenže ceník i slovník
         barev znají jen malý tvar `seoName`. Sjednocujeme na něj. */
      colors: (d.colors ?? []).map((c: unknown) =>
        typeof c === "string"
          ? apiCode(c)
          : apiCode(
              String(
                (c as Record<string, unknown>).seoName ?? (c as Record<string, unknown>).code ?? "",
              ),
            ),
      ),
      views: [...new Set<string>(Array.isArray(d.views)
        ? d.views.filter((v: unknown) => typeof v === "string" && v.length > 0) : [])],
      sizeChartPdf: (d.sizeChartPdf as string) ?? null,
    };
  } catch {
    return null;
  }
}

/** Odkaz do poptávky s předvyplněným produktem. */
export function inquiryHref(product: { code: string; name: string; subName: string }, colorName?: string, colorCode?: string): string {
  const parts = [`${product.subName} ${product.name}`.trim(), `kód ${product.code}`];
  if (colorName || colorCode) parts.push(`barva ${colorName ?? ""}${colorCode ? ` (${colorCode})` : ""}`.trim());
  const query = new URLSearchParams({ sluzba: "reklamni-textil", produkt: parts.join(", ") });
  return `/kontakt?${query}#poptavka`;
}

export const CATALOG_PATH = "/reklama/reklamni-textil/katalog-malfini";

/**
 * Vlastní adresa produktu — aby šel výběr poslat kolegovi nebo nám do poptávky.
 * Barva je v ní schválně: ceny se po barvách liší, takže odkaz bez ní by
 * ukazoval něco jiného, než co odesílatel viděl. Tvar kopíruje katalog
 * dodavatele (kód/barva), protože kódy jsou stabilní — názvy se přejmenovávají.
 */
export function productPath(code: string, colorCode?: string): string {
  const base = `${CATALOG_PATH}/${apiCode(code)}`;
  return colorCode ? `${base}/${apiCode(colorCode)}` : base;
}
