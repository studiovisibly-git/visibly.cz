"use client";

import { useEffect, useState, type ReactNode } from "react";
import { InquiryButton } from "@/components/FinalCta";
import hub from "@/components/ServiceHub.module.css";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { PrintProof } from "@/components/SizeStudy";
import { BoardFace } from "@/components/technologie/BoardFace";
import { boardOrder, deliveries, suppliers, whiteOptions } from "@/lib/board-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { printSign, readSignOrder, signInquiryUrl, signPlan, type SignOrder } from "@/lib/sign-order";
import { SignStudy } from "./SignStudy";
import s from "./Sign.module.css";

const area = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 6 });
const empty = readSignOrder(new URLSearchParams());
const sampleHref = signInquiryUrl(printSign);
const materials = { dibond: "Dibond", pvc: "PVC", plexi: "Plexi", sklo: "Sklo", drevo: "Dřevo", poradit: "Poradit" };
const graphics = { uv: "UV tisk", folie: "Polep", poradit: "Poradit" };
const handover = { ...deliveries, vyroba: "Jen výroba" };

function Options<T extends string>({ name, label, options, value, choose }: {
  name: string; label: string; options: Record<T, string>; value: T | null; choose: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div data-options={Object.keys(options).length}>
        {(Object.keys(options) as T[]).map(id => (
          <label key={id}>
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => choose(id)} />
            <span>{options[id]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function SignPlanner({ street, children }: { street: ReactNode; children: ReactNode }) {
  const [order, setOrder] = useState(empty);
  useEffect(() => {
    setOrder(readSignOrder(new URLSearchParams(window.location.search)));
  }, []);
  const update = (patch: Partial<SignOrder>) => setOrder(current => ({ ...current, ...patch }));
  const { size, invalidWidth, invalidHeight, invalidThickness, invalidQuantity, href } = signPlan(order);
  const uv = order.graphic === "uv";
  const sample = href === sampleHref;
  const delivery = order.delivery ?? (order.mount === "ano" ? "montaz" : order.mount === "ne" ? "vyroba" : null);
  // Náhled používá stejnou geometrii jako tisk desek. Výchozí volby náhledu do poptávky nepatří.
  const board = size && href && boardOrder({
    width: order.width, height: order.height, quantity: order.quantity || "1", thickness: uv ? order.thickness : "",
    material: order.material ?? "poradit", supplier: order.supplier ?? "visibly", white: order.white ?? "poradit",
    delivery: order.delivery ?? "odber",
  });
  const dimensions = [
    ["width", "sirka", "Šířka v cm", invalidWidth], ["height", "vyska", "Výška v cm", invalidHeight],
    ["thickness", "tloustka", "Tloušťka v mm", invalidThickness], ["quantity", "pocet", "Počet kusů", invalidQuantity],
  ] as const;
  const error = invalidWidth || invalidHeight ? "Zadejte oba rozměry od 0,1 do 9 999,9 cm s nejvýš jedním desetinným místem, nebo obě pole nechte prázdná."
    : invalidThickness ? `Tloušťku zadejte od 0,1 do ${uv ? "45" : "9 999,9"} mm s nejvýš jedním desetinným místem.`
    : invalidQuantity ? "Zadejte celý počet od 1 do 999 999 kusů." : null;

  useEffect(() => {
    if (href && href !== signInquiryUrl(null)) return registerProductInquiry(href);
  }, [href]);

  return (
    <>
      <SignStudy selected={order.distance} choose={distance => update({ distance })}>{street}</SignStudy>
      {children}
      <section id="zadani" className={`container ${hub.handover} ${s.estimate}`} data-pilot-controls="" data-pilot-sequence="reading">
        <div className={s.brief} data-pilot-enter data-inquiry-clearance="">
          <h2 className="h2">Cedule a desky</h2>
          <p>{sample ? "Vzor z přehledu tisku si můžete upravit. Zadejte rozměry jedné cedule a počet kusů."
            : "Vyplňte jen to, co už víte. Zbytek domluvíme podle fotky."}</p>
          <div className={s.dimensions}>
            {dimensions.map(([key, id, label, invalid]) => (
              <label key={key} htmlFor={id}>{label}
                <input id={id} type="text" inputMode={key === "quantity" ? "numeric" : "decimal"} autoComplete="off"
                  aria-invalid={invalid} aria-describedby="plocha-cedule" placeholder={key === "thickness" ? "Nevím" : undefined}
                  value={order[key]} onFocus={event => event.currentTarget.select()}
                  onChange={event => update({ [key]: event.target.value })} />
              </label>
            ))}
          </div>
          <p id="plocha-cedule" className={s.note} aria-live="polite">
            {error ?? (board ? <>
              {order.quantity && <strong>{board.count.toLocaleString("cs-CZ")} ks · {board.total} m² celkem<br /></strong>}
              Plocha jedné desky {area.format(board.w * board.h / 10000)} m²
            </> : "Zadejte rozměry jedné desky bez rámu.")}
          </p>
          <Options name="material" label="Materiál" options={materials} value={order.material ?? "poradit"}
            choose={material => update({ material: material === "poradit" ? null : material })} />
          <Options name="grafika" label="Grafika na desce" options={graphics} value={order.graphic ?? "poradit"}
            choose={graphic => update({ graphic: graphic === "poradit" ? null : graphic })} />
          {uv && <Options name="bila" label="Krycí bílá" options={whiteOptions} value={order.white}
            choose={white => update({ white })} />}
          <Options name="deska" label="Kdo dodá desku?" options={suppliers} value={order.supplier}
            choose={supplier => update({ supplier })} />
          <Options name="predani" label="Předání a montáž" options={handover} value={delivery}
            choose={value => update(value === "vyroba" ? { delivery: null, mount: "ne" } : { delivery: value, mount: null })} />
          <div className={s.chosen}>
            <a href="#citelnost">{order.distance === null ? "Vybrat vzdálenost čtení ↑" : `Čitelnost z ${order.distance} m · Upravit ↑`}</a>
            {order.distance !== null && <button type="button" onClick={() => update({ distance: null })}>Odebrat</button>}
          </div>
          <div className={s.actions} data-inline-inquiry="">
            {href ? <InquiryButton href={href} label={delivery === "montaz" ? "Nacenit ceduli s montáží"
              : delivery === "vyroba" ? "Nacenit výrobu cedule" : "Nacenit ceduli"} />
              : <CorrectInquiry sectionId="zadani" describedBy="plocha-cedule" />}
            <button type="button" data-reset="" onClick={() => setOrder(empty)}>
              Smazat výběr
            </button>
          </div>
        </div>
        <div className={s.bill}>
          {board && uv && <figure className={s.preview} data-white={order.white}>
            <PrintProof w={board.w} h={board.h}><BoardFace material={order.material ?? "poradit"} /></PrintProof>
            <figcaption>
              <strong>{order.material ? materials[order.material] : "Deska"} · {board.size}{board.mm > 0 && ` · ${order.thickness} mm`}</strong>
              <span>{board.fit}</span>
              <span>{order.supplier === "vlastni" ? "Předem nám pošlete fotku vlastní desky." : "Před tiskem ověříme povrch desky."} Tiskneme do tloušťky 45 mm a hmotnosti 10 kg/m².</span>
            </figcaption>
          </figure>}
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
      </section>
    </>
  );
}
