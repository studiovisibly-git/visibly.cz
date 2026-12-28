"use client";

import { LinkLabel } from "@/components/LinkLabel";
import { useId, useState } from "react";
import s from "./BleedStudy.module.css";

function Flower({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cy="-137" rx="43" ry="97" fill={color} transform={`rotate(${i * 30 + 8})`} />
      ))}
      <circle r="65" fill="#ffda3a" />
      <circle r="29" fill="#271c3c" />
    </g>
  );
}

// 10 jednotek = 1 mm. Po ořezu zůstává u obou vizitek stejných 90 × 50 mm.
function Sample({ bleed, shift }: { bleed: boolean; shift: number }) {
  const id = useId();
  return (
    <div className={s.sample}>
      <svg viewBox="0 0 1200 710" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={`${id}-lens`}><circle cx="970" cy="355" r="200" /></clipPath>
          <clipPath id={`${id}-cut`}><rect width="900" height="500" /></clipPath>
          <g id={id} clipPath={`url(#${id}-cut)`}>
            <rect width="900" height="500" fill="white" />
            <g className={s.ink} style={{ transform: `translateX(${-shift * 10}px)` }}
              clipPath={bleed ? undefined : `url(#${id}-cut)`}>
              <rect x="-30" y="-30" width="960" height="560" fill="#271c3c" />
              <Flower x={798} y={107} size={1.27} color="#ff5436" />
              <Flower x={578} y={444} size={.81} color="#ffa9c8" />
              <text x="54" y="286" fontSize="226" letterSpacing="-8" fill="#fff2ca">kvítí</text>
              <text x="67" y="359" fontSize="33" letterSpacing="5" fill="#fff2ca">ATELIÉR</text>
            </g>
          </g>
        </defs>
        <rect x="70" y="105" width="900" height="500" className={s.shadow} />
        <use href={`#${id}`} x="70" y="105" />
        <g className={s.lens}>
          <circle cx="970" cy="355" r="200" className={s.shadow} />
          <g clipPath={`url(#${id}-lens)`}>
            <circle cx="970" cy="355" r="200" fill="#8a8782" />
            <use href={`#${id}`} transform="translate(970 355) scale(6) translate(-900 -250)" />
          </g>
          <circle cx="970" cy="355" r="200" fill="none" stroke="#fff" strokeWidth="9" />
        </g>
      </svg>
      {bleed ? "Spadávka 3 mm" : "Bez spadávky"}
    </div>
  );
}

export function BleedStudy() {
  const [shift, setShift] = useState(1.5);
  const mm = String(shift).replace(".", ",") + " mm";
  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <div className={s.pair}>
        <Sample bleed={false} shift={shift} />
        <Sample bleed shift={shift} />
      </div>
      <label className={s.control}>
        Posun řezu doprava
        <input type="range" min="0" max="2" step="0.5" value={shift}
          aria-valuetext={mm} onChange={event => setShift(event.currentTarget.valueAsNumber)} />
        <span aria-hidden="true">{mm}</span>
      </label>
      <figcaption className={s.note}>
        Při posunu řezu se na vizitce bez spadávky objeví bílý proužek. S přesahem sahá barva až k okraji.
        <a className="arrow-link" href="/pruvodce/vizitka-spadavka.pdf" download>
          <LinkLabel arrow="↓">Stáhnout vzor vizitky se spadávkou (PDF, 96 × 56 mm)</LinkLabel>
        </a>
      </figcaption>
    </figure>
  );
}
