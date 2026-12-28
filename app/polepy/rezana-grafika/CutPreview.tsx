import Image from "next/image";
import { useState } from "react";
import type { CutOrder } from "@/lib/cut-order";
import { logo } from "./artwork";
import s from "./CutPreview.module.css";

const surfaces = { sklo: "na skle", auto: "na dodávce", deska: "na ceduli", interier: "na dveřích" };
const samples = { napis: "nápis Otevřeno", symbol: "piktogram šálku", logo: "logo Ráno" };

function Sample({ motif }: { motif: keyof typeof samples }) {
  if (motif === "napis") return (
    <svg viewBox="0 0 400 110">
      <text x="200" y="82" textAnchor="middle" fontSize="86" fontWeight="700" letterSpacing="-3">Otevřeno</text>
    </svg>
  );
  if (motif === "symbol") return (
    <svg viewBox="0 0 210 196" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
      <path d="M25 67H162V92A68.5 68.5 0 0 1 25 92ZM163 75H177C212 75 199 128 157 128H153M12 180H177" />
      {[59, 93, 127].map(x => <path key={x} d={`M${x} 42c-16-16 13-21 0-35`} />)}
    </svg>
  );
  return <svg viewBox="97 108 386 345"><path fillRule="evenodd" d={logo} /></svg>;
}

export function CutPreview({ order }: { order: CutOrder }) {
  const surface = order.surface ?? "deska";
  const motif = order.motif ?? "logo";
  const color = order.color && order.color !== "vlastni" ? order.color : surface === "auto" ? "cerna" : "bila";
  const [transfer, setTransfer] = useState(false);
  const lowContrast = surface === "auto" ? color === "bila" || color === "zlata"
    : surface === "interier" ? color === "cervena" || color === "zlata" : color === "cerna";
  return (
    <figure className={s.study}>
      <div className={s.scene} data-surface={surface} data-film={color} role="img"
        aria-label={`Ukázka – ${samples[motif]} ${surfaces[surface]}${transfer ? " s přenosovou fólií" : ""}`}>
        {surface === "auto" ? <Image unoptimized width="780" height="410" src="/images/polepy/ford-transit-logo.webp" alt="" />
          : surface === "sklo" ? <Image unoptimized width="1254" height="1254" src="/images/rezana-grafika/vyloha.webp" alt="" />
          : surface === "deska" ? <div className={s.panel}><i /><i /><i /><i /></div>
          : <div className={s.door}><i /></div>}
        <div className={s.sign} data-sample={motif} aria-hidden="true">
          <div className={s.decal} key={motif + surface}><Sample motif={motif} /></div>
          <div className={s.transfer} data-on={transfer} />
        </div>
      </div>
      <figcaption>
        <button type="button" onClick={() => setTransfer(!transfer)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 7l8-5 8 5-8 5ZM2 10l8 5 8-5M2 13l8 5 8-5" />
          </svg>
          {transfer ? "Sejmout přenosovou fólii" : "Ukázat přenosovou fólii"}
        </button>
        <p aria-live="polite">
          {transfer ? "Mřížka pomůže nápis srovnat. Po nalepení ji stáhnete i s přenosovou fólií."
            : order.color === "vlastni" ? "Odstín upřesněte v poptávce. V ukázce zůstává neutrální barva."
            : lowContrast ? "Tady má fólie malý kontrast s podkladem. Zkuste jiný odstín."
            : "Ukázka motivu a barvy. Přesnou velikost a odstín doladíme podle vašich podkladů."}
        </p>
      </figcaption>
    </figure>
  );
}
