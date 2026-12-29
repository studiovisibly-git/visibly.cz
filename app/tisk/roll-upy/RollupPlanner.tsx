"use client";

import { useEffect, useState } from "react";
import { useDateValidity } from "@/components/useDateValidity";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { EMAIL, EMAIL_HREF } from "@/lib/site";
import { InquiryButton } from "@/components/FinalCta";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { rollupExampleOrder, rollupPlan, rollupInquiryUrl, rollupSidesAllowed, type RollupOrder } from "@/lib/rollup-order";
import { ProductView } from "./ProductView";
import s from "./Rollup.module.css";

const empty: RollupOrder = {
  variant: null, width: null, sides: null, artwork: null, quantity: "", date: "", delivery: null,
};
const prague = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" });
const tips = {
  "85": "Na kraj stánku nebo vedle dveří. Nechte místo i na vysunuté nožky.",
  "100": "Širší plocha dá víc prostoru fotografii vedle krátkého titulku.",
  "120": "Za prezentační pult. To hlavní nechte nad deskou, spodní část se za ní schová.",
  "150": "Široké pozadí na prezentaci. Předem změřte místo mezi stěnami stánku.",
};

function SizedPreview({ width, twoSided }: { width: number; twoSided: boolean }) {
  const [back, setBack] = useState(false);
  return (
    <div>
      <ProductView width={width} twoSided={twoSided} back={back} />
      {twoSided && (
        <button className={s.flip} type="button" onClick={() => setBack(!back)}
          aria-label={back ? "Ukázat přední stranu. Teď vidíte zadní, šipka míří doleva." : "Otočit stojan. Teď vidíte přední stranu, šipka míří doprava."}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M7 14c-3-.5-5-2-5-4 0-5.8 16-5.8 16 0 0 2.4-3 4-7.5 4.3m3.3-3.1-3.3 3.1 3.3 3.1" />
          </svg>
          {back ? "Ukázat přední stranu" : "Otočit stojan"}
        </button>
      )}
    </div>
  );
}

