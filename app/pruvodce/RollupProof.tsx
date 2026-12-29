"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { rollupExample, rollupProof } from "@/lib/rollup-proof";
import shared from "./Studies.module.css";
import bleed from "./BleedStudy.module.css";
import s from "./RollupProof.module.css";

const { width, height, strip, maxExtra, maxOffset } = rollupExample;
type Proof = NonNullable<ReturnType<typeof rollupProof>>;

function Rollup({ proof, assembled }: { proof: Proof; assembled: boolean }) {
  const id = useId();
  const shown = assembled ? height : proof.length;

  // Souřadnice v mm. Detail je druhý pohled na tutéž kresbu, dvakrát zvětšený.
  return (
    <div className={s.stage}>
      <svg viewBox="0 0 3550 2500" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={id + "mist"} x2="0" y2="1">
            <stop stopColor="#04181c" stopOpacity="0" /><stop offset="1" stopColor="#04181c" />
          </linearGradient>
          <linearGradient id={id + "metal"} x2="0" y2="1">
            <stop stopColor="#65676a" /><stop offset=".12" stopColor="#fff" />
            <stop offset=".3" stopColor="#c5c6cb" /><stop offset=".55" stopColor="#ececed" />
            <stop offset=".87" stopColor="#a29f9c" /><stop offset="1" stopColor="#635d57" />
          </linearGradient>
          <pattern id={id + "hatch"} patternUnits="userSpaceOnUse" width="27" height="27">
            <path d="M-1 1L1 -1M0 27L27 0M26 28L28 26" stroke="#fff9dc" strokeWidth="5" opacity=".35" />
          </pattern>
          <clipPath id={id + "edge"}><rect width={width} height={shown} /></clipPath>
          <clipPath id={id + "detail"}><rect x="1440" y="610" width="1970" height="1800" /></clipPath>
          <g id={id + "model"}>
            <g clipPath={`url(#${id}edge)`}>
              <rect width={width} height={proof.length} fill="#04181c" />
              <image href="/images/rollupy/hory.webp" width={width} height="1850" preserveAspectRatio="xMidYMid slice" />
              <rect y="1410" width={width} height="440" fill={`url(#${id}mist)`} />
              <g fill="#fffbed">
                <text x="54" y="219" fontSize="206" letterSpacing="-11">Filmy</text>
                <text x="54" y="422" fontSize="206" letterSpacing="-11">z hor.</text>
                <text x="425" y="1336" textAnchor="middle" fontSize="72" letterSpacing="39">HORA</text>
              </g>
              <path d="M626 207L703 69L777 207H730L703 153L674 207Z" fill="#ff864a" />
              <g transform={`translate(57 ${proof.top})`}>
                <rect width="736" height={strip} fill="#ff8b45" />
                <g fill="#04181c">
                  <circle cy="50" r="13" /><circle cx="736" cy="50" r="13" />
                  <text x="56" y="77" fontSize="75" letterSpacing="-2">VSTUPENKY</text>
                </g>
                <path d="M566 50H684M653 19L684 50L653 81" fill="none" stroke="#04181c" strokeWidth="10" />
              </g>
              {!assembled && <>
                <rect y={height} width={width} height={proof.length - height} fill={`url(#${id}hatch)`} />
                <path d="M0 2000H850" stroke="white" strokeWidth="6" strokeDasharray="22 11" />
              </>}
            </g>
            {assembled && <g fill={`url(#${id}metal)`}>
              <rect x="-9" y="-25" width="868" height="25" rx="4" />
              <g transform="translate(0 2000)">
                <path d="M124 90H182L167 179H99ZM668 90H726L751 179H683Z" stroke="#777" strokeWidth="2" />
                <path d="M99 181H167M683 181H751" stroke="#313231" strokeWidth="9" />
                <rect x="-21" width="892" height="118" rx="18" />
                <path d="M-7 6Q-25 43 -10 110M857 6Q875 43 860 110" stroke="#737373" strokeWidth="5" fill="none" />
              </g>
            </g>}
          </g>
        </defs>
        <path d="M1110 1510L1570 610M1110 2110L1570 1810" stroke="#6b6259" strokeWidth="4" strokeDasharray="18 15" />
        <use href={"#" + id + "model"} x="260" y="110" className={s.shadow} />
        <g clipPath={`url(#${id}detail)`}>
          <use href={"#" + id + "model"} transform="translate(1570 610) scale(2) translate(0 -1400)" className={s.shadow} />
        </g>
      </svg>
      <div className={s.dimension}>
        {assembled ? "Viditelná plocha" : "Pás s přídavkem"}
        <strong>85 × {(shown / 10).toLocaleString("cs-CZ")} cm</strong>
      </div>
    </div>
  );
}

