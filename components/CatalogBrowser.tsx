"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CATALOG_PATH,
  PRIMARY_VIEW,
  productImage,
  productPath,
  type MalfiniCatalog,
  type BrandIndex,
  type MalfiniProduct,
} from "@/lib/malfini";
import {
  catalogCodebooks,
  readFilters,
  replaceUrl,
  writeFilters,
  type CatalogFilters,
} from "@/lib/katalog-url";

/** Kolik produktů ukázat, než si uživatel řekne o víc. */
const PAGE = 24;

/**
 * Barva, kterou karta ukazuje. Když je zvolený filtr barvy a produkt ji má,
 * ukážeme rovnou tu — jinak by karta lákala na bílé tričko, které jste si
 * nevybrali. Stejná barva pak vede i v odkazu, ať otevřený produkt vypadá
 * jako to, na co člověk klikl.
 */
const cardColor = (product: MalfiniProduct, preferColor?: string) =>
  preferColor && product.colors.includes(preferColor) ? preferColor : (product.colors[0] ?? "00");

/** Fotka produktu. U obuvi je „a" podrážka, proto primárně „c". */
function CardImage({ product, color }: { product: MalfiniProduct; color: string }) {
  const [view, setView] = useState(PRIMARY_VIEW);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={color}
      src={productImage(product.code, color, view, 480)}
      alt={`${product.subName} ${product.name}`}
      loading="lazy"
      width={480}
      height={480}
      onError={() => view === PRIMARY_VIEW && setView("a")}
    />
  );
}

