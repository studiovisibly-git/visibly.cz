"use client";

import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import bleed from "./BleedStudy.module.css";
import shared from "./Studies.module.css";
import s from "./CanvaProof.module.css";

// Náhled líce i rubu pochází z přiloženého PDF. Jednotka v SVG je jeden milimetr.
function Sheet({ side, shift, extended }: { side: number; shift: number; extended: boolean }) {
  const id = useId();
  return (
    <div className={s.sheet}>
      <svg viewBox="0 0 240 246" aria-hidden="true">
        <defs>
          <clipPath id={id + "-trim"}><rect width="148" height="210" /></clipPath>
          <clipPath id={id + "-detail"}><circle cx="181" cy="135" r="52" /></clipPath>
          <g id={id} clipPath={`url(#${id}-trim)`}>
            <rect width="148" height="210" fill="white" />
            <g transform={`translate(${-shift} 0)`}>
              {extended && <rect width="151" height="210" fill={side === 1 ? "#ffadad" : "#ffefbc"} />}
              <image href={`/pruvodce/letak-a5-${side}.webp`} width="148" height="210" />
            </g>
          </g>
        </defs>
        <rect x="29" y="18" width="148" height="210" className={bleed.shadow} />
        <use href={"#" + id} x="29" y="18" />
        <g clipPath={`url(#${id}-detail)`}>
          <circle cx="181" cy="135" r="52" fill="#91887d" />
          <use href={"#" + id} transform="translate(204 135) scale(12) translate(-148 -142)" />
        </g>
        <circle cx="181" cy="135" r="52" fill="none" stroke="white" strokeWidth="2" />
      </svg>
      {extended ? "Přesah 3 mm" : "Bez přesahu"}
    </div>
  );
}

export function CanvaProof() {
  const [side, setSide] = useState(1);
  const [shift, setShift] = useState(1.5);
  const group = useId();
  const amount = shift.toLocaleString("cs-CZ") + " mm";
  return (
    <figure className={bleed.study} data-pilot-enter data-inquiry-clearance="">
      <fieldset className={shared.choice}>
        <legend>Leták A5 po ořezu</legend>
        {["Líc", "Rub"].map((label, index) => (
          <label key={label}>
            <input type="radio" name={group} checked={side === index + 1} onChange={() => setSide(index + 1)} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className={bleed.pair}>
        <Sheet side={side} shift={shift} extended={false} />
        <Sheet side={side} shift={shift} extended />
      </div>
      <label className={bleed.control}>Posun řezu doprava
        <input type="range" min="0" max="3" step="0.5" value={shift} aria-valuetext={amount}
          onChange={event => setShift(event.currentTarget.valueAsNumber)} />
        <span aria-hidden="true">{amount}</span>
      </label>
      <figcaption className={bleed.note}>
        <span role="status">{shift === 0
          ? "Při přesném řezu vypadají oba letáky stejně. Zkuste řez posunout."
          : `Vlevo zbývá u pravého okraje bílý proužek široký ${amount}. Vpravo barva dosáhne až k hraně.`}</span>
        <div className={s.files}>
          <a className="arrow-link" href="/pruvodce/letak-a5-s-presahem.pdf" download><LinkLabel arrow="↓">Stáhnout vzor s přesahem (PDF)</LinkLabel></a>
          <a className="arrow-link" href="/pruvodce/letak-a5-bez-presahu.pdf" download><LinkLabel arrow="↓">Stáhnout ukázku chyby (PDF)</LinkLabel></a>
        </div>
      </figcaption>
    </figure>
  );
}
