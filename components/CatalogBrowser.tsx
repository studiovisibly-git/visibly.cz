"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { preconnect } from "react-dom";
import { displayColor, featuredTextiles, textileCategories } from "@/lib/textile-range";
import { CATALOG_PATH, type MalfiniCatalog } from "@/lib/malfini";
import { filterCatalog, type CatalogIndex } from "@/lib/malfini-filter";
import { catalogCodebooks, readFilters, replaceUrl, writeFilters, EMPTY_FILTERS, type CatalogFilters } from "@/lib/katalog-url";
import { CircleMotion } from "./CircleMotion";
import { TextileCard } from "./TextileCard";

const PAGE = 12;
const priority = new Map<string, number>(featuredTextiles.map(([code], index) => [code, index]));
const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const shortcuts = [
  ["", "Vše"], ...textileCategories, ["terry", "Froté"],
];

function useFilteredCatalog(initial: MalfiniCatalog, index: CatalogIndex, { category, trademark, color }: CatalogFilters) {
  const local = useMemo(() => filterCatalog(initial, index, { category, trademark, color }),
    [initial, index, category, trademark, color]);
  const [remote, setRemote] = useState<{ key: string; catalog: MalfiniCatalog | null }>();
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (trademark) params.set("trademark", trademark);
  if (color) params.set("color", color);
  const key = params.toString();

  // Pouze při neúplném přiřazení nových modelů k typům nebo značkám.
  useEffect(() => {
    if (local) return;
    const controller = new AbortController();
    fetch(`/api/katalog/produkty?${key}`, { signal: controller.signal })
      .then(r => r.ok ? r.json() : null)
      .catch(() => null)
      .then(catalog => {
        if (!controller.signal.aborted) setRemote({ key, catalog });
      });
    return () => controller.abort();
  }, [local, key]);

  return local ?? (remote?.key === key ? remote.catalog : undefined);
}

