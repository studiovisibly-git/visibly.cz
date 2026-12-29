"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useDateValidity } from "@/components/useDateValidity";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import { PrintProof } from "@/components/SizeStudy";
import hub from "@/components/ServiceHub.module.css";
import { registerProductInquiry } from "@/lib/product-inquiry";
import {
  agencyArtwork, agencyCount, agencyDate, agencyDelivery, agencyDimension, agencyFinishes,
  agencyInquiryUrl, agencyMaterials, agencyProducts, emptyAgencyOrder, type AgencyOrder,
} from "@/lib/agency-order";
import { PrintJourney } from "./PrintJourney";
import s from "./AgencyPrint.module.css";

const example: AgencyOrder = {
  product: "bannery", material: "plny", width: "3000", height: "1000", quantity: "6",
  motifs: "2", finish: "lem-oka", artwork: "pdf", date: "", delivery: "pobocky",
};
const preparation = {
  bannery: {
    text: "Připište měřítko PDF a způsob zavěšení. U plachty s oky nechte kolem textu a loga místo na lem. Přesný odstup vám potvrdíme podle uchycení.",
    href: "/tisk/bannery-a-plachty#uchyceni", label: "Jak banner uchytit",
  },
  folie: {
    text: "Pro výřez do tvaru přidejte samostatnou uzavřenou vektorovou křivku. U samolepek na archu uveďte, jestli počítáte jednotlivé samolepky, nebo celé archy.",
    href: "/tisk/samolepky-a-folie", label: "Možnosti výřezu",
  },
  desky: {
    text: "Do nákresu vyznačte středy montážních otvorů. U čirého plexiskla ukažte, odkud bude potisk vidět a kde má zůstat průhledný.",
    href: "/technologie/uv-tisk-na-desky", label: "Bílá barva na průhledné desce",
  },
  plakaty: {
    text: "U každé verze pojmenujte PDF podle místa výlepu. Při tisku do rámu rozlišujte formát papíru a plochu, která po zaklapnutí lišt zůstane vidět.",
    href: "/tisk/plakaty", label: "Vybrat papír na plakáty",
  },
  tiskoviny: {
    text: "U skládaného letáku zadejte rozměr před složením a do zprávy připište výsledný formát. U oboustranného tisku dejte obě strany do jednoho PDF za sebou.",
    href: "/pruvodce/jak-pripravit-data-pro-tisk", label: "Spadávka a bezpečné okraje",
  },
  pos: {
    text: "Přidejte rozpis jedné sady. Stojánek, cenovky a letáky počítejte odděleně. U každé pobočky uveďte, kolik celých sad dostane.",
    href: "/tisk/pos-materialy", label: "Jak sestavit sadu",
  },
  jine: {
    text: "Stačí fotka místa a představa o velikosti. Připište, jestli bude tisk venku a z jaké vzdálenosti ho lidé uvidí.",
    href: "/tisk/velkoformatovy-tisk", label: "Velkoformátový tisk",
  },
};
const measures = [
  ["width", "Šířka v mm", "3000"],
  ["height", "Výška v mm", "1000"],
  ["quantity", "Celkem kusů", "6"],
  ["motifs", "Počet motivů", "2"],
] as const;
const decimal = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 3 });

function Choice<T extends string>({ name, label, options, value, placeholder, onChange }: {
  name: string;
  label: string;
  placeholder: string;
  options: Record<T, string>;
  value: T | null;
  onChange: (selection: T | null) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select name={name} value={value ?? ""} onChange={event => onChange(event.target.value as T || null)}>
        <option value="">{placeholder}</option>
        {(Object.keys(options) as T[]).map(id => <option key={id} value={id}>{options[id]}</option>)}
      </select>
    </label>
  );
}

