"use client";

import { RegionalLink } from "@/components/RegionalLink";
import { useEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import sheet from "@/components/SheetFields.module.css";
import sizes from "@/components/SizeStudy.module.css";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { epsonPrint, rollLayout } from "@/lib/roll-layout";
import { solventDeliveries, solventFinishes } from "@/lib/solvent-order";
import {
  filmLabels, MAX_PANE_GROUPS, paneValue, printStorefrontHref, readStorefrontConfig, storefrontInquiry,
  type Film, type PaneInput, type StorefrontOptions,
} from "@/lib/storefront";
import type { LinkItem } from "@/lib/types";
import { StorefrontPreview } from "./StorefrontPreview";
import styles from "./storefront.module.css";

const films: { id: Film; text: string }[] = [
  { id: "rezana", text: "Logo a otevírací doba bez pozadí. Kolem písmen je vidět na zboží." },
  { id: "mlecna", text: "Pruh s efektem pískovaného skla dopřeje hostům soukromí a propustí světlo." },
  { id: "tistena", text: "Neprůhledný tisk zakryje zadní stěnu regálu fotkou produktu nebo sezónní nabídkou." },
  { id: "perforovana", text: "Přes dírkovanou fólii One Way Vision vidíte ven. Po rozsvícení může být vidět i dovnitř." },
];

function FilmSelection({ film, onChange, href, bare, onCompare }: {
  film: Film | null;
  onChange: (choice: Film | null) => void;
  href: string;
  bare: boolean;
  onCompare: () => void;
}) {
  const comparison = useRef<HTMLDivElement>(null);

  function choose(id: Film | null) {
    onChange(id);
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
        <StorefrontPreview film={film} bare={bare} onCompare={onCompare} />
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
          <a className="arrow-link" href="#cena"><LinkLabel arrow="↓">Zadat rozměry</LinkLabel></a>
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

function RollNotes({ panes }: { panes: PaneInput[] }) {
  const rows = panes.filter(pane => pane.width && pane.height);
  return (
    <div className={styles.roll}>
      {rows.map((pane, index) => {
        const { panels, vertical, atLimit } = rollLayout(
          paneValue("width", pane.width), paneValue("height", pane.height), Number(pane.count), epsonPrint,
        );
        return <p key={index}>
          {rows.length > 1 && <>{pane.width} × {pane.height} cm · </>}
          {panels === 1 ? "Fólie na každé sklo se vejde na roli v jednom kuse."
            : <>Na jedno sklo potřebujeme alespoň {panels} {panels < 5 ? "díly" : "dílů"}.{" "}
              Fólii rozdělíme {vertical ? "svisle" : "vodorovně"}.</>}
          {atLimit && " Na přesahy už nezbývá rezerva."}
        </p>;
      })}
      <p>Počítáme se šířkou tisku {epsonPrint.widthMm / 10} cm. Přesahy ověříme před výrobou.</p>
    </div>
  );
}

export function StorefrontPlanner({ quote }: { quote: LinkItem }) {
  const [film, setFilm] = useState<Film | null>(null);
  const [bare, setBare] = useState(false);
  const [finish, setFinish] = useState<StorefrontOptions["finish"]>("poradit");
  const [delivery, setDelivery] = useState<StorefrontOptions["delivery"]>();
  const [prefilled, setPrefilled] = useState<"sample" | "order" | null>(null);
  const [panes, setPanes] = useState([{ ...blankPane, key: 0 }]);
  const nextId = useRef(1);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const config = readStorefrontConfig(params);
    if (!config) return;
    const sample = new URL(printStorefrontHref, window.location.origin).searchParams;
    setPrefilled([...sample].every(([key, value]) => params.get(key) === value) ? "sample" : "order");
    setFilm(config.film);
    setFinish(config.finish ?? "poradit");
    setDelivery(config.delivery);
    if (config.panes.length) {
      setPanes(config.panes.map((pane, key) => ({ ...pane, key })));
      nextId.current = config.panes.length;
    }
  }, []);

  const order = storefrontInquiry(film, panes, { finish, delivery });
  const selected = order.href !== quote.href ? order.href : null;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function update(key: number, field: keyof PaneInput, value: string) {
    setPanes(current => current.map(item => item.key === key ? { ...item, [field]: value } : item));
  }

  function chooseFilm(next: Film | null) {
    setBare(false);
    setFilm(next);
  }

  return (
    <div data-inquiry-clearance="">
      <FilmSelection film={film} onChange={chooseFilm} bare={bare} onCompare={() => setBare(!bare)} href={order.href} />
      <section className={`container ${hub.handover}`} id="cena" data-pilot-sequence="reading">
        <SectionHead circleMotion title={prefilled ? "Upravte polep výlohy" : "Kolik stojí polep výlohy?"}
          eyebrow={prefilled === "sample" ? "Vzorová zakázka z přehledu tisku" : undefined} />
        <div className={styles.calculator} data-pilot-controls="">
          <div data-pilot-enter>
            <h3>Fólie a předání</h3>
            <label className={sheet.stock}>Druh fólie
              <select name="folie" value={film ?? ""} onChange={e => chooseFilm(e.target.value as Film || null)}>
                <option value="">Nechám si poradit</option>
                {films.map(({ id }) => <option key={id} value={id}>{filmLabels[id]}</option>)}
              </select>
            </label>
            {film === "tistena" && <label className={sheet.stock}>Laminace
              <select name="laminace" value={finish} onChange={e => setFinish(e.target.value as StorefrontOptions["finish"])}>
                {Object.entries(solventFinishes).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>}
            <label className={sheet.stock}>Předání
              <select name="predani" value={delivery ?? ""} onChange={e => setDelivery(e.target.value as StorefrontOptions["delivery"] || undefined)}>
                <option value="">Domluvíme se</option>
                {Object.entries(solventDeliveries).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
            <a className={`arrow-link ${styles.compare}`} href="#varianty"><LinkLabel arrow="↑">Porovnat fólie ve dne i večer</LinkLabel></a>
          </div>
          <div className={styles.dimensions} data-pilot-enter>
            <h3>Spočítejte plochu skel</h3>
            <p>Změřte sklo bez rámu. Stejně velká skla stačí zadat jednou a upravit počet.</p>
            {panes.map((pane, index) => (
              <fieldset key={pane.key} className={`${sizes.pair} ${styles.fields}`}
                aria-describedby={order.invalid.includes(index) ? "rozmer-chyba" : undefined}>
                <legend className="sr-only">Rozměr {index + 1}</legend>
                {fields.map(({ name, label, example }) => (
                  <label key={name}>{label}
                    <input inputMode={name === "count" ? "numeric" : "decimal"} autoComplete="off"
                      autoFocus={pane.key > 0 && !pane.width && name === "width"}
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
                {film === "tistena" && order.area && <RollNotes panes={panes} />}
              </div>
              <RegionalLink className="btn btn--solid btn--lg" href={order.href} prefetch={false}>
                {order.invalid.length ? "Poptat bez rozměrů" : quote.label}
              </RegionalLink>
            </div>
          </div>
          <div data-pilot-enter>
            <h3>Co se počítá do ceny</h3>
            {!prefilled && <p>Dvě skla o rozměrech 120 × 200 cm mají dohromady 4,8 m². Když na obě nalepíme jen 60 cm vysoký pruh, pokryjeme 1,44 m².</p>}
            <p>U tištěné fólie rozhoduje plocha, u řezaného loga také počet drobných detailů. Do nabídky zahrneme přípravu grafiky, výrobu, cestu a montáž. Cenu ovlivní i přístup ke sklu a sundání staré reklamy.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
