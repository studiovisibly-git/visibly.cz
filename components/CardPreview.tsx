"use client";

import { memo, useEffect, useRef, useState } from "react";
import type { CardFinish, CardSides } from "@/lib/stationery-order";
import styles from "./CardPreview.module.css";

const landscape = [
  "M-50 355C500 352 615 145 970 260",
  "M-50 289C333 204 575 459 976 389",
  "M-50 516C365 469 464 214 969 358",
];

const Brand = memo(function Brand() {
  return (
    <defs>
      <g id="luno-name" strokeWidth="7" fill="none">
        <path d="M92 106v47h34m39-47v28a20 20 0 0 0 40 0v-28m46 50v-47l42 44v-47"/>
        <ellipse cx="361" cy="130" rx="26" ry="24"/>
      </g>
      <linearGradient id="luno-pulp" x2="90%" y2="100%">
        <stop stopColor="#154b47"/><stop offset="1" stopColor="#042824"/>
      </linearGradient>
      <linearGradient id="luno-apricot" x2="20%" y2="100%">
        <stop stopColor="#ff8853"/><stop offset="1" stopColor="#dc502f"/>
      </linearGradient>
      <pattern id="luno-grain" width="145" height="145" patternUnits="userSpaceOnUse">
        <filter id="luno-noise">
          <feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="145" height="145" filter="url(#luno-noise)" />
      </pattern>
    </defs>
  );
});

const Hills = memo(function Hills() {
  return landscape.map(d => (
    <g key={d}>
      <path d={d + "V900H-50Z"} fill="#09332f"/>
      {Array.from({ length: 19 }, (_, i) =>
        <path d={d} key={i} transform={`translate(0 ${i * 13.2})`} stroke="#b2cba8" fill="none" strokeWidth={i === 0 ? 3.6 : 2.1} />)}
    </g>
  ));
});