function issues(order: AgencyOrder, today: string, incompleteDate: boolean) {
  const { width, height, quantity, motifs, date } = order;
  const dimensions: string[] = (["width", "height"] as const).filter(key => order[key] && !agencyDimension(order[key]));
  if (dimensions.length) {
    return { fields: dimensions, text: "Zadejte celé milimetry v rozmezí 1 až 999 999." };
  }
  if (Boolean(width) !== Boolean(height)) {
    return { fields: [width ? "height" : "width"], text: "Doplňte oba rozměry, nebo je zatím nechte prázdné." };
  }
  const counts: string[] = (["quantity", "motifs"] as const).filter(key => order[key] && !agencyCount(order[key]));
  if (counts.length) {
    return { fields: counts, text: "Počty zadávejte v celých číslech od 1 do 9 999 999." };
  }
  if (quantity && Number(motifs) > Number(quantity)) {
    return { fields: ["motifs"], text: "Motivů může být nejvýš tolik, kolik je kusů." };
  }
  if (incompleteDate || (date && (!agencyDate(date) || date < today))) {
    return { fields: ["date"], text: "Vyberte dnešní nebo budoucí datum, případně nechte termín otevřený." };
  }
  return null;
}

function Proof({ order }: { order: AgencyOrder }) {
  const w = agencyDimension(order.width), h = agencyDimension(order.height);
  const count = agencyCount(order.quantity);
  const area = w && h && count ? w * h / 1e6 * count : null;
  const edge = w && h && count && order.finish === "lem-oka" ? (w + h) * 2 / 1000 * count : null;
  const banner = !w || !h || w === 3 * h;
  const print = order.product ? agencyProducts[order.product] : "Tisk pro klienta";
  return (
    <>
      <PrintProof w={w && h ? w : 3000} h={w && h ? h : 1000} unit="mm">
        <svg viewBox={banner ? "0 0 600 200" : "0 0 360 360"} preserveAspectRatio="xMidYMid slice" focusable="false">
          {banner ? <use href="#agency-opava" /> : <>
            <rect width="360" height="360" fill="#ff5524" />
            <circle cx="180" cy="180" r="151" fill="#161615" />
            <circle cx="180" cy="180" r="57" fill="#fff4d8" />
            <circle cx="180" cy="180" r="8" fill="#161615" />
            {[0,1,2,3].map(i => <path key={i} d={`M-12 ${281+i*12}Q79 ${211+i*12} 164 ${236+i*12}T385 ${156+i*15}`}
              fill="none" stroke="#fff4d8" strokeWidth="7" />)}
          </>}
        </svg>
      </PrintProof>
      <div className={s.total} role="status" aria-atomic="true">
        <h3>{print}{count ? " · " + decimal.format(count) + " ks" : ""}</h3>
        <p>{w && h ? `${decimal.format(w)} × ${decimal.format(h)} mm` : "Rozměr na obrázku je ilustrační."}
          {area !== null && <> · {area < .001 ? "méně než 0,001" : decimal.format(area)} m² celkem</>}
          {edge !== null && <> · {decimal.format(edge)} m lemu</>}
        </p>
        {order.product && (order.material || order.finish) && <p>
          {[order.material && agencyMaterials[order.product][order.material], order.finish && agencyFinishes[order.product][order.finish]].filter(Boolean).join(" · ")}
        </p>}
        <p>{order.delivery === "pobocky" ? "Do zprávy připište, kolik kusů které verze patří na každou adresu." :
          order.delivery === "klient" ? "Počítáme s neutrálním balením. Dodací list můžete přidat k podkladům." :
          "Výběr přeneseme do poptávky. Odkaz na tisková data doplníte v dalším kroku."}</p>
      </div>
    </>
  );
}