export function CatalogBrowser({
  catalog: initial,
  brandIndex = {},
}: {
  catalog: MalfiniCatalog;
  brandIndex?: BrandIndex;
}) {
  const [catalog, setCatalog] = useState(initial);
  const [category, setCategory] = useState("");
  const [trademark, setTrademark] = useState("");
  const [color, setColor] = useState("");
  // Zobrazené modely smějí patřit jen k právě zvoleným filtrům dodavatele.
  const filterKey = JSON.stringify([category, trademark, color]);
  const [loadedKey, setLoadedKey] = useState(filterKey);
  const [failed, setFailed] = useState(false);

  const defaultGroup = initial.groups[0]?.name ?? "";
  const [group, setGroup] = useState(defaultGroup);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [copied, setCopied] = useState(false);
  const currentFilters = useRef({ group, query, category, trademark, color });
  currentFilters.current = { group, query, category, trademark, color };

  /* Slovníky pro adresu se staví z nefiltrovaného katalogu — po zafiltrování
     API vrací jen volby, které něčemu odpovídají. */
  const books = useMemo(() => catalogCodebooks(initial), [initial]);

  /**
   * Dokud se adresa nepřečte, nemá se do ní co zapisovat.
   *
   * Musí to být stav, ne ref: efekty jednoho vykreslení proběhnou všechny
   * dřív, než se stav z toho prvního projeví. Zápisový efekt by tedy stihl
   * doběhnout ještě s prázdnými filtry a adresu, se kterou návštěvník přišel,
   * by přepsal na holý katalog.
   */
  const [urlRead, setUrlRead] = useState(false);
  const loading = loadedKey !== filterKey;

  const applyFilters = (f: CatalogFilters) => {
    setCategory(f.category);
    setTrademark(f.trademark);
    setColor(f.color);
    setQuery(f.query);
    setGroup(f.group || defaultGroup);
    setLimit(PAGE);
  };

  /**
   * Filtry se čtou z adresy až po připojení, ne na serveru: stránka se díky
   * tomu dál předgeneruje a načítá rychle i při prvním příchodu.
   * Do načtení výběru drží mřížka místo pro výsledky.
   *
   * `popstate` je tu kvůli návratu z produktu — prohlížeč obnoví adresu
   * i s filtry a mřížka se podle ní musí srovnat.
   */
  useEffect(() => {
    const fromUrl = () => {
      if (window.location.pathname !== CATALOG_PATH) return;
      const f = readFilters(window.location.search, books);
      const current = currentFilters.current;
      const same = f.query === current.query && f.category === current.category
        && f.trademark === current.trademark && f.color === current.color
        && (Boolean(f.query) || (f.group || defaultGroup) === current.group);
      // Návrat ze stejného produktu nesmí zkrátit už rozbalený výpis.
      if (!same) applyFilters(f);
      setUrlRead(true);
      /* Rovnou uklidíme, co v adrese nedávalo smysl — ať se dál posílá
         jen to, co se opravdu vyfiltrovalo. */
      const qs = writeFilters({ ...f, band: "" }, books, defaultGroup);
      if (window.location.search !== qs) replaceUrl(`${CATALOG_PATH}${qs}`);
    };
    fromUrl();
    window.addEventListener("popstate", fromUrl);
    return () => window.removeEventListener("popstate", fromUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [books, defaultGroup]);

  /**
   * Zpátky do adresy. `replaceState` schválně: filtr je pohled na katalog,
   * ne krok v prohlížení — jinak by cesta zpátky znamenala odklikat každé
   * písmeno v hledání. Adresu píšeme jen tehdy, když je vidět katalog;
   * nad otevřeným produktem patří do řádku produkt.
   */
  useEffect(() => {
    if (!urlRead) return;
    if (window.location.pathname !== CATALOG_PATH) return;
    const qs = writeFilters({ group, query, category, trademark, color, band: "" }, books, defaultGroup);
    if (window.location.search !== qs) replaceUrl(`${CATALOG_PATH}${qs}`);
    setCopied(false);
  }, [urlRead, group, query, category, trademark, color, books, defaultGroup]);

  /* Kategorii, značku i barvu umí odfiltrovat jen API — seznam produktů tyhle
     údaje neobsahuje. Při změně proto natáhneme nová data. */
  useEffect(() => {
    if (!category && !trademark && !color) {
      setCatalog(initial);
      setFailed(false);
      setLoadedKey(filterKey);
      setGroup((g) => (initial.groups.some((x) => x.name === g) ? g : (initial.groups[0]?.name ?? "")));
      return;
    }
    let alive = true;
    setFailed(false);
    const qs = new URLSearchParams();
    if (category) qs.set("category", category);
    if (trademark) qs.set("trademark", trademark);
    if (color) qs.set("color", color);

    const controller = new AbortController();
    fetch(`/api/katalog/produkty?${qs}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((c: MalfiniCatalog) => {
        if (!alive) return;
        setCatalog(c);
        setGroup((g) => (c.groups.some((x) => x.name === g) ? g : (c.groups[0]?.name ?? "")));
        setLimit(PAGE);
      })
      .catch(() => {
        if (alive) { setFailed(true); setCatalog({ ...initial, groups: [] }); }
      })
      .finally(() => alive && setLoadedKey(filterKey));

    return () => {
      alive = false;
      controller.abort();
    };
  }, [category, trademark, color, initial, filterKey]);

  const facet = (code: string) =>
    catalog.facets.find((f) => f.code === code) ?? initial.facets.find((f) => f.code === code);
  const categories = facet("category")?.options ?? [];
  const brands = facet("trademark")?.options ?? [];
  const colorOptions = facet("color")?.options ?? [];

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    let base = q
      ? catalog.groups.flatMap((g) => g.products)
      : (catalog.groups.find((g) => g.name === group)?.products ?? []);

    if (q) {
      base = base.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subName.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q),
      );
    }

    // Některé modely patří do více skupin. Hledání je ukáže jen jednou.
    return [...new Map(base.map((p) => [p.code, p])).values()];
  }, [catalog, group, query]);

  const shown = products.slice(0, limit);
  const active = Boolean(category || trademark || color || query);

  const reset = () => {
    setCategory("");
    setTrademark("");
    setColor("");
    setQuery("");
    setLimit(PAGE);
  };

  /* Adresa v řádku prohlížeče výběr nese sama, tlačítko ji jen zkrátí cestu
     do schránky — „pošli mi červená trička" má být jedno kliknutí. */
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      /* Bez schránky (starší prohlížeč, http) zbývá adresní řádek — ten je správně. */
    }
  };

  return (
    <div className="cat">
      {/* Filtry vlevo, při scrollu se přilepí — mřížka je vedle. */}
      <aside className="cat__side">
        <div className="cat__side-inner">
          <div className="cat__side-head">
            <span className="cat__side-title">Filtry</span>
            {active && (
              <button className="cat__reset" onClick={reset}>
                Zrušit
              </button>
            )}
          </div>

          {active && (
            <p className="cat__share">
              <button onClick={copyLink}>
                {copied ? "Odkaz na výpis zkopírován" : "Zkopírovat odkaz na tento výpis"}
              </button>
            </p>
          )}

          {catalog.groups.length > 1 && (
            <div className="cat__field cat__field--wide">
              <span>Komu</span>
              <div className="cat__tabs" role="group" aria-label="Skupiny produktů">
                {catalog.groups.map((g) => (
                  <button
                    key={g.name}
                    aria-pressed={!query && g.name === group}
                    className={`cat__tab${!query && g.name === group ? " is-on" : ""}`}
                    onClick={() => {
                      setGroup(g.name);
                      setQuery("");
                      setLimit(PAGE);
                    }}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <label className="cat__field cat__field--wide">
            <span>Hledat</span>
            <input
              type="search"
              placeholder="Název nebo kód"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
            />
          </label>

          <label className="cat__field">
            <span>Typ oblečení</span>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setQuery("");
                setLimit(PAGE);
              }}
            >
              <option value="">Vše</option>
              {categories.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.name}
                </option>
              ))}
            </select>
          </label>

          <label className="cat__field">
            <span>Značka</span>
            <select
              value={trademark}
              onChange={(e) => {
                setTrademark(e.target.value);
                setQuery("");
                setLimit(PAGE);
              }}
            >
              <option value="">Všechny</option>
              {brands.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.name}
                </option>
              ))}
            </select>
          </label>

          <label className="cat__field">
            <span>Barva</span>
            <select
              value={color}
              onChange={(e) => {
                setColor(e.target.value);
                setQuery("");
                setLimit(PAGE);
              }}
            >
              <option value="">Všechny</option>
              {colorOptions.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.name}
                </option>
              ))}
            </select>
          </label>

        </div>
      </aside>

      <div className="cat__main">
        {failed && <p className="textile-catalog__filter-error" role="alert">Výběr se teď nepodařilo načíst. <button type="button" onClick={reset}>Zrušit filtry a zobrazit katalog</button> nebo <Link href="/kontakt?sluzba=reklamni-textil#poptavka">popsat textil v poptávce</Link>.</p>}
        <p className="cat__count" aria-live="polite">
          {loading
            ? "Načítám…"
            : products.length === 0
              ? "Nic neodpovídá. Zkuste jiný filtr nebo název."
              : `${products.length} ${products.length === 1 ? "produkt" : products.length < 5 ? "produkty" : "produktů"}`}
        </p>

        <div className="cat__grid" aria-busy={!urlRead || loading}>
          {shown.map((p) => (
            /* Karta je odkaz na vlastní adresu produktu — jde zkopírovat,
               otevřít na nové kartě i poslat dál. Z mřížky se přesto otevře
               v modálu: tu adresu zachytává souběžná trasa vedle.
               Bez prefetch — na obrazovce jich je pořád 24 a každá by jinak
               při načtení sáhla na detail dodavatele. */
            <Link
              className="cat-card"
              key={p.code}
              href={productPath(p.code, cardColor(p, color))}
              prefetch={false}
              /* Modál je fixní přes celou obrazovku, takže skok na začátek
                 stránky není vidět — zato po zavření by člověk skončil na
                 začátku mřížky místo u karty, ze které vyšel. */
              scroll={false}
            >
              <span className="cat-card__img">
                <CardImage product={p} color={cardColor(p, color)} />
              </span>
              <span className="cat-card__body">
                <span className="cat-card__sub">{p.subName}</span>
                <span className="cat-card__name">{p.name}</span>
                {/* Značka vede řádek s kódem — přibyde údaj, ne další řádek.
                    Rozlišuje kvalitativní řady, takže patří k rozhodování. */}
                <span className="cat-card__meta">
                  {brandIndex[p.code] && <>{brandIndex[p.code]} · </>}
                  kód {p.code} · {p.colors.length}&nbsp;
                  {p.colors.length === 1 ? "barva" : p.colors.length < 5 ? "barvy" : "barev"}
                </span>
                <span className="cat-card__choose">Vybrat barvu <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          ))}
        </div>

        {!loading && limit < products.length && (
          <div className="cat__more">
            <button className="btn" onClick={() => setLimit((l) => l + PAGE * 2)}>
              Zobrazit další produkty
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