function Artwork({ finish, light, back, blank, ratio }: {
  finish: CardFinish;
  light: number;
  back: boolean;
  blank: boolean;
  ratio: number;
}) {
  const spot = finish === "lak";
  const gloss = finish === "lesk" && !blank;
  const x = light * 11 - 100;
  const height = Math.min(1800, Math.max(430, 900 / ratio));
  const portrait = height > 800;
  const horizon = height * .63;
  const sunX = portrait ? 525 : 694;
  const sunY = horizon - (portrait ? 125 : 70);
  return (
    <svg viewBox={`0 0 900 ${height}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {!back && <>
        <Brand />
        <defs>
          <circle id="luno-sun" cx={sunX} cy={sunY} r={portrait ? 270 : 152} />
          <linearGradient id="luno-reflection" gradientUnits="userSpaceOnUse" x1={x - 295} y1={sunY + 109} x2={x + 295} y2={sunY - 109}
            className={styles.glint}>
            <stop stopOpacity="0" />
            <stop offset=".23" stopOpacity=".09" />
            <stop offset=".32" stopOpacity=".26" />
            <stop offset=".39" stopOpacity=".33" />
            <stop offset=".392" stopOpacity=".04" />
            <stop offset=".41" stopOpacity=".04" />
            <stop offset=".414" stopOpacity=".46" />
            <stop offset=".51" stopOpacity=".95" />
            <stop offset=".6" stopOpacity=".5" />
            <stop offset=".603" stopOpacity=".13" />
            <stop offset=".76" stopOpacity=".04" />
            <stop offset="1" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="luno-diffuse" gradientUnits="userSpaceOnUse" cx={x} cy={height * .38} r={Math.max(height, 650)}>
            <stop stopColor="#fff6dd" stopOpacity="1" />
            <stop offset="1" stopColor="#fff6dd" stopOpacity="0" />
          </radialGradient>
        </defs>
      </>}
      <rect width="900" height={height} fill={back ? "#fff2dd" : "url(#luno-pulp)"}/>
      {back ? !blank && (
        <g fill="#09332f" transform={`translate(0 ${(height - 500) / 2})`}>
          <use href="#luno-name" stroke="#09332f" />
          <text x="88" y="302" fontWeight="700" fontSize="47">Eva Malá</text>
          <text x="88" y="352" fontWeight="500" fontSize="31">Rezervace · Hotel Luno</text>
          <text x="88" y="412" fontWeight="500" fontSize="31">eva@luno.example</text>
          <circle cx="756" cy="354" r="70" fill="#ed6339"/>
          {Array.from({ length: 7 }, (_, index) =>
            <path key={index} d={`M670 ${363 + index * 10}h172`} stroke="#fff2dd" strokeWidth="5" />)}
        </g>
      ) : <>
        <use href="#luno-name" stroke="#fde5c2" />
        <use href="#luno-sun" fill="url(#luno-apricot)" />
        {spot && <>
          <use href="#luno-name" stroke="url(#luno-reflection)" />
          <use href="#luno-sun" fill="url(#luno-reflection)" stroke="#ffcca0" strokeWidth="1.5" />
        </>}
        <g transform={`translate(0 ${horizon}) scale(1 ${height / 500}) translate(0 -315)`}><Hills /></g>
      </>}
      <rect width="900" height={height} fill="url(#luno-grain)" className={styles.grain} />
      <rect width="900" height={height} fill="url(#luno-diffuse)" className={styles.diffuse} />
      {gloss && <rect width="900" height={height} fill="url(#luno-reflection)" opacity=".74" />}
    </svg>
  );
}

export function CardPreview({ w, h, finish, sides }: { w: number; h: number; finish: CardFinish; sides: CardSides }) {
  const [light, setLight] = useState(74);
  const [back, setBack] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const blank = back && sides === "1";
  const ratio = w && h ? w / h : 1.8;
  const width = Math.min(75, 43 * ratio);

  // Jediný přejezd při vstupu do ukázky nebo změně povrchu. Ruční pohyb má přednost.
  useEffect(() => {
    const element = stage.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start: number;
    function sweep(now: number) {
      start ??= now;
      const t = Math.min(1, (now - start) / 1350);
      setLight(9 + 65 * (1 - Math.cos(t * Math.PI)) / 2);
      if (t < 1) timer.current = requestAnimationFrame(sweep);
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      observer.disconnect();
      timer.current = requestAnimationFrame(sweep);
    }, { threshold: .35 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(timer.current);
    };
  }, [finish]);

  function point(value: number) {
    cancelAnimationFrame(timer.current);
    setLight(Math.max(0, Math.min(100, value)));
  }

  return (
    <figure className={styles.preview} data-pilot-enter aria-label="Ukázka povrchu vizitky LUNO">
      <div className={styles.stage} ref={stage} data-finish={finish}
        onPointerMove={event => {
          const rect = event.currentTarget.getBoundingClientRect();
          point((event.clientX - rect.left) / rect.width * 100);
        }}>
        {w && h ? (
          <div className={styles.card} data-back={back} style={{
            width: width + "%", height: width / ratio * 1.6 + "%",
            transform: `perspective(1150px) rotateZ(-6deg) rotateY(${(light - 50) * .22}deg) rotateX(8deg)`,
          }}>
            <div className={styles.print}>
              <Artwork ratio={ratio} light={light} back={false} blank={false} finish={finish} />
            </div>
            <div className={styles.print}>
              <Artwork ratio={ratio} light={light} back blank={sides === "1"} finish={finish} />
            </div>
          </div>
        ) : <p>Doplňte oba rozměry vizitky.</p>}
      </div>
      <figcaption className={styles.caption}>
        <label>Světlo
          <input type="range" min="0" max="100" step="1" value={Math.round(light)}
            aria-label="Poloha světla nad vizitkou" onChange={event => point(event.currentTarget.valueAsNumber)} />
        </label>
        <button type="button" onClick={() => setBack(current => !current)} aria-label="Otočit vizitku" aria-pressed={back}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M9 10 5 6l4-4M5 6h9a7 7 0 1 1-7 9" />
          </svg>
          Otočit
        </button>
      </figcaption>
      <p className={styles.note} aria-live="polite">
        {back ? blank ? "Nepotištěný rub" : "Rub vizitky" : "Líc vizitky"}{w && h ? ` · ${w} × ${h} mm` : ""}
        {back && !blank && finish === "lak" && " · Lak je jen na líci"}
      </p>
    </figure>
  );
}
