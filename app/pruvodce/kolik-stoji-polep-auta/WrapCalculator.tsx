"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import { useEffect, useState } from "react";
import { FinalCta, InquiryButton } from "@/components/FinalCta";
import { ScrollCta } from "@/components/ScrollCta";
import { registerProductInquiry, useProductInquiry } from "@/lib/product-inquiry";
import { poptavkaUrl } from "@/lib/poptavka";
import { wrapOptions } from "@/lib/vehicle-wrap";
import { wrapBudgetUrl, wrapTotal, vehiclePrices, type WrapBudget } from "@/lib/wrap-budget";
import { WrapPreview } from "./WrapPreview";
import s from "./WrapBudget.module.css";

const demo: WrapBudget = { van: false, scope: "celopolep", count: 1, design: false, removal: false };
const quote = "Poptat polep";

function VehicleIcon({ van }: { van: boolean }) {
  return (
    <svg viewBox="0 0 36 22" width="32" height="20" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <path d={van
        ? "M5 16H2V10l4-5h6V2h21v14h-3M11 16h13M12 5v8M3 10h9"
        : "M5 16H2v-5l7-2 5-5h12l6 6 1 6h-3M11 16h13M9 9h20M19 4v5"} />
      <circle cx="8" cy="16" r="3" /><circle cx="27" cy="16" r="3" />
    </svg>
  );
}

export function WrapCalculator() {
  const [budget, setBudget] = useState(demo);
  const [changed, setChanged] = useState(false);
  const [replay, setReplay] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const { van, count, scope } = budget;
  const options = wrapOptions(van);
  const choice = options.find(option => option.id === scope)!;
  const total = wrapTotal(budget);
  const href = wrapBudgetUrl(budget);
  const selection = changed && total ? href : null;

  useEffect(() => {
    if (selection) return registerProductInquiry(selection);
  }, [selection]);

  function update(patch: Partial<WrapBudget>) {
    setBudget(current => ({ ...current, ...patch }));
    setChanged(true);
    if ("scope" in patch) setShowIntro(false);
    if ("van" in patch) setShowIntro(true);
  }

  return (
    <section className={`container product-opening ${s.calculator}`} id="kalkulacka" aria-labelledby="nazev" data-pilot-controls="" data-pilot-opening="" data-pilot-sequence="reading">
      <div className={s.lead}>
        <h1 className="display-xl" id="nazev" data-pilot-drift="hero">
          <span data-pilot-line>Kolik stojí</span>{" "}<span data-pilot-line>polep auta?</span>
        </h1>
        <p className="hero__sub" data-pilot-enter>
          Logo a kontakt na dveře {vehiclePrices.logo} bez DPH. V ceně je i nalepení v Opavě.
        </p>
      </div>

      <div className={s.studio} data-pilot-enter>
        <fieldset className={s.types}>
          <legend className="sr-only">Typ vozu</legend>
          {[false, true].map(isVan => (
            <label key={String(isVan)}>
              <input className="sr-only" type="radio" name="vozidlo" value={isVan ? "dodavka" : "auto"}
                checked={van === isVan} onChange={() => update({ van: isVan })} />
              <VehicleIcon van={isVan} />{isVan ? "Dodávka" : "Osobní auto"}
            </label>
          ))}
        </fieldset>
        <WrapPreview key={String(van) + replay} van={van} scope={scope} intro={showIntro} />
        <fieldset className={s.scopes}>
          <legend className="sr-only">Rozsah polepu</legend>
          {options.map(option => (
            <label key={option.id}>
              <input className="sr-only" type="radio" name="rozsah" value={option.id}
                checked={option.id === scope} onChange={() => update({ scope: option.id })} />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={s.counts} data-pilot-enter data-inquiry-clearance="">
        <div className={s.quantity}>
          <label htmlFor="pocet-vozu">Počet stejných vozů</label>
          <div className={s.stepper}>
            <button type="button" aria-label="Ubrat vůz" data-step="-1" disabled={count <= 1}
              onClick={() => update({ count: Math.min(99, Math.ceil(count) - 1) })}>−</button>
            <input id="pocet-vozu" type="number" min="1" max="99" inputMode="numeric" required
              value={count || ""} aria-invalid={!total} aria-describedby={total ? undefined : "chyba-poctu"}
              onChange={event => update({ count: Number(event.currentTarget.value) })} />
            <button type="button" aria-label="Přidat vůz" data-step="1" disabled={count >= 99}
              onClick={() => update({ count: Math.max(1, Math.floor(count) + 1) })}>+</button>
          </div>
        </div>
        {!total && <p role="alert" id="chyba-poctu">Zadejte celý počet vozů od 1 do 99.</p>}
      </div>

      <div className={s.estimate} data-pilot-enter aria-live="polite" aria-atomic="true">
        <p>{choice.label} · {total && <>{count} {count === 1 ? "vůz" : count <= 4 ? "vozy" : "vozů"} · </>}bez DPH</p>
        <output id="cena-polepu" htmlFor="pocet-vozu" data-wide={total.length > 16}>
          <span key={total}>{total || "—"}</span>
        </output>
        <p>{count > 1 && total ? `Za vůz ${choice.price}` : "Orientační cena"} · <span>v dílně {choice.time}{count > 1 && total ? " na vůz" : ""}</span></p>
      </div>

      <fieldset className={s.extras} data-pilot-enter>
        <legend>Přidat k poptávce mimo výpočet</legend>
        <label><input id="grafika" type="checkbox" checked={budget.design}
          onChange={event => update({ design: event.target.checked })} />Grafický návrh</label>
        <label><input id="odstraneni" type="checkbox" checked={budget.removal}
          onChange={event => update({ removal: event.target.checked })} />Odstranění starého polepu</label>
      </fieldset>
      <div className={s.actions} data-pilot-enter data-inquiry-intro="" data-inline-inquiry="">
        {total ? <InquiryButton href={href} label={quote} /> : <CorrectInquiry sectionId="kalkulacka" describedBy="chyba-poctu" />}
        <ScrollCta href="#cenik">Celý ceník</ScrollCta>
      </div>
      <div className={s.tools} data-pilot-enter>
        <span>Vizualizace · {van ? "Ford Transit" : "Škoda Octavia Combi"}</span>
        <button type="button" className={s.play} onClick={() => { setShowIntro(true); setReplay(replay + 1); }}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 9a7 7 0 1 1 1 5M3 3v6h6" />
          </svg>Přehrát znovu
        </button>
        <button type="button" data-reset="" disabled={!changed}
          onClick={() => { setChanged(false); setBudget(demo); setShowIntro(false); }}>Obnovit výchozí výběr</button>
      </div>
    </section>
  );
}

export function WrapClosing() {
  const selection = useProductInquiry();
  const href = selection?.includes("&kalkulacka=polep&") ? selection : poptavkaUrl("polepy-aut");
  return <FinalCta circleMotion title="Co dáme na váš vůz?"
    text="Pošlete fotky obou boků a zádi, model a rok výroby. U dodávky pomůže i délka karoserie a výška střechy. Odkaz na fotky vložte do poptávky nebo snímky přiložte k odpovědi na potvrzovací e-mail."
    cta={{ href, label: quote }} secondary={{ href: "#kalkulacka", label: "Zpět ke kalkulačce" }} />;
}
