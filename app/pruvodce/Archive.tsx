"use client";

import { useEffect, useRef, useState } from "react";
import { EditorialList, type EditorialItem } from "@/components/EditorialList";
import { LinkLabel } from "@/components/LinkLabel";
import s from "./Guide.module.css";

type Entry = EditorialItem & { eyebrow: string; keywords: string };
const initial = { category: "", search: "" };

function clean(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}

export function Archive({ items }: { items: Entry[] }) {
  const [filter, setFilter] = useState(initial);
  const archive = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const { category, search } = filter;
  const terms = clean(search).split(/\s+/);
  const categories = ["", ...new Set(items.map(item => item.eyebrow))];
  const matches = items.map(({ eyebrow, title, text, keywords }) => {
    const haystack = clean([eyebrow, title, text, keywords].join(" "));
    return terms.every(term => haystack.includes(term));
  });
  const results = items.map((item, i) => ({
    ...item, hidden: !matches[i] || !!category && item.eyebrow !== category,
  }));
  const count = results.filter(item => !item.hidden).length;

  // Výběr patří do historie konkrétní návštěvy. Dotaz neopouští prohlížeč.
  useEffect(() => {
    function restore() {
      const saved = window.history.state?.guideFilter;
      setFilter(saved && typeof saved.search === "string" && typeof saved.category === "string" ? saved : initial);
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function update(next: typeof initial) {
    setFilter(next);
    try {
      window.history.replaceState({ ...window.history.state, guideFilter: next }, "");
    } catch {
      // Prohlížeč může omezit četnost zápisů. Hledání zůstane funkční i bez historie.
    }
  }

  function selectTopic(topic: string) {
    // Po zúžení výpisu ze spodní části stránky musí zůstat první výsledek na očích.
    if (archive.current && archive.current.getBoundingClientRect().top < 0) {
      archive.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
    update({ ...filter, category: topic });
  }

  return (
    <section ref={archive} className={`container ${s.archive}`} id="temata" aria-labelledby="clanky" data-pilot-sequence="reading">
      <div className={s.tools} data-inquiry-clearance="" data-pilot-edge="" data-pilot-controls="">
        <h2 className="h2" id="clanky" data-pilot-enter="heading">Články podle tématu</h2>
        <div className={s.search} role="search" data-pilot-enter>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" /><path d="m16 16 6 6" />
          </svg>
          <input type="search" value={search} ref={input} placeholder="Hledat v průvodci"
            aria-label="Hledat v průvodci" onChange={event => update({ ...filter, search: event.target.value })} />
          {search && <button type="button" aria-label="Vymazat hledání" onClick={() => {
            update({ ...filter, search: "" });
            input.current?.focus();
          }}>×</button>}
        </div>
      </div>
      <div className={s.categories} role="group" aria-label="Téma článků" data-pilot-edge="" data-pilot-enter>
        {categories.map(topic => (
          <button type="button" key={topic} aria-pressed={category === topic}
            onClick={() => selectTopic(topic)}>
            {topic || "Vše"}<sup>{items.filter((item, i) => matches[i] && (!topic || topic === item.eyebrow)).length}</sup>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">Počet nalezených článků {count}</p>
      {!count && <div className={s.empty}>
        <p>Pro tento výběr jsme žádný článek nenašli.</p>
        <button type="button" className="arrow-link" onClick={() => {
          update(initial);
          input.current?.focus();
        }}><LinkLabel arrow="↑">Zobrazit všechny články</LinkLabel></button>
      </div>}
      <EditorialList items={results} variant="photos" />
      <a className={`arrow-link ${s.return}`} href="#temata" hidden={count <= 3} data-pilot-enter><LinkLabel arrow="↑">Zpět k tématům</LinkLabel></a>
    </section>
  );
}
