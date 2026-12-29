"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Campaign } from "./Campaign";
import s from "./Outdoor.module.css";

const near = 10;
const far = 60;

export function Roadside() {
  const view = useRef<HTMLDivElement>(null);
  const tick = useRef(0);
  const manual = useRef(false);
  const [meters, setMeters] = useState(near);
  const [long, setLong] = useState(false);
  const [driving, setDriving] = useState(false);
  const [ready, setReady] = useState(false);
  const stop = useCallback(() => {
    manual.current = true;
    cancelAnimationFrame(tick.current);
    setDriving(false);
  }, []);

  const drive = useCallback((from: number) => {
    stop();
    const start = performance.now();
    const travel = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / (from === far ? 4400 : 3150)));
      // Plynulé dobrzdění na posledních metrech.
      const progress = t < .75 ? t / .875 : 1 - (1 - t) ** 2 / .4375;
      setMeters(from - progress * (from - near));
      if (t < 1) tick.current = requestAnimationFrame(travel);
      else setDriving(false);
    };
    setDriving(true);
    tick.current = requestAnimationFrame(travel);
  }, [stop]);

  useEffect(() => {
    setReady(true);
    const el = view.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .32) return;
      observer.disconnect();
      if (!reduced.matches && !manual.current) drive(20);
    }, { threshold: .32 });
    observer.observe(el);
    reduced.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(tick.current);
      reduced.removeEventListener("change", stop);
    };
  }, [drive, stop]);

  const distance = Math.round(meters);
  const caption = long ? "Tiskneme billboardy, plakáty i citylighty pro vaši další kampaň. Stavte se v Opavě." : "Tiskneme nahlas.";
  const style = {
    // Perspekční měřítko přímo z odstupu. Pro vzdálenou krajinu je změna menší.
    "--scale": near / meters,
    "--approach": 1 + .095 * (far - meters) / (far - near),
  } as CSSProperties;
  return (
    <section id="citelnost" className={s.road} data-pilot-controls="" data-pilot-sequence="reading"
      data-inquiry-clearance="" aria-labelledby="test-cteni">
      <div className={s.window} ref={view} data-pilot-enter>
        <div className={s.landscape} role="img" aria-label={`Vizualizace billboardu u silnice. Červený papoušek na žlutém pozadí a nápis „${caption}“`} style={style}>
          <Image unoptimized priority src="/images/billboardy/pole.webp" alt="" fill className={s.field} />
          <div className={s.sign}>
            <div className={s.shadow} />
            <Image unoptimized priority src="/images/billboardy/silnice.webp" alt="" fill className={s.structure} />
            <div className={s.print}><Campaign oblique long={long} /></div>
          </div>
        </div>
        <button type="button" className={s.play} onClick={driving ? stop : () => drive(meters > near ? meters : far)} disabled={!ready}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {driving ? <path d="M8 5v14M16 5v14" strokeWidth="4" /> : <path d="M3 11a9 9 0 1 1 2.4 7M3 4v7h7" />}
          </svg>
          {driving ? "Zastavit" : "Přiblížit se"}
        </button>
      </div>
      <div className={s.readout}>
        <div data-pilot-enter>
          <h2 className="h3" id="test-cteni">Co přečtete z dálky?</h2>
          <p>Vizualizace billboardu 510 × 240 cm</p>
        </div>
        <div className={s.distance} data-pilot-enter>
          <label htmlFor="odstup">Vzdálenost <strong>{distance} m</strong></label>
          <input className={s.range} id="odstup" type="range" min={near} max={far}
            value={distance} aria-valuetext={`${distance} metrů`} disabled={!ready}
            onChange={event => { stop(); setMeters(Number(event.target.value)); }} />
        </div>
        <div className={s.choices} role="group" aria-label="Množství textu na billboardu" data-pilot-enter>
          {["Krátký slogan", "Delší text"].map((label, i) => (
            <button type="button" key={label} disabled={!ready} aria-pressed={long === Boolean(i)}
              onClick={() => { stop(); setLong(Boolean(i)); }}>{label}</button>
          ))}
        </div>
      </div>
      <p className={s.note} data-pilot-enter>Posuňte se dál a porovnejte obě verze. Čím víc slov na plakát dáte, tím menší písmo se na něj vejde. Náhled je orientační, záleží i na velikosti displeje.</p>
    </section>
  );
}