export function RollupPlanner() {
  const [order, setOrder] = useState(empty);
  const [today, setToday] = useState("");
  const { incompleteDate, resetDate, dateProps, dateKey } = useDateValidity();
  useEffect(() => {
    const refresh = () => setToday(prague.format(new Date()));
    refresh();
    window.addEventListener("focus", refresh);
    const selection = rollupExampleOrder(new URLSearchParams(window.location.search));
    if (selection) setOrder(current => ({ ...current, ...selection }));
    return () => window.removeEventListener("focus", refresh);
  }, []);

  const { variant, width, sides, quantity, artwork, date, delivery } = order;
  const { count, invalidCount, invalidDate, link } = rollupPlan(order, today, incompleteDate);
  useEffect(() => {
    if (link && link !== rollupInquiryUrl(null)) return registerProductInquiry(link);
  }, [link]);

  function clear() {
    setOrder(empty);
    resetDate();
  }

  function edit(changes: Partial<RollupOrder>) {
    setToday(prague.format(new Date()));
    setOrder(prev => {
      const next = { ...prev, ...changes };
      if (!rollupSidesAllowed(next.variant, next.width, next.sides)) next.sides = null;
      return next;
    });
  }

  type Field = "variant" | "width" | "sides" | "artwork";
  function options<K extends Field>(key: K, name: string, title: string, labels: Record<NonNullable<RollupOrder[K]>, string>) {
    return (
      <fieldset>
        <legend>{title}</legend>
        <div className={key === "width" ? s.widths : s.options}>
          {(Object.keys(labels) as NonNullable<RollupOrder[K]>[]).map(id => (
            <label key={id}>
              <input type="radio" name={name} value={id} checked={order[key] === id}
                disabled={key === "sides" && id === "obe" && !rollupSidesAllowed(variant, width, "obe")}
                onChange={() => edit({ [key]: id })} />
              <span>{labels[id]}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  const size = width && width !== "jina" && width !== "nevim" ? width : null;
  const replacement = variant === "vymena";
  const panels = count && sides ? count * (sides === "obe" ? 2 : 1) : null;

  return (
    <section id="vyber" className={`container ${hub.handover}`} data-pilot-sequence="reading" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Celý roll-up, nebo jen nový tisk?" circleMotion />
      <noscript><p>Pro výběr zapněte JavaScript nebo nám na <a href={EMAIL_HREF}>{EMAIL}</a> napište, kolik stojanů potřebujete a jestli už máte vlastní kazetu.</p></noscript>
      <div className={s.planner}>
        <div className={s.start} data-pilot-enter>
          {options("variant", "varianta", "Co potřebujete?", { nova: "Novou sestavu", vymena: "Vyměnit grafiku" })}
          <p className={s.note} aria-live="polite">
            {replacement ? "Do poptávky přidejte odkaz na fotky kazety a horní lišty. Ověříme, jestli do nich půjde osadit nový pás."
              : variant === "nova" ? "Dostanete sestavený roll-up s potiskem a přepravní taškou. Na místě už jen rozložíte stojan."
              : "Máte už konstrukci? Při výměně grafiky můžete dál používat původní kazetu i tašku."}
          </p>
          {options("width", "sirka", "Šířka tisku v cm", { "85": "85", "100": "100", "120": "120", "150": "150", jina: "Jiná", nevim: "Nevím" })}
        </div>
        <figure className={s.preview} data-pilot-enter>
          <SizedPreview key={sides} width={Number(size ?? 85)} twoSided={sides === "obe"} />
          <figcaption aria-live="polite">
            <h3>{!size || replacement ? "Ukázka " : ""}{size ?? 85} × 200 cm</h3>
            <p>{replacement ? "Změřte šířku potištěného pásu bez kazety. Výšku zkontrolujeme podle vaší podpěrné tyče."
               : width === "jina" ? "Doplňte v poptávce rozměry místa. Ověříme i jiné formáty a širší sestavy."
               : size ? tips[size] : "Běžný rozměr vedle recepce. Nevíte, jestli se vejde? Pošlete fotku místa a doporučíme šířku."}</p>
          </figcaption>
        </figure>
        <div className={s.finish} data-pilot-enter>
          {options("sides", "strany", "Odkud lidé přicházejí?", { jedna: "Z jedné strany", obe: "Z obou stran" })}
          <p className={s.note} aria-live="polite">{!rollupSidesAllowed(variant, width, "obe")
            ? "V této šířce nabízíme jednu stranu. Pro oboustrannou sestavu zvolte 85 nebo 100 cm."
            : sides === "obe" ? "Dva pásy v jedné kazetě. Otočte si stojan v náhledu a všimněte si, jak se změní směr šipky."
            : "Ke stěně stačí jeden potištěný pás. Do uličky se hodí dva."}</p>
          {options("artwork", "grafika", "Grafika", { vlastni: "Mám podklady", navrh: "Chci návrh" })}
          <div className={s.pair}>
            <label htmlFor="pocet">Počet stojanů
              <input id="pocet" type="text" inputMode="numeric" placeholder="např. 2" value={quantity}
                onChange={e => edit({ quantity: e.target.value.replace(/\s/g, "") })}
                aria-invalid={invalidCount} aria-describedby="vysledek" />
            </label>
            <label htmlFor="predani">Místo předání
              <select id="predani" value={delivery ?? ""} onChange={e => edit({ delivery: e.target.value as RollupOrder["delivery"] || null })}>
                <option value="">Upřesním později</option>
                <option value="opava">Opava</option>
                <option value="ostrava">Ostrava</option>
                <option value="kraj">Jinde v kraji</option>
                <option value="jinde">Mimo kraj</option>
              </select>
            </label>
          </div>
          <div className={s.pair}>
            <label htmlFor="akce">Datum akce
              <input key={dateKey} id="akce" type="date" min={today} value={date} aria-invalid={invalidDate} aria-describedby="datum-info"
                {...dateProps}
                onChange={e => edit({ date: e.target.value })} />
            </label>
            <p className={s.note} id="datum-info" aria-live="polite">{invalidDate
              ? "Zadejte dnešní nebo pozdější datum, případně pole vymažte."
              : "Dřívější termín předání můžete upřesnit v poptávce."}</p>
          </div>
          <output id="vysledek" className={s.result} htmlFor="pocet">
            {invalidCount ? "Počet stojanů zadejte celým číslem od 1 do 999 999 nebo nechte pole prázdné." : panels ?
              <>Stojany {count} ks <span>Potištěné pásy {panels} ks</span></> :
              "Stačí vyplnit, co víte. Cenu a termín potvrdíme v nabídce."}
          </output>
          <div className={s.actions} data-inline-inquiry="">
            {link ? <InquiryButton label="Poptat roll-up" href={link} />
              : <CorrectInquiry sectionId="vyber" describedBy={invalidCount ? "vysledek" : "datum-info"} />}
            <button type="button" data-reset="" onClick={clear}>Smazat výběr</button>
          </div>
        </div>
      </div>
    </section>
  );
}
