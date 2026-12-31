"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import guide from "../pruvodce/Guide.module.css";
import s from "./Directory.module.css";
import { groups } from "./tools";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[-\s]+/g, " ").trim();
}

const total = groups.reduce((count, group) => count + group.items.length, 0);

export function Directory() {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const search = normalize(query);
  const words = search.split(" ");
  const results = !search ? groups : groups.map(group => ({
    ...group,
    items: group.items.filter(({ title, text, terms, href }) => {
      const haystack = normalize([group.title, title, text, terms, href.split("#")[0]].join(" "));
      return words.every(word => haystack.includes(word));
    }),
  })).filter(group => group.items.length);
  const count = results.reduce((sum, group) => sum + group.items.length, 0);

  // Při návratu z nástroje zachováme hledání jen v této položce historie.
  useLayoutEffect(() => {
    const saved = window.history.state?.toolQuery;
    if (typeof saved === "string") setQuery(saved);
  }, []);

  function rememberQuery() {
    window.history.replaceState({ ...window.history.state, toolQuery: query }, "");
  }

  function reset() {
    setQuery("");
    input.current?.focus();
  }

  return (
    <div className="container">
      <section id="vyber" aria-labelledby="nazev" className={`${guide.opening} ${s.opening}`}
        data-inquiry-intro="" data-pilot-opening="" data-pilot-sequence="reading">
        <div>
          <h1 className="display-xl" data-pilot-drift="hero" id="nazev">
            <span data-pilot-line>Kalkulačky<span className={guide.inks} aria-hidden="true"><i /><i /><i /></span></span>{" "}
            <span data-pilot-line>a konfigurátory.</span>
          </h1>
          <div className={guide.intro}>
            <p className="hero__sub" data-pilot-enter>Spočítejte plochu polepu, vyzkoušejte 3D nápis nebo zjistěte, jak velký plakát z fotky vytisknete.</p>
            <form role="search" className={`${guide.search} ${s.search}`} onSubmit={event => {
              event.preventDefault();
              if (results.length) document.getElementById(results[0].id)?.focus();
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="10" cy="10" r="7.5" /><path d="m16 16 6 6" />
              </svg>
              <input ref={input} type="search" value={query} aria-label="Hledat nástroj" placeholder="Hledat nástroj" enterKeyHint="search"
                onChange={event => setQuery(event.target.value)} />
              {query && <button type="button" aria-label="Vymazat hledání" onClick={reset}>×</button>}
            </form>
            <p className="sr-only" role="status">Počet nalezených nástrojů {count} z {total}</p>
          </div>
        </div>
        {count ? (
          <nav aria-label="Co chcete udělat?" className={s.shortcuts}>
            {results.map(({ id, title, image, items }) => (
              <Link key={id} href={`#${id}`} prefetch={false} data-pilot-enter>
                <Media media={{ label: title, alt: "", variant: "circle", src: image }} sizes="72px" parallax={false} />
                <span>{title} <sup>{items.length}</sup></span>
                <span className="arr" data-direction="↓" aria-hidden="true">↓</span>
              </Link>
            ))}
          </nav>
        ) : (
          <div className={guide.empty}>
            <p>Takový nástroj jsme nenašli. Zkuste třeba „etiketa“ nebo „banner“.</p>
            <button type="button" className="arrow-link" onClick={reset}><LinkLabel>Zobrazit všechny nástroje</LinkLabel></button>
          </div>
        )}
      </section>

      <div className={s.directory} data-inquiry-clearance="">
        {results.map(({ id, title, items }) => (
          <section className={s.group} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} key={id}>
            <h2 className="h2" id={`${id}-title`}>{title}</h2>
            <ul>
              {items.map(item => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} onNavigate={rememberQuery} data-tool="">
                    <h3><LinkLabel>{item.title}</LinkLabel></h3>
                    <p>{item.text}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="#vyber" prefetch={false} className={`arrow-link ${s.back}`}><LinkLabel arrow="↑">Zpět na výběr</LinkLabel></Link>
          </section>
        ))}
      </div>
    </div>
  );
}
