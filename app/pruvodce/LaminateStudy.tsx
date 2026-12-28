"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import s from "./LaminateStudy.module.css";

function Label() {
  return (
    <svg viewBox="0 0 360 438" fill="#fff3cd" textAnchor="middle" aria-hidden="true">
      <rect width="360" height="438" fill="#132764" />
      <text x="177" y="106" fontWeight="700" fontSize="107" letterSpacing="-6">SIRUP</text>
      <g transform="rotate(-16 170 260)">
        <path d="M167 167Q175 148 169 111" stroke="#cbc940" fill="none" strokeWidth="8" />
        <path d="M172 146Q246 98 317 164Q233 204 172 146" fill="#b9dd61" />
        <path d="M169 146Q110 77 30 134Q110 175 169 146" fill="#5caf76" />
        <path d="M171 153C249 140 304 196 288 267C258 394 45 383 42 247C41 182 107 135 171 153" fill="#ff6321" />
        <path d="M135 164Q168 159 203 174Q168 169 135 164" fill="#d63423" />
        <path d="M66 239Q75 196 118 183" fill="none" stroke="#ffb238" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g transform="translate(255 289) rotate(12)">
        <circle r="88" fill="#ff8d14" />
        <circle r="80" />
        {Array.from({ length: 10 }, (_, i) =>
          <path key={i} transform={`rotate(${i * 36})`} d="M10 -4L62 -21Q69 -23 71 -16Q75 0 71 16Q69 23 62 21L10 4Q4 0 10 -4" fill={i % 3 ? "#eb3b1a" : "#fc5422"} />)}
      </g>
      <text x="180" y="417" fontSize="43">Pomeranč</text>
    </svg>
  );
}

export function LaminateStudy() {
  const stage = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const touched = useRef(false);

  function light(value: number) {
    slider.current!.valueAsNumber = value;
    stage.current!.style.setProperty("--light", `${(value - 50) * 1.4}%`);
  }

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;
    let frame = 0;
    let start: number;
    function sweep(now: number) {
      if (touched.current || reduced.matches) return;
      start ??= now;
      const t = Math.min(1, (now - start) / 2600);
      // Z polohy uprostřed na oba kraje a zpět k textu.
      light(50 - 42 * Math.sin(2 * Math.PI * t));
      if (t < 1) frame = requestAnimationFrame(sweep);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .4) return;
      observer.disconnect();
      frame = requestAnimationFrame(sweep);
    }, { threshold: .4 });
    observer.observe(stage.current!);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  function point(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.buttons !== 1) return;
    touched.current = true;
    const rect = event.currentTarget.getBoundingClientRect();
    light(Math.max(0, Math.min(100, (event.clientX - rect.left) * 100 / rect.width)));
  }

  return (
    <figure className={s.study} data-inquiry-clearance="" data-pilot-enter>
      <div className={s.stage} ref={stage} role="img"
        aria-label="Stejná etiketa sirupu pod jedním světlem. Vlevo se na matné fólii světlo rozptýlí, vpravo lesklá fólie odráží jasný pruh."
        onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); point(event); }}
        onPointerMove={point}>
        <div className={s.matte}><Label /></div>
        <div className={s.gloss}><Label /></div>
      </div>
      <figcaption>
        <div className={s.finishes}><span>Matná</span><span>Lesklá</span></div>
        <label className={s.control}>Poloha světla
          <input ref={slider} type="range" min="0" max="100" step="1" defaultValue="50"
            onFocus={() => { touched.current = true; }}
            onChange={event => { touched.current = true; light(event.currentTarget.valueAsNumber); }} />
        </label>
        <span className={s.note}>Ilustrační ukázka. Posuňte světlo a sledujte, kdy odlesk zakryje název příchuti.</span>
      </figcaption>
    </figure>
  );
}
