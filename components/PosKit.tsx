"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import { RegionalLink } from "@/components/RegionalLink";
import { useEffect, useState } from "react";
import { posOrder, type PosValues } from "@/lib/pos-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { SectionHead } from "./Sections";
import hub from "./ServiceHub.module.css";
import sheet from "./SheetFields.module.css";
import shared from "./SizeStudy.module.css";
import styles from "./Pos.module.css";

const sample: PosValues = { stores: "4", pult: "1", regal: "3", plocha: "1", duration: "akce" };
const labels = { pult: "Pultové displeje", regal: "Wobblery", plocha: "Podlahové stojky" };
const products = Object.keys(labels) as (keyof typeof labels)[];
const number = (count: number) => count.toLocaleString("cs-CZ");

export function PosKit() {
  const [values, setValues] = useState(sample);
  const [edited, setEdited] = useState(false);
  const order = posOrder(values);
  const selected = edited && order?.href;

  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function update(fields: Partial<PosValues>) {
    setValues(current => ({ ...current, ...fields }));
    setEdited(true);
  }

  const invalidStores = !/^\d{1,4}$/.test(values.stores) || !Number(values.stores);
  const invalidCount = (id: keyof typeof labels) => !/^\d{0,4}$/.test(values[id]);
  function step(id: keyof typeof labels, delta: -1 | 1) {
    const current = invalidCount(id) ? 0 : Number(values[id]);
    const next = current + delta;
    return (
      <button type="button" disabled={next < 0 || next > 9999}
        aria-label={`${delta === 1 ? "Přidat" : "Odebrat"} kus – ${labels[id]}`}
        onClick={() => update({ [id]: String(next) })}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M2 10H18" />
          {delta === 1 && <path d="M10 2V18" />}
        </svg>
      </button>
    );
  }

  function input(id: Exclude<keyof PosValues, "duration">) {
    const invalid = id === "stores" ? invalidStores : invalidCount(id);
    return (
      <input id={`pos-${id}`} name={id} inputMode="numeric" autoComplete="off" value={values[id]}
        placeholder={id === "stores" ? undefined : "0"}
        aria-invalid={invalid || undefined} aria-describedby={invalid ? "sada-stav" : undefined}
        onFocus={event => event.currentTarget.select()} onChange={event => update({ [id]: event.target.value })} />
    );
  }

  return (
    <section className={`container ${hub.handover}`} id="sada" data-pilot-sequence="reading">
      <SectionHead title="Kolik kusů pro všechny pobočky?" circleMotion />
      <div className={styles.kit} data-pilot-controls="" data-inquiry-clearance="">
        <div data-pilot-enter>
          <h3>Sada pro jednu prodejnu</h3>
          <p>Upravte počty v jedné sadě. Co nepotřebujete, nechte prázdné nebo zadejte nulu.</p>
          <div className={styles.list}>
            {products.map(id => (
              <div key={id}>
                <label htmlFor={`pos-${id}`}>{labels[id]}</label>
                {step(id, -1)}
                {input(id)}
                {step(id, 1)}
              </div>
            ))}
          </div>
          <div className={`${shared.pair} ${styles.options}`}>
            <label>Počet prodejen{input("stores")}</label>
            <label className={sheet.stock}>Délka kampaně
              <select name="duration" value={values.duration}
                onChange={e => update({ duration: e.target.value as PosValues["duration"] })}>
                <option value="akce">Krátká akce</option>
                <option value="trvale">Dlouhodobě</option>
                <option value="nevim">Zatím nevím</option>
              </select>
            </label>
          </div>
        </div>
        <div className={styles.total} data-pilot-enter>
          <div id="sada-stav" aria-live="polite" aria-atomic="true">
            {order ? <>
              <h3>Celkem pro {number(order.stores)} {order.stores === 1 ? "prodejnu" : order.stores <= 4 ? "prodejny" : "prodejen"}</h3>
              <strong key={order.total}>{number(order.total)} ks</strong>
              <dl>
                {products.map(id => order.counts[id] > 0 && (
                  <div key={id}><dt>{labels[id]}</dt><dd>{number(order.counts[id])} ks</dd></div>
                ))}
              </dl>
            </> : <p>{invalidStores ? "Počet prodejen zadejte jako celé číslo od 1 do 9 999."
              : products.some(invalidCount) ? "Počty kusů zadejte jako celá čísla od 0 do 9 999."
              : "Do sady přidejte alespoň jeden kus."}</p>}
          </div>
          {order ? <>
            <p>Do poptávky přeneseme celý rozpis. Pokud se pobočky liší, počty v ní můžete upravit.</p>
            <RegionalLink className="btn btn--solid btn--lg" href={order.href} prefetch={false}>Nacenit materiály do prodejny</RegionalLink>
          </> : (invalidStores || products.some(invalidCount)) &&
            <CorrectInquiry sectionId="sada" describedBy="sada-stav" />}
        </div>
      </div>
    </section>
  );
}