export function CatalogBrowser({ catalog: initial, index }: { catalog: MalfiniCatalog; index: CatalogIndex }) {
  preconnect("https://onlinecatalog.malfini.com");
  const books = useMemo(() => catalogCodebooks(initial), [initial]);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [limit, setLimit] = useState(PAGE);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [urlRead, setUrlRead] = useState(false);
  const { group, query, category, trademark, color } = filters;
  const catalog = useFilteredCatalog(initial, index, filters);
  const filterCount = [group, category, trademark, color].filter(Boolean).length;
  const active = Boolean(query || filterCount);

  // V předgenerované stránce nevyžadujeme fotografie ani ceníky před přečtením adresy.
  useEffect(() => {
    const read = () => {
      if (window.location.pathname !== CATALOG_PATH) return;
      const next = readFilters(window.location.search, books);
      setFilters(current => writeFilters(current, books, "") === writeFilters(next, books, "") ? current : next);
      setUrlRead(true);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [books]);

  useEffect(() => {
    if (!urlRead || window.location.pathname !== CATALOG_PATH) return;
    const qs = writeFilters(filters, books, "");
    if (window.location.search !== qs) replaceUrl(CATALOG_PATH + qs);
    setCopied(false);
  }, [urlRead, filters, books]);

  function change(patch: Partial<CatalogFilters>) {
    setFilters(current => ({ ...current, ...patch }));
    setLimit(PAGE);
  }

  const products = useMemo(() => {
    if (!catalog) return [];
    const terms = normalize(query).trim().split(/\s+/);
    const all = catalog.groups.filter(g => !group || g.name === group).flatMap(g => g.products);
    return [...new Map(all.map(p => [p.code, p])).values()].filter(p => {
      const text = normalize([p.name, p.subName, p.code, index.brands[p.code]].join(" "));
      return terms.every(t => text.includes(t));
    }).sort((a, b) => (priority.get(a.code) ?? Infinity) - (priority.get(b.code) ?? Infinity));
  }, [catalog, index, group, query]);

  const facet = (code: string) => (catalog ?? initial).facets.find(f => f.code === code)?.options ?? [];
  const count = products.length;
  const busy = !urlRead || catalog === undefined;
  const grid = useRef<HTMLDivElement>(null);

  // Po změně filtrů se karty připojují průběžně. Pohyb nesmí být podmínkou jejich zobrazení.
  useEffect(() => {
    if (busy || !grid.current || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        target.style.setProperty("--card-delay", Math.min(120, delay) + "ms");
        target.classList.add("catalog-arrived");
        delay += 40;
      }
    }, { rootMargin: "0px 0px 24px" });
    grid.current.querySelectorAll("article:not(.catalog-arrived)").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [busy, products, limit, color]);

  const reset = () => change(EMPTY_FILTERS);
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch { window.prompt("Zkopírujte adresu výběru", window.location.href); }
  };
  const labels = { category: "Druh textilu", trademark: "Značka", color: "Barva" } as const;

  return (
    <>
      <CircleMotion persist className="catalog-tools" fullViewport>
        <div className="catalog-shortcuts" data-pilot-enter="heading" role="group" aria-label="Rychlý výběr">
          {shortcuts.map(([code, label]) => (
            <button type="button" key={code} aria-pressed={code ? category === code : !active}
              onClick={() => code ? change({ category: code, query: "" }) : reset()}>
              {label}
            </button>
          ))}
        </div>
        <div className="catalog-inputs" data-pilot-enter>
          <label className="cat__field catalog-search">
            <span className="sr-only">Hledat název nebo kód</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6" />
            </svg>
            <input type="search" placeholder="Název nebo kód" value={query} onChange={e => change({ query: e.target.value })} />
          </label>
          <button type="button" className="catalog-toggle" aria-expanded={expanded} aria-controls="catalog-filtry" onClick={() => setExpanded(!expanded)}>
            Filtry {filterCount > 0 && `(${filterCount}) `}{expanded ? "−" : "+"}
          </button>
          <div className="catalog-filters" id="catalog-filtry" data-open={expanded}>
            <label className="cat__field">
              <span className="sr-only">Pro koho</span>
              <select value={group} onChange={e => change({ group: e.target.value })}>
                <option value="">Pro koho</option>
                {initial.groups.map(g => <option key={g.name} value={g.name}>{g.name.charAt(0) + g.name.slice(1).toLowerCase()}</option>)}
              </select>
            </label>
            {(["category", "trademark", "color"] as const).map(field => (
              <label className="cat__field" key={field}>
                <span className="sr-only">{labels[field]}</span>
                <select value={filters[field]} onChange={e => change({ [field]: e.target.value })}>
                  <option value="">{labels[field]}</option>
                  {facet(field).map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
                </select>
              </label>
            ))}
          </div>
        </div>
        <div className="catalog-status" data-pilot-enter>
          <span className="cat__count" aria-live="polite">
            {busy ? "Načítám…" : !catalog ? "Filtr není dostupný" : `${count} ${count === 1 ? "model" : count > 1 && count < 5 ? "modely" : "modelů"}`}
          </span>
          {active && <>
            <button type="button" className="cat__reset" onClick={reset}>Zrušit filtry</button>
            <button type="button" className="cat__reset" onClick={copyLink}>{copied ? "Zkopírováno" : "Sdílet výpis"}</button>
          </>}
          <span>Cena za kus ve vyobrazené barvě, bez potisku a DPH.</span>
        </div>
      </CircleMotion>
      {!busy && !count && <div className="textile-catalog__unavailable" role="status">
        <p>{catalog ? "Pro tuto kombinaci jsme nenašli žádný model." : "Výběr se teď nepodařilo načíst."}</p>
        <button className="btn btn--solid" type="button" onClick={reset}>Zobrazit vše</button>
        <Link className="arrow-link" href="/kontakt?sluzba=reklamni-textil#poptavka">Pomoci s výběrem ↗</Link>
      </div>}
      <div className="cat__grid" ref={grid} aria-busy={busy}>
        {!busy && products.slice(0, limit).map(product => {
          const selected = color || displayColor(product);
          return <TextileCard key={product.code + ":" + selected} product={product} color={selected}
            colorName={initial.colors[selected]?.name ?? selected} brand={index.brands[product.code]} />;
        })}
      </div>
      {!busy && limit < count && (
        <div className="cat__more">
          <button className="btn" onClick={() => setLimit(l => l + PAGE)}>Další modely ({count - limit})</button>
        </div>
      )}
    </>
  );
}
