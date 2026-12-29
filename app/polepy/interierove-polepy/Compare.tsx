"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Office } from "./Office";
import s from "./Office.module.css";

const resting = 92;

export function Compare() {
  const panel = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const touched = useRef(false);
  const animation = useRef(0);
  const [playing, setPlaying] = useState(false);

  const setPosition = useCallback((value: number) => {
    const input = slider.current;
    if (!input || !panel.current) return;
    panel.current.style.setProperty("--position", `${value}%`);
    input.value = String(Math.round(value));
    input.setAttribute("aria-valuetext", value === 0 ? "Před polepem" : value === 100 ? "Po polepu" : `${input.value} % po polepu`);
  }, []);
  const stop = useCallback(() => {
    touched.current = true;
    cancelAnimationFrame(animation.current);
    setPlaying(false);
  }, []);

  const run = useCallback((from: number, to: number, duration: number) => {
    stop();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPosition(to);
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      if (!panel.current) return;
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      setPosition(from + (to - from) * t * t * (3 - 2 * t));
      if (t < 1) animation.current = requestAnimationFrame(step);
      else setPlaying(false);
    };
    setPlaying(true);
    animation.current = requestAnimationFrame(step);
  }, [setPosition, stop]);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!panel.current) return;
      if (!entry.isIntersecting && touched.current) {
        stop();
        return;
      }
      if (entry.intersectionRatio < .22) return;
      if (!reduced.matches && !touched.current) run(4, resting, 2650);
    }, { threshold: [0, .22] });
    observer.observe(panel.current!);
    reduced.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", stop);
      cancelAnimationFrame(animation.current);
    };
  }, [run, stop]);

  return (
    <figure id="promena" className={s.compare} data-pilot-controls="" data-pilot-sequence="reading" data-inquiry-clearance="">
      <div className={s.stage} ref={panel} data-pilot-enter>
        <Office priority />
        <div className={s.rule} aria-hidden="true" />
        <div className={s.handle} aria-hidden="true">
          <svg width="26" height="24" viewBox="0 0 26 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m9 6-6 6 6 6m8-12 6 6-6 6"/>
          </svg>
        </div>
        <input ref={slider} id="srovnani" type="range" min="0" max="100" defaultValue={resting}
          aria-label="Kancelář před polepem a po něm" aria-describedby="motiv"
          onPointerDown={stop} onFocus={stop} onKeyDown={stop} onChange={event => { stop(); setPosition(event.target.valueAsNumber); }} />
      </div>
      <figcaption data-pilot-enter>
        <div className={s.actions}>
          <button type="button" onClick={() => run(slider.current!.valueAsNumber, 0, 650)}>Před polepem</button>
          <button type="button" className={s.replay} onClick={() => playing ? stop() : run(0, 100, 3000)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {playing ? <path d="M8 5v14M16 5v14" strokeWidth="4" /> : <path d="M3 11a9 9 0 1 1 2.4 7M3 4v7h7" />}
            </svg>
            {playing ? "Zastavit" : "Přehrát proměnu"}
          </button>
          <button type="button" onClick={() => run(slider.current!.valueAsNumber, 100, 650)}>Po polepu</button>
        </div>
        <p id="motiv" className={s.caption}>Posuňte dělicí čáru. Na vizualizaci přibude nápis Ahoj, číslo zasedačky a vzor na skle.</p>
      </figcaption>
    </figure>
  );
}
