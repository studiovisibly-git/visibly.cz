"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { SectionHead } from "@/components/Sections";
import { LinkLabel } from "@/components/LinkLabel";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { exteriorBand, exteriorInquiryUrl, exteriorSign, type ExteriorOrder, type ExteriorPlace } from "@/lib/exterior-order";
import hub from "@/components/ServiceHub.module.css";
import s from "./Picker.module.css";

const places = { fasada: "Fasáda", vchod: "Vchod", vjezd: "Vjezd", plot: "Plot" };
const stops = [[4, "Zblízka"], [15, "Přes ulici"], [35, "Z dálky"]] as const;
const initial: ExteriorOrder = { place: null, distance: null };

const advice = {
  fasada: [
    ["Vedle dveří je prostor i pro název dílny a patro. Dejte ceduli na stranu s klikou, kde se lidé zastaví.", "Porovnat cedule", "/reklama/reklamni-cedule"],
    ["Přes ulici hledejte souvislou plochu nad výlohou. Dejte tam název se znakem a otevírací dobu přesuňte na dveře.", "Jak se vyrábí 3D nápis", "/reklama/3d-loga"],
    ["Využijte celou šířku průčelí pro krátký název. Vyfoťte ho i s okolními stromy, které mohou zakrýt část písmen.", "Vybrat 3D logo", "/reklama/3d-loga"],
  ],
  vchod: [
    ["Na sklo u kliky dejte otevírací dobu. Podle toho, co je vidět skrz dveře, vybereme světlou nebo tmavou fólii.", "Nápisy z řezané fólie", "/polepy/rezana-grafika"],
    ["Přicházejí lidé podél výloh? Kolmo na dům umístěte oboustranný znak. Nad správnými dveřmi ho poznají z obou směrů.", "Výstrče a světelné boxy", "/reklama/svetelna-reklama"],
    ["Mezi více vchody označte ten správný vysoko nad dveřmi. Pokud se vchod z dálky ztrácí za auty, doplňte směrovku dřív po cestě.", "Cedule nad vstup", "/reklama/reklamni-cedule"],
  ],
  vjezd: [
    ["Přímo na sloupku stačí výrazná šipka do brány. Zkontrolujte, že ji otevřená vrata nezakryjí.", "Směrovky do areálu", "/reklama/orientacni-systemy"],
    ["Spojte šipku s jedním slovem, třeba „Vjezd“ nebo „Výdej“. Natočte ceduli k přijíždějícím ještě před odbočkou.", "Výroba směrových cedulí", "/reklama/reklamni-cedule"],
    ["Vysoký samostatný poutač se znakem pomůže najít příjezd mezi zaparkovanými vozy. Šipku zopakujte u brány.", "Navigace k provozovně", "/reklama/orientacni-systemy"],
  ],
  plot: [
    ["Chodec si na plotě u chodníku přečte i den konání kurzu. Na pevné desce můžete měnit jen plakát s aktuálním termínem.", "Tisk plakátů", "/tisk/plakaty"],
    ["Na banner přes ulici dejte jen název akce a znak. Před výrobou si ověříme rozteč sloupků a určíme, kde plachtu vypnout.", "Vybrat reklamní banner", "/tisk/bannery-a-plachty"],
    ["Z dálky veďte pohled jedním velkým slovem a šipkou k místu akce. Rozměr plachty přizpůsobíme konstrukci plotu a větru.", "Plachty na plot", "/tisk/bannery-a-plachty"],
  ],
} as const;

// Vzdálenost v metrech je orientační. Pro jednotlivé plány ulice používáme
// perspektivní projekci s rezervou v nejbližším záběru, aby byl vidět i kontext.
function camera(place: ExteriorPlace, distance: number) {
  const close = Math.max(0, Math.min(1, (12 - distance) / 5));
  const x = { fasada: -300 + 84 * close, vchod: -104, vjezd: 515 - 76 * close, plot: 791 }[place];
  const y = { fasada: 240 - 75 * close, vchod: 208 - 45 * close, vjezd: 166, plot: 127 }[place];
  const projection = (depth: number, floor: number) => {
    const scale = 14 / (distance + 6 + depth);
    return `scale(${scale}) translate(${-x}px, ${y + floor}px)`;
  };
  return {
    "--town": projection(9, -80), "--street": projection(0, 0), "--walk": projection(-1, 38),
  } as CSSProperties;
}

