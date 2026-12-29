"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import sizes from "@/components/SizeStudy.module.css";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { registerProductInquiry } from "@/lib/product-inquiry";
import {
  buildings, design, installation, plaques, quantities, symbols, wayCount, wayfindingInquiryUrl, wayfindingPlan,
  type WayCount, type WayOrder, type WaySymbol,
} from "@/lib/wayfinding-order";
import s from "./WayPlanner.module.css";

const empty: WayOrder = {
  objekt: null, podlazi: "", dvere: "", tabule: "", smerovky: "", poradit: false,
  jmenovky: null, piktogramy: [], instalace: null, navrh: null,
};
const counts = Object.keys(quantities) as WayCount[];
const placeholders = { podlazi: "3", dvere: "12", tabule: "1", smerovky: "4" };
const pictograms: Record<WaySymbol, string> = {
  wc: "M5 10v10m-3-7V9q0-2 2-2h2q2 0 2 2v4M3.5 4a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1-3 0M12 2v20M17.5 4a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1-3 0M18 7h2l2.5 9h-7zM19 16v4",
  vytah: "M4 10h16v12H4zM8 7V2m-3 3 3-3 3 3M16 2v5m-3-3 3 3 3-3M12 10v12",
  schody: "M2 20h5v-5h5v-5h5V5h5M3 11l7-7m0 5V4H5",
  recepce: "M2 20h20M3 16h18v-1a9 9 0 0 0-18 0zM12 6V3M10 3h4",
  parkovani: "M3 2h18v20H3zM10 18V6h3a3 3 0 0 1 0 6h-3",
  pristup: "M7 11a5.5 5.5 0 1 0 7 6M8 4a2 2 0 1 1 4 0a2 2 0 1 1-4 0M10 6l1 8h6l3 6h2M11 10h5",
};

// Řez je ilustrační, ukáže nejvýše pět podlaží a pět dveří na každém z nich.
// Přesné počty zůstanou v souhrnu i v zadání bez ohledu na velikost náhledu.
function Building({ order }: { order: WayOrder }) {
  const floors = Math.min(5, Number(wayCount("podlazi", order.podlazi) ?? 3));
  const rooms = Number(wayCount("dvere", order.dvere) ?? floors * 4);
  const boards = Number(wayCount("tabule", order.tabule) ?? 1);
  const arrows = order.poradit ? floors : Number(wayCount("smerovky", order.smerovky) ?? floors);
  const width = Math.min(340, 150 + 44 * Math.ceil(rooms / floors));
  const left = 300 - width / 2;
  const roof = -floors * 66;
  return (
    <svg viewBox="0 0 600 438" className={s.model} aria-hidden="true">
      <circle cx="460" cy="110" r="63" fill="#fcf5e6" />
      <path d="M66 359 210 281 592 339 464 422Z" fill="#d9d3c7" />
      <path d="M28 337 180 260 586 324 435 401Z" fill="#fdfcf9" />
      <path d="M284 337 457 323 570 322 432 387Z" fill="#e1dccf" />
      <g transform={`translate(${left} 316) skewY(9) scale(1 .83)`}>
        <path d={`M${width} 0l56 -31V${roof - 31}l-56 31`} fill="#9a7961" />
        <path d={`M0 ${roof}l56 -31h${width}l-56 31Z`} fill="#fffdf8"/>
        {Array.from({ length: floors }, (_, i) => {
          const doors = Math.min(5, Math.floor(rooms / floors) + (i < rooms % floors ? 1 : 0));
          return (
            <g key={i} transform={`translate(0 ${-i * 66})`}>
              <g className={s.storey}>
                <rect width={width} height="66" y="-66" fill="#dbc1a5" />
                <rect width={width} height="50" y="-63" fill="#eee5d7"/>
                <rect width="44" height="58" y="-66" fill="#174f44" />
                <text x="22" y="-29" textAnchor="middle" fill="#fff9ee" fontSize="23">{String(i).padStart(2, "0")}</text>
                {Array.from({ length: doors }, (_, j) => (
                  <g key={j} transform={`translate(${55 + (j + .5) * (width - 112) / doors} -13)`}>
                    <path d="M-14 0v-43h28V0" fill="#674939"/>
                    <path d="M-11 0v-41h25V0" fill="#bc8963"/>
                    <path d="M8 -19h6" stroke="#fff1cd" strokeWidth="2" />
                    <path d="M-7 -32H9" stroke={order.jmenovky === "vymenne" ? "#fff6db" : "#174f44"} strokeWidth="6"/>
                  </g>
                ))}
                {i < arrows && <g transform={`translate(${width - 40} -47)`}>
                  <rect width="32" height="22" fill="#174f44"/>
                  <path d="M6 11h20m-7-7 7 7-7 7" fill="none" stroke="#fff9ee" strokeWidth="2.8" />
                </g>}
                <path d={`M0 -13h${width}l-21 11H-21Z`} fill="#fffdfa"/>
                <path d={`M-21 -2h${width}v5H-21Z`} fill="#c6b7a3"/>
                <path d={`M${width - 21} -2l77 -42v5l-77 42Z`} fill="#b9a58e"/>
              </g>
            </g>
          );
        })}
      </g>
      <path d={`M307 381l53 -24L${left + 45} 326`} fill="none" stroke="#d45222" strokeWidth="5"/>
      <circle cx="307" cy="381" r="6" fill="#d45222"/>
      {boards > 0 && <g transform={`translate(${left - 40} 344) skewY(9)`}>
        <path d="M0 0v-87l7-4h52v86l-7 5" fill="#0c382f"/>
        <path d="M0 0v-87h52V0" fill="#174f44"/>
        <path d="M9 -70h33m-33 10h25M9 -50h33M9 -40h25" stroke="#f8efdc" strokeWidth="3" />
        <path d="M9 -20h27m-8-8 8 8-8 8" stroke="#f1aa75" strokeWidth="4" fill="none" />
      </g>}
    </svg>
  );
}