export function AgencyPrint({ children, scene }: { children: ReactNode; scene: ReactNode }) {
  const [order, setOrder] = useState(emptyAgencyOrder);
  const [today, setToday] = useState("");
  const heading = useRef<HTMLElement>(null);
  const { product } = order;
  const help = product && preparation[product];
  const { incompleteDate, resetDate, dateProps, dateKey } = useDateValidity();
  const error = issues(order, today, incompleteDate);
  const href = error ? null : agencyInquiryUrl(order);
  const active = incompleteDate || Object.values(order).some(Boolean);

  useEffect(() => {
    const date = new Date();
    setToday(new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);
  useEffect(() => {
    if (active && href) return registerProductInquiry(href);
  }, [active, href]);

  function update(patch: Partial<AgencyOrder>) {
    setOrder(prev => ({ ...prev, ...patch }));
  }
  function showExample() {
    if (!active) setOrder(example);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <PrintJourney onExample={showExample} hasOrder={active}>{scene}</PrintJourney>
      {children}
      <section ref={heading} tabIndex={-1} aria-label="Konfigurátor tisku pro agentury"
        className={`container ${hub.handover} ${s.section}`} id="zadani" data-pilot-sequence="reading">
        <SectionHead title="Co potřebujete nacenit?" text="Vyplňte jen to, co už víte. Počty kusů sečtěte za všechny motivy. Materiál i dokončení můžeme vybrat spolu." />
        <div className={s.layout} data-inquiry-clearance="">
          <div className={s.controls} data-pilot-enter data-pilot-controls="">
            <Choice name="tisk" label="Druh tisku" placeholder="Vyberte výrobek" options={agencyProducts} value={product}
              onChange={product => update({ product, material: null, finish: null })} />
            <div className={s.grid}>
              {measures.map(([key, title, placeholder]) => {
                const invalid = error?.fields.includes(key);
                return (
                  <label key={key} className="field">
                    <span>{title}</span>
                    <input type="text" inputMode="numeric" name={key} placeholder={"např. " + placeholder} autoComplete="off"
                      aria-invalid={Boolean(invalid)} aria-describedby={invalid ? "chyba-zadani" : undefined}
                      value={order[key]} onChange={event => update({ [key]: event.target.value.trim() })} />
                  </label>
                );
              })}
            </div>
            {product && <div className={s.variants} key={product}>
              {product !== "jine" && <Choice name="material" label="Materiál" options={agencyMaterials[product]} placeholder="Nechám si poradit"
                value={order.material} onChange={material => update({ material })} />}
              <Choice name="dokonceni" label="Dokončení" options={agencyFinishes[product]} placeholder="Domluvíme spolu"
                value={order.finish} onChange={finish => update({ finish })} />
            </div>}
            <Choice name="data" label="Tisková data" options={agencyArtwork} placeholder="Stav podkladů"
              value={order.artwork} onChange={artwork => update({ artwork })} />
            <Choice name="predani" label="Předání" options={agencyDelivery} placeholder="Kam s hotovým tiskem?"
              value={order.delivery} onChange={delivery => update({ delivery })} />
            <label className="field">
              <span>Kdy má být tisk u příjemce?</span>
              <input key={dateKey} {...dateProps} type="date" name="termin" value={order.date} min={today}
                aria-invalid={Boolean(error?.fields.includes("date"))}
                aria-describedby={error?.fields.includes("date") ? "chyba-zadani" : undefined}
                onChange={event => update({ date: event.target.value })} />
            </label>
            <div className={s.end}>
              <button type="button" className="underline-slide" onClick={() => { resetDate(); setOrder(active ? emptyAgencyOrder : example); }}>
                {active ? "Vymazat zadání" : "Vyzkoušet vzor se šesti bannery"}
              </button>
            </div>
            <p id="chyba-zadani" role="alert" className={s.error}>{error?.text}</p>
          </div>
          <div data-pilot-enter className={s.summary} data-inline-inquiry="">
            <Proof order={order} />
            {!href ? <CorrectInquiry sectionId="zadani" describedBy="chyba-zadani" /> :
              <Link className="btn btn--solid btn--lg" href={href}>Nacenit zakázku pro klienta</Link>}
            {help && <div className={s.help}>
              <h4>Co připsat k datům</h4>
              <p>{help.text}</p>
              <Link className="arrow-link" href={help.href}><LinkLabel>{help.label}</LinkLabel></Link>
            </div>}
          </div>
        </div>
      </section>
    </>
  );
}