export function Picker({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState(initial);
  const [preview, setPreview] = useState<number | null>(null);
  const playing = preview !== null;
  // Přechody mezi třemi záběry řídí CSS. Přehrání nikdy nezapisuje do poptávky.
  useEffect(() => {
    if (!playing) return;
    const timers = [15, 4, null].map((step, i) =>
      window.setTimeout(() => setPreview(step), (i + 1) * 2600));
    return () => timers.forEach(id => window.clearTimeout(id));
  }, [playing]);

  function select(order: ExteriorOrder) {
    setPreview(null);
    setSelection(order);
  }

  const place = selection.place ?? "fasada";
  const distance = preview ?? selection.distance ?? 15;
  const band = exteriorBand(distance);
  const sign = exteriorSign(place, distance);
  const [description, action, link] = advice[place][band];
  const chosen = selection.place !== null || selection.distance !== null;
  const href = exteriorInquiryUrl(selection);
  useEffect(() => {
    if (chosen) return registerProductInquiry(href);
  }, [chosen, href]);

  return (
    <section className={`container ${hub.handover}`} id="vyber" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Odkud zákazník uvidí reklamu?"
        text="Vyberte místo a vzdálenost. Ukážeme vám vhodný typ značení. Skutečnou čitelnost ověříme podle fotky z místa." />
      <div className={s.planner} data-pilot-sequence="reading">
        <fieldset className={s.tabs} data-pilot-enter>
          <legend>Kam reklama přijde?</legend>
          {(Object.keys(places) as ExteriorPlace[]).map(id => (
            <button type="button" key={id} aria-pressed={place === id}
              onClick={() => select({ ...selection, place: id })}>{places[id]}</button>
          ))}
        </fieldset>
        <div className={s.model} data-pilot-enter>
          <div className={s.view} data-playing={playing} data-sign={place + band} style={camera(place, distance)}
            role="img" aria-label={`Modelový pohled na prodejnu keramiky ze vzdálenosti ${distance} m. ${sign}.`}>
            {children}
          </div>
          <div className={s.replay}>
            <p>Modelová ukázka</p>
            <button type="button" onClick={() => setPreview(playing ? null : 35)}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="currentColor">
                {playing ? <path d="M4 4H14V14H4Z" /> : <path d="M4 2L16 9L4 16Z" />}
              </svg>
              {playing ? "Ukončit ukázku" : "Přehrát příchod"}
            </button>
          </div>
        </div>
        <div className={s.range} data-pilot-enter>
          <label htmlFor="odstup">Vzdálenost <span>{distance} m</span></label>
          <input type="range" min="2" max="50" value={distance} id="odstup" aria-valuetext={`${distance} m`}
            style={{ backgroundSize: `${(distance - 2) / 48 * 100}% 2px, 100% 2px` }}
            onPointerDown={() => { if (playing) select({ ...selection, distance }); }}
            onChange={event => select({ ...selection, distance: event.currentTarget.valueAsNumber })} />
          <div className={s.stops}>
            {stops.map(([value, name]) => <button key={value} type="button" aria-pressed={distance === value}
              onClick={() => select({ ...selection, distance: value })}>{name}<span>{value} m</span></button>)}
          </div>
        </div>
        <div className={s.result} data-pilot-enter>
          <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
            <h3>{sign}</h3>
            <p>{description}</p>
          </div>
          <Link className="arrow-link" href={link}><LinkLabel>{action}</LinkLabel></Link>
        </div>
        <div className={s.transfer} data-pilot-enter data-inline-inquiry="">
          <div>
            <p>Do poptávky</p>
            <strong>{[selection.place && places[selection.place], selection.distance && `${selection.distance} m`,
              selection.place && selection.distance && sign].filter(Boolean).join(" · ") || "Jen to, co sami vyberete"}</strong>
          </div>
          <div className={s.options}>
            {(!selection.place || !selection.distance || playing) && <button type="button"
              onClick={() => select({ place, distance })}>Přidat tuto variantu</button>}
            {chosen && <button type="button" onClick={() => select(initial)}>Zrušit výběr</button>}
          </div>
          <Link className="btn btn--solid btn--lg" href={href} prefetch={false}>Poptat venkovní reklamu</Link>
        </div>
      </div>
    </section>
  );
}