export function WayPlanner() {
  const [order, setOrder] = useState(empty);
  const update = (patch: Partial<WayOrder>) => setOrder(current => ({ ...current, ...patch }));
  const { href, invalid } = wayfindingPlan(order);
  const hasSelection = href !== wayfindingInquiryUrl(null);

  useEffect(() => {
    if (href && hasSelection) return registerProductInquiry(href);
  }, [hasSelection, href]);
  useEffect(() => {
    function choose(event: Event) {
      const type = (event as CustomEvent).detail;
      if (type === "firma" || type === "hotel" || type === "ordinace" || type === "areal") {
        setOrder(current => ({ ...current, objekt: type }));
      }
    }
    window.addEventListener("visibly:wayfinding-example", choose);
    return () => window.removeEventListener("visibly:wayfinding-example", choose);
  }, []);

  function options<K extends "objekt" | "jmenovky" | "instalace" | "navrh">(
    name: K, legend: string, choices: Record<NonNullable<WayOrder[K]>, string>,
  ) {
    return (
      <fieldset>
        <legend>{legend}</legend>
        <div className={name === "objekt" ? s.buildings : s.pair}>
          {(Object.keys(choices) as NonNullable<WayOrder[K]>[]).map(id => (
            <button type="button" key={id} aria-pressed={order[name] === id}
              onClick={() => update({ [name]: order[name] === id ? null : id })}>{choices[id]}</button>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <section className={`container ${hub.handover}`} id="zadani" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Kolik míst potřebujete označit?"
        text="Vyplňte jen to, co už víte. Počty směrovek můžeme doplnit společně podle půdorysu nebo fotek." />
      <div className={s.planner} data-pilot-sequence="reading">
        <div className={s.scope} data-pilot-enter>
          {options("objekt", "Co označujeme?", buildings)}
          <div>
            <div className={`${sizes.pair} ${s.fields}`}>
              {counts.map(id => (
                <label key={id}>{quantities[id]}
                  <input inputMode="numeric" name={id} autoComplete="off" placeholder={placeholders[id]}
                    disabled={id === "smerovky" && order.poradit}
                    value={id === "smerovky" && order.poradit ? "" : order[id]}
                    aria-invalid={invalid.includes(id)} aria-describedby="way-counts"
                    onChange={event => update({ [id]: event.currentTarget.value })}/>
                </label>
              ))}
            </div>
            <label className={s.help}>
              <input type="checkbox" checked={order.poradit} onChange={event => update({ poradit: event.currentTarget.checked })}/>
              Potřebuji poradit s počtem směrovek
            </label>
            <p className={s.note} id="way-counts" aria-live="polite">
              {!href
                ? "Podlaží zadejte od 1 do 999, ostatní počty od 0 do 99 999. Použijte celá čísla nebo nechte pole prázdné."
                : "Přízemí počítejte jako jedno podlaží. Zahrňte jen dveře, které se mají označit."}
            </p>
          </div>
        </div>

        <div className={s.preview} data-pilot-enter>
          <Building order={order}/>
          <p className={s.note}>Ilustrační řez budovou. Počty pro poptávku vidíte níže.</p>
          <dl className={s.summary}>
            {counts.map(id => (
              <div key={id}>
                <dt>{quantities[id]}</dt>
                <dd>{id === "smerovky" && order.poradit ? "Poradit" : wayCount(id, order[id]) ?? "—"}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={s.finish} data-pilot-enter>
          {options("jmenovky", "Jmenovky na dveřích", plaques)}
          <fieldset>
            <legend>Piktogramy</legend>
            <div className={s.icons}>
              {(Object.keys(symbols) as WaySymbol[]).map(id => {
                const active = order.piktogramy.includes(id);
                return (
                  <button type="button" key={id} aria-pressed={active} onClick={() =>
                    update({ piktogramy: active ? order.piktogramy.filter(item => item !== id) : [...order.piktogramy, id] })}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={pictograms[id]}/></svg>
                    {symbols[id]}
                  </button>
                );
              })}
            </div>
          </fieldset>
          {options("instalace", "Co máme nacenit?", installation)}
          {options("navrh", "Grafický návrh", design)}
          <div data-inline-inquiry="">
            <p className={s.note}>{href
              ? "Výběr přeneseme do poptávky. Tam ho můžete upravit a přidat místo i termín."
              : "Před naceněním prosím opravte označené počty."}</p>
            <div className={s.actions}>
              {href ? <Link href={href} className="btn btn--solid btn--lg" prefetch={false}>Nacenit značení budovy</Link>
                : <CorrectInquiry sectionId="zadani" describedBy="way-counts" />}
              {hasSelection && <button type="button" data-reset="" onClick={() => setOrder(empty)}>Zrušit výběr</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
