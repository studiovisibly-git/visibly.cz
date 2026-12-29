"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import shared from "./Studies.module.css";
import s from "./StickerCut.module.css";

// U všech variant je stejný tisk. Změní se jen dráha nože a podle ní i výřez vpravo.
const start = "M330 -18 C113 -18 2 152 2 306 C2 402 64 500 126 554 Q144 571 118 574 L74 583 Q-1 593 8 674";
const end = "L995 553 Q987 501 956 489 Q940 481 957 467 Q983 445 954 414 Q918 384 945 352 " +
  "C1070 319 1054 193 969 205 Q998 52 856 118 Q733 180 665 144 C553 83 441 -18 330 -18Z";
const edge = start + " L46 986 Q55 1069 138 1059 L961 958 Q1044 948 1034 866 " + end;
const margin = `M330 -70 C83 -70 -50 122 -50 306 C-50 386 -3 486 62 533
  Q-57 548 -44 680 L-6 992 Q10 1127 144 1111 L967 1010 Q1102 994 1086 860
  L1047 547 Q1040 498 1015 475 Q1036 437 993 392
  C1113 346 1114 182 1023 159 Q1016 -8 835 71 Q732 121 691 99 C567 31 463 -70 330 -70Z`;
const cuts = {
  tesne: {
    label: "Těsný řez", path: edge,
    title: "Barva až k okraji",
    text: "Žluté pozadí pokračuje kousek za dráhu nože. Po vyříznutí tak kolem papouška nezůstane bílý proužek.",
  },
  lem: {
    label: "Bílý lem", path: margin,
    title: "Bílá fólie tvoří rámeček",
    text: "Mezi žlutým motivem a řezem zůstává nepotištěný proužek. U čiré fólie by tudy prosvítal podklad.",
  },
  chyba: {
    label: "Chybná kontura", path: start + " L25 815 Q35 898 118 888 L941 787 Q1023 777 1013 695 " + end,
    title: "Řez zasahuje do nápisu",
    text: "Část slova „nahlas“ po vyříznutí chybí. Posuňte spodní hranu kontury pod celý nápis.",
  },
} as const;

type Cut = keyof typeof cuts;

