"use client";

import { useId, type RefObject } from "react";

const gallery = "/images/rollupy/galerie.webp";

// Souřadnice v záběru 1254 × 1254. Dráha horní lišty měří na levé
// hraně 1011 px, na bližší pravé hraně 1074 px. Pohyb v rovině tisku
// proto v perspektivě posune pravý konec o 63 px víc než levý.
export function positionRail(rail: SVGGElement, extension: number) {
  const d = 1 - extension;
  const slope = 63 / 470;
  rail.setAttribute("transform", `matrix(1 ${slope*d} 0 1 ${-5*d} ${(1011 - 390*slope)*d})`);
}

const sheet = "M386 51 L864 20 Q868 25 865 34 L860 34 L856 1107 L384 1074 L390 63 L386 63 Q384 58 386 51Z";
const base = "M384 1069 L365 1088 L362 1106 L364 1137 L370 1142 L441 1147 L348 1180 L347 1192 L379 1196 L484 1152 L723 1170 L677 1203 L676 1216 L711 1219 L769 1174 L850 1184 L885 1164 L889 1155 L887 1102 L883 1093 L850 1089 Z";

export function GalleryStand({ rail }: { rail: RefObject<SVGGElement | null> }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 1254 1254" aria-hidden="true">
      <defs>
        <clipPath id={id+"slot"}><path d="M0 0H1254V1136L0 1047Z" /></clipPath>
        <clipPath id={id+"sheet"}><path d={sheet} /></clipPath>
        <linearGradient id={id+"pole"}>
          <stop stopColor="#514d4a" /><stop offset=".23" stopColor="#fff" />
          <stop offset=".63" stopColor="#aaa8a4" /><stop offset="1" stopColor="#57544e" />
        </linearGradient>
      </defs>
      <image href="/images/rollupy/navin.webp" width="1254" height="1254" />
      <g clipPath={`url(#${id}slot)`}>
        <g transform="rotate(.28 620 1088)">
          <rect x="610" y="52" width="18" height="1036" rx="3" fill={`url(#${id}pole)`} />
          <path d="M610 388h18m-18 352h18" stroke="#5d5952" strokeWidth="2" />
          <rect x="608" y="43" width="22" height="19" rx="5" fill="#343332" />
        </g>
        <g ref={rail}>
          <image width="1254" height="1254" href={gallery} clipPath={`url(#${id}sheet)`} />
        </g>
      </g>
    </svg>
  );
}

export function ReadingStand({ dense }: { dense: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 1254 1254" aria-hidden="true">
      <defs>
        <clipPath id={id}><path d={sheet} /><path d={base} /></clipPath>
        <radialGradient id={id+"contact"}>
          <stop stopColor="#27190e" stopOpacity=".84" /><stop offset="1" stopColor="#27190e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill={`url(#${id}contact)`}>
        <ellipse cx="626" cy="1154" rx="363" ry="33" transform="rotate(5 626 1154)" />
        <ellipse cx="395" cy="1186" rx="113" ry="16" transform="rotate(-20 395 1186)" />
        <ellipse cx="726" cy="1196" rx="95" ry="24" transform="rotate(-29 726 1196)" />
      </g>
      <image width="1254" height="1254" href={dense ? "/images/rollupy/program.webp" : gallery} clipPath={`url(#${id})`} />
    </svg>
  );
}
