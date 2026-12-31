"use client";

import { useEffect, useState, type ReactNode } from "react";
import { InquiryButton } from "@/components/FinalCta";
import hub from "@/components/ServiceHub.module.css";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { signGraphic, signInquiryUrl, signPlan, type SignOrder } from "@/lib/sign-order";
import { SignStudy } from "./SignStudy";
import s from "./Sign.module.css";

const empty: SignOrder = { graphic: null, material: null, mount: null, width: "", height: "", distance: null };
const area = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 4 });

export function SignPlanner({ street, children }: { street: ReactNode; children: ReactNode }) {
  const [order, setOrder] = useState(empty);
  useEffect(() => {
    const graphic = signGraphic(new URLSearchParams(window.location.search));
    if (graphic) setOrder(current => ({ ...current, graphic }));
  }, []);
  const update = (patch: Partial<SignOrder>) => setOrder(current => ({ ...current, ...patch }));
  const { size, invalidWidth, invalidHeight, href } = signPlan(order);
  useEffect(() => {
    if (href && href !== signInquiryUrl(null)) return registerProductInquiry(href);
  }, [href]);

  return (
    <>
      <SignStudy selected={order.distance} choose={distance => update({ distance })}>{street}</SignStudy>
      {children}
      <section id="zadani" className={`container ${hub.handover} ${s.estimate}`} data-pilot-controls="" data-pilot-sequence="reading">
        <div className={s.bill}>
          <h2 className="h2" data-pilot-enter="heading">Kolik stojí reklamní cedule?</h2>
          <p data-pilot-enter>U menší cedule vyjde výroba s tiskem orientačně na několik tisíc korun bez DPH. Dopravu a montáž počítáme zvlášť.</p>
          <h3 data-pilot-enter>Příklad pro ceduli 100 × 50 cm</h3>
          <dl data-pilot-enter>
            <div>
              <dt>Výroba</dt>
              <dd>Půl metru čtverečního Dibondu, jednostranný UV tisk, ořez a čtyři otvory pro distanční úchyty.</dd>
            </div>
            <div>
              <dt>Montáž</dt>
              <dd>U dveří do přízemí počítáme s uchycením do zdi. O patro výš může stejná deska vyžadovat plošinu. Proto se ptáme na výšku i přístup z ulice.</dd>
            </div>
          </dl>
        </div>
        <div className={s.brief} data-pilot-enter data-inquiry-clearance="">
          <h3>Vaše cedule</h3>
          <p>Vyplňte jen to, co už víte. Zbytek domluvíme podle fotky.</p>
          <div className={s.dimensions}>
            {(["width", "height"] as const).map(key => {
              const width = key === "width";
              const id = width ? "sirka" : "vyska";
              return (
                <label key={key} htmlFor={id}>{width ? "Šířka" : "Výška"} v cm
                  <input id={id} type="text" inputMode="numeric" autoComplete="off"
                    aria-invalid={width ? invalidWidth : invalidHeight} aria-describedby="plocha-cedule"
                    value={order[key]} onChange={event => update({ [key]: event.target.value })} />
                </label>
              );
            })}
          </div>
          <p id="plocha-cedule" className={s.note} aria-live="polite">
            {size ? `Plocha jedné desky ${area.format(size.w * size.h / 10000)} m²`
              : !href ? "Zadejte oba rozměry v celých centimetrech od 1 do 9 999, nebo obě pole nechte prázdná."
              : "Rozměry jedné desky v celých centimetrech."}
          </p>
          <fieldset>
            <legend>Materiál</legend>
            <div>
              {([["dibond", "Dibond"], ["pvc", "PVC"], ["plexi", "Plexi"], [null, "Poradit"]] as const).map(([id, label]) =>
                <label key={label}>
                  <input type="radio" name="material" value={id ?? ""} checked={order.material === id}
                    onChange={() => update({ material: id })} />
                  <span>{label}</span>
                </label>
              )}
            </div>
          </fieldset>
          <fieldset>
            <legend>Grafika na desce</legend>
            <div>
              {([["uv", "UV tisk"], ["folie", "Polep"], [null, "Poradit"]] as const).map(([id, label]) =>
                <label key={label}>
                  <input type="radio" name="grafika" value={id ?? ""} checked={order.graphic === id}
                    onChange={() => update({ graphic: id })} />
                  <span>{label}</span>
                </label>
              )}
            </div>
          </fieldset>
          <fieldset>
            <legend>Co máme nacenit?</legend>
            <div>
              {([["ano", "Výrobu i montáž"], ["ne", "Jen výrobu"]] as const).map(([id,label]) =>
                <label key={id}>
                  <input type="radio" name="montaz" value={id} checked={order.mount === id}
                    onChange={() => update({ mount: id })} />
                  <span>{label}</span>
                </label>
              )}
            </div>
          </fieldset>
          <div className={s.chosen}>
            {order.distance === null
              ? <a href="#citelnost">Vybrat vzdálenost čtení ↑</a>
              : <>Čitelnost z {order.distance} m <button type="button" onClick={() => update({ distance: null })}>Odebrat</button></>}
          </div>
          <div className={s.actions} data-inline-inquiry="">
            {href ? <InquiryButton href={href} label={order.mount === "ano" ? "Nacenit ceduli s montáží"
              : order.mount === "ne" ? "Nacenit výrobu cedule" : "Nacenit ceduli"} />
              : <CorrectInquiry sectionId="zadani" describedBy="plocha-cedule" />}
            <button type="button" data-reset="" onClick={() => setOrder(empty)}>
              Smazat výběr
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
