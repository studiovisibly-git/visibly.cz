"use client";

import { useState } from "react";
import s from "./PrintProof.module.css";

const inks = ["#00b7ef", "#ff1388", "#ffed00", "#171717"];

export function PrintProof() {
  const [aligned, setAligned] = useState(false);

  return (
    <button type="button" className={s.proof} aria-pressed={aligned} aria-label="Srovnat tiskové barvy do soutisku"
      onClick={() => setAligned(!aligned)} data-inquiry-clearance="">
      <span className={s.page} aria-hidden="true">
        <svg viewBox="0 0 480 530" className={s.marks}>
          <g stroke="#272421" strokeWidth="1.1" fill="none">
            <path d="M8 36H28 M36 8V28 M444 8V28 M452 36H472 M8 494H28 M36 502V522 M444 502V522 M452 494H472" />
            {[19, 461].map(x => (
              <g transform={`translate(${x} 265)`} key={x}>
                <circle r="6" /><path d="M-10 0H10 M0 -10V10" />
              </g>
            ))}
          </g>
          <g transform="translate(80 470)">
            {inks.map((ink, i) => <g key={ink} transform={`translate(${i * 80} 0)`} fill={ink}>
              {[1, .75, .5, .25].map((tone, j) =>
                <rect key={tone} width="20" height="14" x={j * 20} opacity={tone} />)}
            </g>)}
          </g>
        </svg>
        <span className={s.print}>
          {inks.slice(0, 3).map(ink =>
            <span className={s.ink} key={ink} style={{ backgroundColor: ink }} />)}
          <img width="220" height="220" src="/visibly-logo.svg" alt="" draggable={false} />
        </span>
      </span>
    </button>
  );
}
