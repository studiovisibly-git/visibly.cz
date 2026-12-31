"use client";

import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { useEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import sizes from "@/components/SizeStudy.module.css";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { filmLabels, MAX_PANE_GROUPS, paneValue, storefrontInquiry, type Film, type PaneInput } from "@/lib/storefront";
import type { LinkItem } from "@/lib/types";
import { StorefrontPreview } from "./StorefrontPreview";
import styles from "./storefront.module.css";

const films: { id: Film; text: string }[] = [
  { id: "rezana", text: "Logo a otevírací doba bez pozadí. Kolem písmen je vidět na zboží." },
  { id: "mlecna", text: "Pruh s efektem pískovaného skla dopřeje hostům soukromí a propustí světlo." },
  { id: "tistena", text: "Neprůhledný tisk zakryje zadní stěnu regálu fotkou produktu nebo sezónní nabídkou." },
  { id: "perforovana", text: "Přes dírkovanou fólii One Way Vision vidíte ven. Po rozsvícení může být vidět i dovnitř." },
];

function FilmSelection({ film, onChange, href }: {
  film: Film | null;
  onChange: (choice: Film | null) => void;
  href: string;
}) {
  const [bare, setBare] = useState(false);
  const comparison = useRef<HTMLDivElement>(null);

  function choose(id: Film | null) {
    onChange(id);
    setBare(false);
    // Na telefonu jsou volby až pod sklem. Po výběru ukažme výsledek i ovládání.
    const panel = comparison.current;
    if (!panel || !window.matchMedia("(max-width: 800px)").matches) return;
    const top = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    if (panel.getBoundingClientRect().top < top) {
      panel.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }
  return (
    <section className={`container ${hub.handover}`} id="varianty" data-pilot-sequence="reading">
      <SectionHead circleMotion title="Jak bude výloha vypadat z ulice?"
        text="Na výloze kavárny si vyzkoušejte čtyři fólie ve dne i po setmění." />
      <div ref={comparison} className={styles.comparison} data-pilot-controls="">
        <StorefrontPreview film={film} bare={bare} onCompare={() => setBare(!bare)} />
        <div className={styles.options} role="group" aria-label="Fólie pro náhled a poptávku">
          {films.map(({ id, text }) => (
            <button type="button" key={id} data-pilot-enter aria-pressed={film === id} onClick={() => choose(film === id && !bare ? null : id)}>
              <span className={styles.name}>{filmLabels[id]}<span aria-hidden="true" /></span>
              <span className={styles.description}>{text}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.choice} data-pilot-enter data-inline-inquiry="">
        <p aria-live="polite">
          {film ? <>{filmLabels[film]} · výběr přeneseme do poptávky.{" "}
            <button type="button" onClick={() => choose(null)}>Zrušit výběr</button></>
            : bare ? "Výloha bez polepu" : "V ukázce kombinujeme řezané logo a mléčný pruh."}
        </p>
        <div>
          <Link className="arrow-link" href="#cena"><LinkLabel arrow="↓">Zadat rozměry</LinkLabel></Link>
          <RegionalLink className="btn btn--solid" prefetch={false} href={href}>Poptat polep</RegionalLink>
        </div>
      </div>
    </section>
  );
}

const fields = [
  { name: "width", label: "Šířka v cm", example: "120" },
  { name: "height", label: "Výška v cm", example: "200" },
  { name: "count", label: "Počet", example: "1" },
] as const;

const blankPane = { width: "", height: "", count: "1" };

export function StorefrontPlanner({ quote }: { quote: LinkItem }) {
  const [film, setFilm] = useState<Film | null>(null);
  const [panes, setPanes] = useState([{ ...blankPane, key: 0 }]);
  const nextId = useRef(1);
  const order = storefrontInquiry(film, panes);
  const selected = order.href !== quote.href ? order.href : null;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function update(key: number, field: keyof PaneInput, value: string) {
    setPanes(current => current.map(item => item.key === key ? { ...item, [field]: value } : item));
  }

  return (
    <div data-inquiry-clearance="">
      <FilmSelection film={film} onChange={setFilm} href={order.href} />
      <section className={`container ${hub.handover}`} id="cena" data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kolik stojí polep výlohy?" />
        <div className={styles.calculator}>
          <div data-pilot-enter>
            <h3>Co se počítá do ceny</h3>
            <p>Dvě skla o rozměrech 120 × 200 cm mají dohromady 4,8 m². Když na obě nalepíme jen 60 cm vysoký pruh, pokryjeme 1,44 m².</p>
            <p>U tištěné fólie rozhoduje plocha, u řezaného loga také počet drobných detailů. Do nabídky zahrneme přípravu grafiky, výrobu, cestu a montáž. Cenu ovlivní i přístup ke sklu a sundání staré reklamy.</p>
          </div>
          <div data-pilot-enter>
            <h3>Spočítejte plochu skel</h3>
            <p>Změřte sklo bez rámu. Stejně velká skla stačí zadat jednou a upravit počet.</p>
            {panes.map((pane, index) => (
              <fieldset key={pane.key} className={`${sizes.pair} ${styles.fields}`}
                aria-describedby={order.invalid.includes(index) ? "rozmer-chyba" : undefined}>
                <legend className="sr-only">Rozměr {index + 1}</legend>
                {fields.map(({ name, label, example }) => (
                  <label key={name}>{label}
                    <input inputMode={name === "count" ? "numeric" : "decimal"} autoComplete="off"
                      autoFocus={pane.key > 0 && name === "width"}
                      aria-invalid={order.invalid.includes(index) && !paneValue(name, pane[name])}
                      placeholder={example} value={pane[name]}
                      onFocus={event => event.currentTarget.select()}
                      onChange={event => update(pane.key, name, event.currentTarget.value)} />
                  </label>
                ))}
                {panes.length > 1 && <button type="button" className={styles.remove}
                  aria-label={`Odebrat rozměr ${index + 1}`}
                  onClick={() => setPanes(panes.filter(item => item.key !== pane.key))}>×</button>}
              </fieldset>
            ))}
            <div className={styles.edit}>
              {panes.length < MAX_PANE_GROUPS && <button type="button"
                onClick={() => setPanes([...panes, { ...blankPane, key: nextId.current++ }])}>+ Další rozměr</button>}
              {(panes.length > 1 || panes[0].width || panes[0].height || panes[0].count !== "1") &&
                <button type="button" onClick={() => setPanes([{ ...blankPane, key: 0 }])}>Vymazat rozměry</button>}
            </div>
            <div data-inline-inquiry="" className={styles.result}>
              <div aria-live="polite" aria-atomic="true">
                {order.invalid.length > 0 ? <p id="rozmer-chyba">Doplňte oba rozměry od 1 do 999 cm s nejvýš jedním desetinným místem a celý počet od 1 do 999. Neúplný rozpis se do poptávky nepřenese.</p>
                  : order.area ? <h3>Plocha skel {order.area} m² · {order.count} ks</h3>
                    : <p>Neznáte rozměry? Stačí poslat fotku.</p>}
                {film && <p>Vybraná varianta · {filmLabels[film]}</p>}
              </div>
              <RegionalLink className="btn btn--solid btn--lg" href={order.href} prefetch={false}>
                {order.invalid.length ? "Poptat bez rozměrů" : quote.label}
              </RegionalLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