function Sample({ cut, print, show }: { cut: Cut; print?: boolean; show?: boolean }) {
  const id = useId();
  const url = (key: string) => `url(#${id}-${key})`;
  const path = cuts[cut].path;
  return (
    <svg className={print ? s.file : s.sticker} viewBox="-178 -145 1396 1350" role="img" focusable="false"
      aria-label={print ? `Papoušek s nápisem Tiskneme nahlas. ${show ? "Růžová křivka vyznačuje dráhu nože." : "Vrstva řezu je skrytá."}`
        : `Výřez samolepky na bílé fólii. ${cuts[cut].title}.`}>
      <defs>
        <clipPath id={id + "-art"}><path d={edge} /></clipPath>
        <clipPath id={id + "-cut"}><path d={path} /></clipPath>
        <marker id={id + "-node"} markerWidth="28" markerHeight="28" refX="14" refY="14" markerUnits="userSpaceOnUse">
          <rect x="3" y="3" width="22" height="22" stroke="#cf005b" strokeWidth="6" fill="white" />
        </marker>
        <filter id={id + "-shadow"} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <linearGradient id={id + "-sheen"} x1="0" x2="1" y1=".1" y2=".47">
          <stop stopColor="#54340e" stopOpacity=".09" />
          <stop offset=".18" stopColor="white" stopOpacity=".08" />
          <stop offset=".25" stopColor="white" stopOpacity=".21" />
          <stop offset=".27" stopColor="white" stopOpacity=".04" />
          <stop offset=".62" stopColor="white" stopOpacity="0" />
          <stop offset=".89" stopColor="#3c3540" stopOpacity=".07" />
          <stop offset=".94" stopColor="white" stopOpacity=".18" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={print ? undefined : "rotate(4 520 520)"}>
        {!print && <>
          <path d={path} transform="translate(18 37)" fill="#362716" opacity=".37" filter={url("shadow")} />
          <path d={path} transform="translate(0 6)" fill="#b9afa5" className={s.shadow} />
        </>}
        <g clipPath={print ? undefined : url("cut")}>
          {cut === "lem" && (!print || show) && <path d={path} fill="#fff" />}
          <path d={edge} fill="#fedb01" stroke="#fedb01" strokeLinejoin="round" strokeWidth={cut === "lem" ? 0 : 43} />
          <g clipPath={url("art")}>
            <image href="/images/billboardy/ptak.webp" width="1040" height="1040" />
            <g transform="translate(75 632) rotate(-7)" fill="#111">
              <rect x="-200" y="-8" width="1380" height="590" fill="#fedb01" />
              <text y="154" fontSize="190" letterSpacing="-11" fontWeight="900" textLength="841" lengthAdjust="spacingAndGlyphs">Tiskneme</text>
              <text y="366" fontSize="236" letterSpacing="-13" fontWeight="900" textLength="670" lengthAdjust="spacingAndGlyphs">nahlas.</text>
              <image href="/visibly-logo.svg" x="694" y="210" width="151" height="151" />
            </g>
          </g>
          {!print && <path d={path} fill={url("sheen")} stroke="white" strokeOpacity=".7" strokeWidth="7" />}
        </g>
        {print && show &&
          <g fill="none" stroke="#cf005b" className={s.layer}>
            <path d={path} strokeWidth="7" markerMid={url("node")} markerStart={url("node")} />
            <path d={cut === "lem" ? "M83 -70H463" : "M113 -18H441"} strokeWidth="4" />
            <path d={cut === "lem" ? "M83 -70h0 M463 -70h0" : "M113 -18h0 M441 -18h0"}
              strokeWidth="24" strokeLinecap="round" />
          </g>}
      </g>
    </svg>
  );
}

export function StickerCut() {
  const id = useId();
  const [cut, setCut] = useState<Cut>("lem");
  const [show, setShow] = useState(true);

  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <fieldset className={shared.choice}>
        <legend>Vedení řezu</legend>
        {(Object.keys(cuts) as Cut[]).map(key =>
          <label key={key}>
            <input type="radio" name={id} value={key} checked={cut === key} onChange={() => setCut(key)} />
            <span>{cuts[key].label}</span>
          </label>
        )}
      </fieldset>
      <div className={s.pair}>
        <div><Sample cut={cut} print show={show} />Tiskový soubor</div>
        <div><Sample cut={cut} />Po vyříznutí</div>
      </div>
      <label className={s.toggle}>
        <input type="checkbox" checked={show} onChange={event => setShow(event.currentTarget.checked)} />
        Zobrazit řezací konturu
      </label>
      <figcaption>
        <div role="status" aria-atomic="true">
          <strong>{cuts[cut].title}</strong>
          {cuts[cut].text}
        </div>
        {cut === "chyba" ? (
          <button type="button" className="arrow-link" onClick={() => { setCut("lem"); setShow(true); }}>
            <LinkLabel>Opravit konturu a nechat bílý lem</LinkLabel>
          </button>
        ) : (
          <Link className="arrow-link" prefetch={false} href={`/tisk/samolepky-a-folie?vyrez=${cut}#serie`}>
            <LinkLabel>{cut === "lem" ? "Zadat samolepku s bílým lemem" : "Zadat samolepku s těsným řezem"}</LinkLabel>
          </Link>
        )}
        <div className={s.example}>
          <a className="arrow-link" href="/pruvodce/samolepka-vrstvy.svg" download>
            <LinkLabel arrow="↓">Stáhnout vzor vrstev s květinou (SVG)</LinkLabel>
          </a>
          <div>V Inkscapu skryjte vrstvu „Řezací kontura“. Ve vrstvě „Motiv“ zůstane celá květina.
            Název křivky a výrobní nastavení si před tiskem ověřte u tiskárny.</div>
        </div>
      </figcaption>
    </figure>
  );
}
