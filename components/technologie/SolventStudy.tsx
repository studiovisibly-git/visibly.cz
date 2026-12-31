"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import { PrintPanels, PrintProof } from "@/components/SizeStudy";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { agfa, epsonPrint } from "@/lib/roll-layout";
import {
  defaultSolvent, readSolventConfig, solventDeliveries, solventErrors, solventFinishes,
  solventMaterials, solventOrder, type SolventConfig,
} from "@/lib/solvent-order";
import study from "@/components/SizeStudy.module.css";
import controls from "@/components/LargeFormat.module.css";
import planner from "./BoardPlanner.module.css";
import s from "./SolventStudy.module.css";

type Order = NonNullable<ReturnType<typeof solventOrder>>;
type Finish = "mat" | "lesk";
const fields = [["width", "Šířka v cm"], ["height", "Výška v cm"], ["quantity", "Počet kusů"]] as const;
const samples = [[240, 120], [400, 200], [620, 430]] as const;
const print = "/images/fotoobrazy/pobrezi.webp";
const number = (n: number) => n.toLocaleString("cs-CZ", { maximumFractionDigits: 1 });

function Lamination({ apply }: { apply: (finish: Finish) => void }) {
  const [light, setLight] = useState(37);
  const [touched, touch] = useState(false);
  return (
    <section className="tech-frame tech-section" id="laminace" aria-labelledby="surface-title" data-pilot-sequence="reading">
      <header className="tech-heading">
        <h2 id="surface-title" data-pilot-enter="heading">Mat, nebo lesk?</h2>
        <p data-pilot-enter>Jedna fotka, dvě laminace. Posuňte světlo přes slunečník a sledujte, jak se na každé fólii mění odlesk.</p>
      </header>
      <div data-pilot-controls="" data-inquiry-clearance="">
        <div className={s.table} data-pilot-enter data-touched={touched} style={{
          "--offset": (light - 50) * 1.36 + "%", "--tilt": (light - 50) * .105 + "deg",
        } as CSSProperties}>
          {(["mat", "lesk"] as const).map(finish => (
            <figure className={s.sample} key={finish} data-finish={finish}>
              <div className={s.print}>
                <img src={print} width="1536" height="1024" loading="lazy" decoding="async" alt="" />
                <span className={s.reflection} aria-hidden="true" />
              </div>
              <figcaption>{solventFinishes[finish]}</figcaption>
            </figure>
          ))}
        </div>
        <div className={s.light}>
          <label htmlFor="smer-svetla">Poloha světla</label>
          <input id="smer-svetla" type="range" min="0" max="100" step="1" value={light}
            aria-valuetext={light === 50 ? "Uprostřed" : number(Math.abs(light - 50) * 2) + (light < 50 ? " % vlevo" : " % vpravo")}
            onChange={event => { touch(true); setLight(event.currentTarget.valueAsNumber); }} />
          <small>Simulace odlesků</small>
        </div>
        <div className={s.notes}>
          {(["mat", "lesk"] as const).map(finish => (
            <div key={finish} data-pilot-enter>
              <h3>{finish === "mat" ? "Matná laminace" : "Lesklá laminace"}</h3>
              <p>{finish === "mat" ? "Rozptýlí odrazy oken a svítidel. Ceník na dveřích tak snáz přečtete i ze strany." :
                "Zvýrazní syté barvy loga i kontrast fotky. V přímém světle ale víc odráží okolí."}</p>
              <a className="arrow-link tech-link" href="#kalkulace" onClick={() => apply(finish)}>
                <LinkLabel arrow="↓">{finish === "mat" ? "Vybrat matnou" : "Vybrat lesklou"}</LinkLabel>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Options<T extends string>({ name, label, options, value, change }: {
  name: string; label: string; options: Record<T, string>; value: T; change: (choice: T) => void;
}) {
  return (
    <fieldset className={controls.options + " " + s.options}>
      <legend>{label}</legend>
      {(Object.keys(options) as T[]).map(key => (
        <label key={key}>
          <input type="radio" name={name} value={key} checked={value === key} onChange={() => change(key)} />
          {options[key]}
        </label>
      ))}
    </fieldset>
  );
}

function fit({ w, h, panels, vertical, atLimit }: Order, material: SolventConfig["material"]) {
  const short = Math.min(w, h);
  const across = vertical ? w : h;
  const note = atLimit ? " Na ořez nebo přesah už nezbývá rezerva." : "";
  if (panels === 1) {
    return (w > h ? "Motiv otočíme. " : "") + "Napříč rolí zabere " + number(short) + " cm, po délce " +
      number(Math.max(w, h)) + " cm." + (note || " Šířku materiálu a rezervu na ořez ověříme před tiskem.");
  }
  const direction = vertical ? "svisle" : "vodorovně";
  const seam = material === "tapeta" ? "U tapety pořadí a šířku pásů přizpůsobíme stěně." :
    "Přesné umístění spojů zvolíme podle motivu.";
  return "Rozměr " + number(across) + " cm rozdělíme na " + panels + (panels < 5 ? " díly" : " dílů") +
    (panels === 2 ? ". Spoj povede " : ". Spoje povedou ") + direction + "." + note + " " + seam;
}

export function SolventStudy({ printTitle }: { printTitle?: string }) {
  const [selection, select] = useState<SolventConfig | null>(null);
  const config = selection ?? defaultSolvent;
  const order = solventOrder(config, printTitle ? "tisk" : "technologie");
  const errors = solventErrors(config);
  const invalid = fields.find(([key]) => errors[key])?.[0];
  const inquiry = selection && (order?.href ?? "#kalkulace");
  const wide = config.material === "plna" && order && order.panels > 1 && Math.min(order.w, order.h) * 10 < agfa.widthMm;

  useEffect(() => {
    const incoming = readSolventConfig(new URLSearchParams(location.search));
    if (incoming) select(incoming);
  }, []);
  useEffect(() => {
    if (inquiry) return registerProductInquiry(inquiry);
  }, [inquiry]);

  function change(patch: Partial<SolventConfig>) {
    select(prev => ({ ...(prev ?? defaultSolvent), ...patch }));
  }

  return (
    <>
      {!printTitle && <Lamination apply={finish => change({ material: "folie", finish })} />}
      <section id="kalkulace" className="tech-frame tech-section" data-pilot-sequence="reading" aria-labelledby="role-title">
        <header className="tech-heading">
          {printTitle ? <>
            <h1 className="h2" id="role-title" data-pilot-enter="heading">{printTitle}</h1>
            <p data-pilot-enter>Zadejte rozměry jednoho kusu a počet kusů. U fólie si můžete vybrat laminaci i montáž.</p>
          </> : <>
            <h2 id="role-title" data-pilot-enter="heading">Vejde se motiv na roli bez spoje?</h2>
            <p data-pilot-enter>Počítáme s rolí širokou 162,6 cm. Po odečtení 3 mm z každé strany zbývá na tisk {epsonPrint.widthMm / 10} cm. Vybraný materiál může být užší.</p>
          </>}
        </header>
        <noscript><p>Pro výpočet zapněte JavaScript nebo nám <a href="/kontakt?sluzba=solventni-tisk#poptavka">pošlete rozměry a počet kusů</a>. Dělení ověříme v dílně.</p></noscript>
        <div className={[study.layout, controls.calculator, planner.layout, s.layout].join(" ")} data-pilot-controls="" data-inquiry-clearance="">
          <div className={planner.measure} data-pilot-enter>
            <div className={[study.pair, controls.dimensions, s.dimensions].join(" ")}>
              {fields.map(([name, label]) => (
                <label key={name}>{label}
                  <input inputMode={name === "quantity" ? "numeric" : "decimal"} value={config[name]} autoComplete="off"
                    aria-invalid={Boolean(errors[name])} aria-describedby={invalid === name ? "role-chyba" : undefined}
                    onFocus={event => event.currentTarget.select()} onChange={event => change({ [name]: event.target.value })} />
                </label>
              ))}
            </div>
            {invalid && <p className={controls.error} id="role-chyba" role="alert">{errors[invalid]}</p>}
          </div>
          <div className={study.diagram + " " + planner.preview} data-pilot-enter>
            <figure>
              {order ? <PrintProof w={order.w} h={order.h}>
                <PrintPanels panels={order.panels} vertical={order.vertical}>
                  <img className={s.motif} src={print} alt="" loading="lazy" decoding="async" />
                </PrintPanels>
              </PrintProof> : <div className={planner.empty}>Po doplnění rozměrů a počtu se zobrazí náhled.</div>}
              <figcaption className={s.caption}>
                {order && <><span>{order.size}</span><span>{order.panels === 1 ? "Jeden kus" : order.panels > 8 ? "Zjednodušeno na 8 dílů" :
                  order.panels === 2 ? "Jeden spoj" : (order.panels - 1) + (order.panels < 6 ? " spoje" : " spojů")}</span></>}
              </figcaption>
            </figure>
            <div className={controls.samples} role="group" aria-label="Příklady rozměrů v centimetrech">
              {samples.map(([w, h]) => <button key={w} type="button" aria-label={w + " × " + h + " cm"} aria-pressed={order?.w === w && order.h === h}
                onClick={() => change({ width: String(w), height: String(h) })}>{w} × {h}<span className={s.unit}> cm</span></button>)}
            </div>
          </div>
          <div className={study.fields + " " + planner.choices} data-pilot-enter>
            <Options name="material" label="Na co budeme tisknout?" options={solventMaterials} value={config.material}
              change={material => change({ material, finish: material === "folie" ? config.finish : "poradit" })} />
            {config.material === "folie" &&
              <Options name="laminace" label="Laminace fólie" options={solventFinishes} value={config.finish}
                change={finish => change({ finish })} />}
            <Options name="predani" label="Předání" options={solventDeliveries} value={config.delivery}
              change={delivery => change({ delivery })} />
          </div>
          <div className={study.result + " " + planner.summary} data-pilot-enter>
            <div aria-live="polite" aria-atomic="true">
              {order && <>
                <h3>{number(order.count)} ks · {order.total} m² {order.count > 1 ? "celkem" : "tisku"}</h3>
                <p><strong>{order.panels === 1 ? (order.atLimit ? "Na hranici šířky. " : "V náhledu bez spoje. ") :
                  "Na Epsonu po dílech. "}</strong>{fit(order, config.material)}</p>
                {wide && <p>Plachtu bychom mohli vyrobit vcelku na širší roli. Při nacenění prověříme i <RegionalLink href="/technologie/rolovy-uv-tisk">rolový UV tisk</RegionalLink>.</p>}
              </>}
            </div>
            {order ? <RegionalLink href={order.href} prefetch={false} className="btn btn--solid tech-cta">
              <LinkLabel>Poptat tisk z role</LinkLabel>
            </RegionalLink> : <CorrectInquiry sectionId="kalkulace" describedBy="role-chyba" />}
          </div>
        </div>
      </section>
    </>
  );
}
