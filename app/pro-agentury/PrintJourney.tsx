"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SectionHead } from "@/components/Sections";
import { LinkLabel } from "@/components/LinkLabel";
import hub from "@/components/ServiceHub.module.css";
import s from "./PrintJourney.module.css";

const stepDuration = 5000;
const frames = [
  {
    label: "Data",
    title: "Dvě PDF, šest bannerů",
    text: "Opavská pobočka chce dva oranžové bannery, ostravská čtyři modré. V obou souborech zkontrolujeme měřítko, kvalitu obrázků a odstup grafiky od ok.",
  },
  {
    label: "Tisk",
    title: "Na roli jde 18 m² grafiky",
    text: "Na Epsonu SureColor tiskneme každý banner po délce role. Po ořezu má 3 × 1 m. Když se změní termín jen v Ostravě, před tiskem stačí vyměnit modré PDF.",
  },
  {
    label: "Oka",
    title: "Každý kus má osm metrů okrajů",
    text: "Plachty ořízneme, po celém obvodu zpevníme a osadíme kovovými oky. Jejich rozteč domluvíme podle uchycení na místě.",
  },
  {
    label: "Balíky",
    title: "Každá pobočka dostane svou barvu",
    text: "Dva kusy stočíme pro Opavu a čtyři pro Ostravu. Na obal dáme jen označení zásilky. Dovnitř přiložíme váš dodací list pro danou pobočku.",
  },
];

export function PrintJourney({ children, onExample, hasOrder }: { children: ReactNode; onExample: () => void; hasOrder: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const remaining = useRef(stepDuration);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, pause] = useState(false);
  const [step, setStep] = useState(0);
  const last = step === frames.length - 1;

  useEffect(() => {
    const target = box.current;
    if (!target) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => { pause(false); setPlaying(false); };
    setPlaying(!reduce.matches);
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .5;
      update();
    }, { threshold: .5 });
    observer.observe(target);
    reduce.addEventListener("change", stop);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => { remaining.current = stepDuration; }, [step]);

  useEffect(() => {
    if (!visible || !playing) return;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      if (last) setPlaying(false);
      else setStep(step + 1);
    }, remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [step, last, visible, playing]);

  return (
    <section className={`container ${hub.handover}`} id="cesta" data-pilot-sequence="reading">
      <SectionHead title="Z jednoho zadání na dvě adresy" />
      <div className={s.story} data-inquiry-clearance="">
        <div className={s.stage} data-pilot-enter data-pilot-controls="">
          <div className={s.scene} data-step={step} ref={box} data-paused={paused || !visible}>
            {children}
          </div>
          <div className={s.controls}>
            <div role="group" aria-label="Kroky modelové zakázky" className={s.options}>
              {frames.map(({ label }, i) => <button key={label} type="button" aria-pressed={i === step}
                onClick={() => { pause(false); setPlaying(false); setStep(i); }}>
                <span>0{i + 1}</span> {label}
              </button>)}
            </div>
            <button type="button" className={s.play} aria-label={playing ? "Pozastavit ukázku" : last ? "Přehrát od začátku" : "Spustit ukázku"}
              onClick={() => { if (!playing && last) setStep(0); pause(playing); setPlaying(!playing); }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {playing ? <path d="M6 4H10V20H6ZM14 4H18V20H14Z" /> :
                  last ? <path fill="none" stroke="currentColor" strokeWidth="2" d="M4 3v6h6M4 9a9 9 0 1 1 0 6"/> :
                  <path d="M6 3L21 12L6 21Z" />}
              </svg>
            </button>
          </div>
        </div>
        <div className={s.brief} data-pilot-enter>
          <div className="eyebrow">Modelová zakázka · 3 × 1 m</div>
          <div className={s.frames} aria-live={playing ? "off" : "polite"} aria-atomic="true">
            {frames.map(({ title, text }, i) =>
              <div key={title} aria-hidden={i !== step}><h3>{title}</h3><p>{text}</p></div>
            )}
          </div>
          <h4>Co vám naceníme zvlášť</h4>
          <dl className={s.breakdown}>
            <div><dt>Plný banner s tiskem</dt><dd>18 m²</dd></div>
            <div><dt>Zpevněný lem s oky</dt><dd>48 m</dd></div>
            <div><dt>Balení a doprava</dt><dd>2 adresy</dd></div>
          </dl>
          <button type="button" className="arrow-link" onClick={onExample}>
            <LinkLabel arrow="↓">{hasOrder ? "Přejít k mému zadání" : "Použít vzor v zadání"}</LinkLabel>
          </button>
        </div>
      </div>
    </section>
  );
}
