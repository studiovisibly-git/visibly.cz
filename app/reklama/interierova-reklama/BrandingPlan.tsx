"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { brandingInquiryUrl, brandingParts, brandingSpaces, type BrandingOrder, type BrandingPart, type BrandingSpace } from "@/lib/branding-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import s from "./Branding.module.css";

const empty: BrandingOrder = { space: null, parts: [], rented: false, afterHours: false };
export const parts = Object.keys(brandingParts) as BrandingPart[];
const spaces = Object.keys(brandingSpaces) as BrandingSpace[];
const hints = {
  recepce: "Vyfoťte pult od vchodu. Uvidíme, kolik místa zbývá na logo nad hlavou recepční.",
  kancelar: "Vyfoťte příčky z chodby. Připište, ve kterých místnostech potřebujete soukromí.",
  prodejna: "Zachyťte cestu od dveří k pokladně. Vyznačte, kde budete často měnit nabídku.",
  jine: "Popište, kam má návštěvník dojít a co ho má po cestě zaujmout.",
};

const PlanContext = createContext<{
  order: BrandingOrder;
  update: (patch: Partial<BrandingOrder>) => void;
} | null>(null);

export function useBrandingPlan() {
  const plan = useContext(PlanContext);
  if (!plan) throw new Error("Missing BrandingProvider");
  return plan;
}

export function BrandingProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState(empty);
  const href = brandingInquiryUrl(order);
  useEffect(() => {
    if (href !== brandingInquiryUrl(null)) return registerProductInquiry(href);
  }, [href]);

  function update(patch: Partial<BrandingOrder>) {
    setOrder(prev => ({ ...prev, ...patch }));
  }
  return <PlanContext.Provider value={{ order, update }}>{children}</PlanContext.Provider>;
}

export function BrandingPlan() {
  const { order, update } = useBrandingPlan();
  const href = brandingInquiryUrl(order);
  const summary = [
    order.space && brandingSpaces[order.space],
    ...parts.filter(id => order.parts.includes(id)).map(id => brandingParts[id]),
    order.rented && "Pronájem", order.afterHours && "Montáž mimo provoz",
  ].filter(Boolean).join(" · ");

  return (
    <section className={`container ${hub.handover}`} id="zadani" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Jaký prostor řešíte?" text="Sestavte si zadání pro nacenění. Stačí vybrat, co už víte." />
      <div className={s.plan} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <div className={s.spaces} role="group" aria-label="Typ prostoru">
            {spaces.map(id => (
              <button type="button" key={id} aria-pressed={order.space === id}
                onClick={() => update({ space: order.space === id ? null : id })}>{brandingSpaces[id]}</button>
            ))}
          </div>
          <p className={s.advice} aria-live="polite">
            {order.space ? hints[order.space] : "Vyberte typ prostoru a poradíme vám, co vyfotit pro první návrh."}
          </p>
          <label className={s.flag}>
            <input type="checkbox" checked={order.rented} onChange={e => update({ rented: e.target.checked })} />
            Prostor máme v pronájmu
          </label>
          <label className={s.flag}>
            <input type="checkbox" checked={order.afterHours} onChange={e => update({ afterHours: e.target.checked })} />
            Montáž mimo provozní dobu
          </label>
        </div>
        <fieldset className={s.options} data-pilot-enter>
          <legend>Co chcete nacenit?</legend>
          {parts.map(id => (
            <label key={id}>
              {brandingParts[id]}
              <input type="checkbox" checked={order.parts.includes(id)}
                onChange={e => update({ parts: e.target.checked ? [...order.parts, id] : order.parts.filter(item => item !== id) })} />
            </label>
          ))}
        </fieldset>
      </div>
      <div className={s.summary} data-inline-inquiry="">
        <div>
          <p>Do poptávky</p>
          <strong aria-live="polite">{summary || "Výběr nechám na vás"}</strong>
        </div>
        <button type="button" disabled={!summary} onClick={() => update(empty)}>Smazat výběr</button>
        <Link className="btn btn--solid btn--lg" href={href}>Nacenit značení</Link>
      </div>
    </section>
  );
}
