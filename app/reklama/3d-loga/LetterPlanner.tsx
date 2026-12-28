"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { letterInquiryUrl, letterSize, type LetterOrder } from "@/lib/letter-order";
import type { Finish } from "./letter-scene";
import { LetterView } from "./LetterView";
import s from "./Letter.module.css";

const empty: LetterOrder = {
  material: null, surface: null, depth: null, light: null, location: null, width: "", height: "",
};
const materials = { hlinik: "Hliník", pvc: "PVC", plexi: "Plexi" };
const walls = { stena: "Stěna", lamely: "Lamely", fasada: "Fasáda" };
const swatches = {
  hlinik: "Hliník se zlatým povrchem. Při otáčení uvidíte, jak po čele přechází odlesk.",
  pvc: "Tmavě zelené PVC s matným povrchem. Na světlé stěně vynikne i tenký tah.",
  plexi: "Bílé lesklé plexisklo. Na tmavé fasádě se zvýrazní obrys každého písmene.",
};

export function LetterPlanner() {
  const [text, setText] = useState("FORMA");
  const [order, setOrder] = useState(empty);
  const [blurred, setBlurred] = useState(false);
  const brief = useRef<HTMLElement>(null);
  const edit = (values: Partial<LetterOrder>) => setOrder(previous => ({ ...previous, ...values }));
  const { material, surface, depth, light, location, width, height } = order;
  const finish = useMemo<Finish>(() => ({
    material: material ?? "hlinik", surface: surface ?? "stena", depth: depth ?? 40, light: light ?? "ne",
  }), [material, surface, depth, light]);

  const href = letterInquiryUrl(order);
  useEffect(() => {
    if (href !== letterInquiryUrl(null)) return registerProductInquiry(href);
  }, [href]);

  const invalid = blurred && Boolean(width || height) && !letterSize(width, height);
  const picked = [
    material && materials[material],
    surface && ({ stena: "hladká stěna", lamely: "dřevěné lamely", fasada: "fasáda" })[surface],
    depth && `hloubka ${depth} mm`,
    light && (light === "ano" ? "zadní LED podsvícení" : "bez podsvícení"),
  ].filter(Boolean).join(" · ");

  return (
    <>
      <section id="model" className={`container ${hub.handover}`} data-pilot-sequence="reading" data-pilot-controls="" data-inquiry-clearance="">
        <SectionHead title="Jak vystoupí váš nápis ze zdi?" circleMotion />
        <div className={s.planner}>
          <LetterView text={text} finish={finish}
            toggle={() => edit({ light: finish.light === "ano" ? "ne" : "ano" })} />
          <div className={s.controls} data-pilot-enter>
            <label htmlFor="napis">Vlastní nápis <span>Jen pro náhled</span></label>
            <input id="napis" type="text" maxLength={12} value={text} placeholder="FORMA" autoComplete="off"
              spellCheck={false} onChange={event => setText(event.target.value)} />
            <fieldset>
              <legend>Materiál</legend>
              <div>
                {(Object.keys(materials) as Finish["material"][]).map(id =>
                  <label key={id}>
                    <input type="radio" name="material" value={id} checked={finish.material === id}
                      onChange={() => edit({ material: id })} />
                    <span><i data-finish={id} />{materials[id]}</span>
                  </label>)}
              </div>
            </fieldset>
            <p className={s.note} aria-live="polite">{swatches[finish.material]}</p>
            <fieldset>
              <legend>Podklad</legend>
              <div>
                {(Object.keys(walls) as Finish["surface"][]).map(id =>
                  <label key={id}>
                    <input type="radio" name="podklad" value={id} checked={finish.surface === id}
                      onChange={() => edit({ surface: id, location: id === "fasada" ? "exterier" : location })} />
                    <span><i data-finish={id} />{walls[id]}</span>
                  </label>)}
              </div>
            </fieldset>
            <label htmlFor="hloubka">Hloubka písmen <strong>{finish.depth} mm</strong></label>
            <input id="hloubka" type="range" min={10} max={100} step={1} value={finish.depth}
              aria-valuetext={`${finish.depth} mm`}
              style={{ backgroundSize: `${100 * (finish.depth - 10) / 90}% 2px, 100% 2px` }}
              onChange={event => edit({ depth: Number(event.target.value) })} />
            <button type="button" className="arrow-link" data-use="" onClick={() => {
              edit(finish);
              brief.current?.focus({ preventScroll: true });
              brief.current?.scrollIntoView({ block: "start" });
            }}><LinkLabel arrow="↓">Použít toto provedení</LinkLabel></button>
          </div>
        </div>
        <p className={s.explain} data-pilot-enter>Model ukazuje hloubku samotných písmen. U podsvícení necháváme za nápisem ještě mezeru pro světlo. Materiál, konstrukci a rozměry ověříme podle vašeho loga.</p>
      </section>

      <section id="zadani" ref={brief} tabIndex={-1} aria-labelledby="titulek-rozmeru"
        className={`container ${hub.handover} ${s.brief}`} data-inquiry-clearance="" data-pilot-controls="" data-pilot-sequence="reading">
        <div>
          <h2 className="h2" id="titulek-rozmeru" data-pilot-enter="heading">Kolik místa máte na logo?</h2>
          <p data-pilot-enter>Stačí odhad šířky celého nápisu. Výšku odvodíme z poměru stran vašeho loga. Když rozměr neznáte, pomůže i fotka s jednou známou mírou, třeba šířkou dveří.</p>
          <p className={s.choice} aria-live="polite" data-pilot-enter>{picked || "Provedení vám můžeme doporučit podle místa."}</p>
          <a className="arrow-link" href="#model" data-pilot-enter><LinkLabel arrow="↑">{picked ? "Upravit provedení" : "Vyzkoušet 3D model"}</LinkLabel></a>
        </div>
        <div className={s.controls} data-pilot-enter>
          <fieldset>
            <legend>Kam logo přijde?</legend>
            <div>
              {([["interier","Do interiéru"], ["exterier","Ven"]] as const).map(([id,label]) =>
                <label key={id}>
                  <input type="radio" name="umisteni" value={id} checked={location === id}
                    onChange={() => edit({ location: id, surface: id === "interier" && surface === "fasada" ? null : surface })} />
                  <span>{label}</span>
                </label>)}
            </div>
          </fieldset>
          <div className={s.dimensions} onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setBlurred(true);
          }}>
            {(["width","height"] as const).map(key => {
              const id = key === "width" ? "sirka" : "vyska";
              return (
                <label htmlFor={id} key={key}>{key === "width" ? "Šířka" : "Výška"} v cm
                  <input type="text" id={id} inputMode="numeric" autoComplete="off" maxLength={4}
                    value={order[key]} aria-invalid={invalid} aria-describedby="kontrola-rozmeru"
                    onChange={event => edit({ [key]: event.target.value })} />
                </label>
              );
            })}
          </div>
          <p className={s.note} id="kontrola-rozmeru" aria-live="polite">{invalid
            ? "Zadejte šířku samotnou nebo oba rozměry v celých cm od 1 do 9 999. Jinak poptávku připravíme bez rozměrů."
            : "Rozměry jsou nepovinné. Výběr můžete v poptávce ještě upravit."}</p>
          <div className={s.actions} data-inline-inquiry="">
            <InquiryButton href={href} label="Nacenit 3D logo" />
            <button type="button" data-reset="" onClick={() => {
              setOrder(empty);
              setBlurred(false);
              setText("FORMA");
            }}>Smazat výběr</button>
          </div>
        </div>
      </section>
    </>
  );
}
