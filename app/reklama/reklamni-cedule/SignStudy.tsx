"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import s from "./Sign.module.css";

const presets = [[5, "U vchodu"], [15, "Přes ulici"], [35, "Z parkoviště"]] as const;
const initial = 5;

export function SignStudy({ children, selected, choose }: {
  children: ReactNode;
  selected: number | null;
  choose: (value: number) => void;
}) {
  const view = useRef<HTMLDivElement>(null);
  const position = useRef(initial);
  const frame = useRef(0);
  const touched = useRef(false);
  const [meters, setMeters] = useState(initial);
  const [brief, setBrief] = useState(true);
  const [playing, setPlaying] = useState(false);

  // Střed cedule je pevným bodem. Bližší stromy opustí záběr dřív než domy.
  const draw = useCallback((distance: number) => {
    position.current = distance;
    const scale = 46 / (distance + 6);
    const y = 344 + (scale - 1) * 16;
    const layer = (id: string, zoom: number) =>
      view.current?.querySelector(id)?.setAttribute("transform", `translate(800 ${y}) scale(${zoom}) translate(-800 -348)`);
    layer("[data-wall]", scale);
    layer("[data-foreground]", 36 / Math.max(distance - 4, 8));
    setMeters(Math.round(distance));
  }, []);

  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current);
    setPlaying(false);
  }, []);

  const move = useCallback((from: number, to: number, duration: number) => {
    stop();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || from === to) {
      draw(to);
      return;
    }
    const start = performance.now();
    draw(from);
    setPlaying(duration > 1000);
    function step(time: number) {
      const t = Math.min(1, Math.max(0, (time - start) / duration));
      const k = t * t * (3 - 2 * t);
      // Lineární změna optického měřítka před vyhlazením brání cuknutí u dveří.
      draw(1 / ((1 - k) / (from + 6) + k / (to + 6)) - 6);
      if (t < 1) frame.current = requestAnimationFrame(step);
      else setPlaying(false);
    }
    frame.current = requestAnimationFrame(step);
  }, [draw, stop]);

  useEffect(() => {
    const node = view.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (selected !== null && !touched.current) {
      touched.current = true;
      stop();
      draw(selected);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .55) return;
      observer.disconnect();
      if (!reduced.matches && !touched.current) move(35, initial, 3600);
    }, { threshold: .55 });
    if (!touched.current && !reduced.matches) {
      draw(35);
      observer.observe(node);
    }
    const settle = () => { stop(); draw(selected ?? initial); };
    if (touched.current && selected === null) settle();
    reduced.addEventListener("change", settle);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", settle);
    };
  }, [move, selected, draw, stop]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function select(distance: number, animate: boolean) {
    touched.current = true;
    choose(distance);
    move(position.current, distance, animate ? 650 : 0);
  }

  return (
    <section id="citelnost" className={`container ${hub.handover}`} data-pilot-sequence="reading" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Co přečtete přes ulici?" circleMotion />
      <div className={s.study}>
        <figure className={s.example} data-pilot-enter>
          <div className={s.scene} data-short={brief} ref={view} role="img"
            aria-label={`Model květinářství ze vzdálenosti ${meters} metrů. ${brief ? "Velký nápis Květiny a symbol květu." : "Menší nápis Květiny, svatební vazby, rozvoz a otevírací doba."}`}>
            {children}
          </div>
          <figcaption>
            <span>Modelová ukázka</span>
            <button type="button" data-replay="" onClick={() => {
              touched.current = true;
              const target = selected ?? initial;
              if (playing) { stop(); draw(Math.round(position.current)); }
              else move(target > 20 ? 5 : 35, target, 3600);
            }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                {playing ? <path d="M7 3v14M13 3v14"/> : <path d="M3 3v5h5M3 8a7.3 7.3 0 1 1 .5 5" />}
              </svg>
              {playing ? "Zastavit" : selected && selected > 20 ? "Přehrát oddálení" : "Přehrát přiblížení"}
            </button>
          </figcaption>
        </figure>

        <div className={s.tools} data-pilot-enter>
          <div className={s.readout}>
            <label htmlFor="vzdalenost">Vzdálenost od cedule</label>
            <span aria-hidden="true">{meters} m</span>
          </div>
          <input type="range" min={3} max={40} id="vzdalenost" value={meters} aria-valuetext={`${meters} m`}
            style={{ backgroundSize: `${100 * (meters - 3) / 37}% 2px, 100% 2px` }}
            onPointerDown={() => { touched.current = true; stop(); }}
            onChange={event => select(Number(event.target.value), false)} />
          <div className={s.stops} role="group" aria-label="Místo pozorování">
            {presets.map(([n, name]) =>
              <button type="button" key={n} data-distance={n} aria-pressed={meters === n} onClick={() => select(n, true)}>
                <span>{name}</span>{n} m
              </button>)}
          </div>
          <div className={s.layouts} role="group" aria-label="Text na stejné ceduli">
            {([["kratka", "Jen název"], ["dlouha", "I s nabídkou"]] as const).map(([id, label]) =>
              <button type="button" key={id} data-layout={id} aria-pressed={brief === (id === "kratka")}
                onClick={() => { touched.current = true; stop(); draw(selected ?? Math.round(position.current)); setBrief(id === "kratka"); }}>
                {label}
              </button>)}
          </div>
          <p aria-live="polite">{brief
            ? "Když dáme otevírací dobu na dveře, můžeme písmena skoro dvakrát zvětšit. Přepněte na verzi s nabídkou a porovnejte obě ze stejného místa."
            : "U výlohy snadno přečtete, kdy mají otevřeno. Z parkoviště už drobné řádky splývají. Zkuste na ceduli nechat jen název."}</p>
          <a className="arrow-link" href="#zadani"><LinkLabel arrow="↓">{selected === null ? "Nacenit vlastní ceduli" : `Chci ceduli čitelnou z ${selected} m`}</LinkLabel></a>
        </div>
      </div>
      <p className={s.caveat} data-pilot-enter>Velikost na displeji je orientační. U vás ověříme i úhel pohledu, světlo a to, jestli ceduli z ulice něco nezakrývá.</p>
    </section>
  );
}
