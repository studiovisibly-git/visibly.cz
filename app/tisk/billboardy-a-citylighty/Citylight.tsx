"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Campaign } from "./Campaign";
import s from "./Outdoor.module.css";

export function Citylight() {
  const panel = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [night, setNight] = useState(false);
  const [lit, setLit] = useState(true);
  const [dusk, setDusk] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const el = panel.current!;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .48) return;
      observer.disconnect();
      timer = window.setTimeout(() => {
        if (touched.current || reduced.matches) return;
        setDusk(100);
        setNight(true);
      }, 1100);
    }, { threshold: .48 });
    observer.observe(el);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);
  function time(next: number, animate: boolean) {
    touched.current = true;
    setNight(animate);
    setDusk(next);
  }
  const shade = dusk / 100;
  const light = lit ? .98 + .16 * shade : .91 - .59 * shade;
  return (
    <div data-pilot-controls="" className={s.showcase}>
      <div className={s.city} data-pilot-enter>
        <div ref={panel} className={night ? s.transition : undefined}
          style={{ "--dusk": shade, "--light": light, "--spill": lit ? shade : 0 } as CSSProperties}
          role="img" aria-label="Vizualizace citylightu u tramvajové trati. Nad hlavou papouška je slogan Tiskneme nahlas.">
          <Image unoptimized fill src="/images/billboardy/den.webp" alt="" />
          <Image unoptimized fill src="/images/billboardy/citylight.webp" alt="" className={s.evening} />
          <div className={s.glow} />
          <div className={s.glass}><Campaign vertical /></div>
        </div>
      </div>
      <div className={s.lightControls} data-pilot-enter>
        <div className={s.time}>
          <button type="button" disabled={!ready} onClick={() => time(0, true)}>Den</button>
          <input type="range" min="0" max="100" value={dusk} disabled={!ready} className={s.range} aria-label="Od dne do noci"
            aria-valuetext={dusk === 0 ? "Den" : dusk === 100 ? "Noc" : `Soumrak ${dusk} %`}
            onChange={event => time(Number(event.target.value), false)} />
          <button type="button" disabled={!ready} onClick={() => time(100, true)}>Noc</button>
        </div>
        <button type="button" role="switch" aria-checked={lit} disabled={!ready} className={s.switch}
          onClick={() => { touched.current = true; setNight(false); setLit(!lit); }}>
          <span aria-hidden="true" />Podsvícení
        </button>
      </div>
    </div>
  );
}