function feedback({ hidden, gap }: Proof) {
  if (hidden === strip) return "Celý proužek se schová v kazetě.";
  if (hidden) return `V kazetě se schová ${hidden} mm z proužku.`;
  if (!gap) return "Proužek končí přesně u hrany kazety.";
  return `Celý proužek je vidět. Nad kazetou zbývá ${gap} mm.`;
}

export function RollupProof() {
  const id = useId();
  const [assembled, setAssembled] = useState(false);
  const [extra, setExtra] = useState("150");
  const [offset, setOffset] = useState(100);
  const proof = rollupProof(extra, offset);

  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <fieldset className={shared.choice}>
        <legend>Náhled roll-upu</legend>
        <label><input type="radio" name={id} checked={!assembled} onChange={() => setAssembled(false)} />
          <span>Tiskový soubor</span></label>
        <label><input type="radio" name={id} checked={assembled} onChange={() => setAssembled(true)} />
          <span>Ve stojanu</span></label>
      </fieldset>
      {proof ? <Rollup proof={proof} assembled={assembled} />
        : <div className={s.empty}>Doplňte přídavek pro náhled.</div>}
      <div className={s.controls}>
        <label className={s.extra}>Spodní přídavek v mm
          <input value={extra} inputMode="numeric" autoComplete="off" aria-invalid={!proof || undefined}
            aria-describedby={proof ? undefined : id + "-result"} onFocus={e => e.currentTarget.select()}
            onChange={e => setExtra(e.currentTarget.value)} />
        </label>
        <label className={`${bleed.control} ${s.slider}`}>Proužek od spodku souboru
          <input type="range" min="0" max={maxOffset} value={offset} step="1" aria-valuetext={offset + " mm"}
            onChange={e => setOffset(e.currentTarget.valueAsNumber)} />
          <span aria-hidden="true">{offset} mm</span>
        </label>
      </div>
      <figcaption>
        <div id={id + "-result"} role="status" aria-atomic="true">
          {proof ? <>
            <strong>{feedback(proof)}</strong>
            {assembled ? "Vpravo vidíte detail spodního okraje ve stojanu."
              : proof.length === height ? "Při nulovém přídavku končí soubor u hrany kazety."
              : "Šrafovaná část pod přerušovanou čarou se navine do kazety."}
            <span className={s.hint}> Posuňte spodní okraj proužku „Vstupenky“ a porovnejte oba náhledy.</span>
          </> : `Zadejte přídavek od 0 do ${maxExtra} mm v celých milimetrech.`}
        </div>
        <div className={s.note}>Počítáme jen se spodním přídavkem, bez spadávky a rezervy pro horní lištu.
          Rozměry pro tisk převezměte ze šablony konkrétního stojanu.</div>
        <Link className="arrow-link" href="/tisk/roll-upy?varianta=nova&sirka=85#vyber" prefetch={false}>
          <LinkLabel>Vybrat nový roll-up široký 85 cm</LinkLabel>
        </Link>
        <Link className="arrow-link" href="/tisk/roll-upy#kazeta">
          <LinkLabel>Ověřit výměnu grafiky ve vlastní kazetě</LinkLabel>
        </Link>
      </figcaption>
    </figure>
  );
}
