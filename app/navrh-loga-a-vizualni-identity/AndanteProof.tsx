"use client";

import { useEffect, useRef } from "react";
import { Media } from "@/components/Media";
import { mountPhotoSwipe } from "@/components/photoSwipe";
import hub from "@/components/ServiceHub.module.css";
import styles from "./AndanteProof.module.css";

const views = [
  { id: "znak", label: "Znak", alt: "Jednobarevný znak Hotelu Andante se třemi hvězdami. První část podpisu tvoří výřez v ploše písmene A." },
  { id: "dvere", label: "Dveře", alt: "Podpis Andante z fólie s pískovaným efektem na obou křídlech skleněných dveří." },
  { id: "recepce", label: "Recepce", alt: "Světlé logo Hotelu Andante na tmavém čele recepčního pultu." },
  { id: "logo", label: "3D logo", alt: "Jednotlivé tahy zlatého prostorového nápisu Andante na světlé stěně v hotelové hale." },
];

// Dráhy štětce v souřadnicích předlohy. Obrysy včetně výřezů určuje původní SVG.
const strokes = [
  { d: "M-9 206 Q54 141 111 97 Q130 108 91 164", width: 48, start: 220, duration: 720 },
  { d: "M45 164 C80 155 129 128 143 163", width: 56, start: 860, duration: 390 },
  { d: "M174 116 Q163 137 155 150", width: 11, start: 1180, duration: 170 },
  { d: "M189 144 C162 149 165 171 189 148 Q184 160 193 156", width: 13, start: 1330, duration: 230 },
  { d: "M204 144 L197 158 Q215 143 211 153 Q210 161 222 155", width: 11, start: 1530, duration: 180 },
  { d: "M241 129 L225 159", width: 10, start: 1690, duration: 150 },
  { d: "M217 151 C262 151 270 145 251 146 C231 147 246 176 290 146", width: 12, start: 1810, duration: 340 },
];

function delay(ms: number) {
  return `calc(var(--pilot-entry-delay, 0ms) + ${ms}ms)`;
}

function Signature({ alt }: { alt: string }) {
  return (
    <div className={`media media--square ${hub.shot} ${styles.paper}`} role="img" aria-label={alt}>
      <div className={styles.mark}>
        <svg viewBox="0 0 288 288" aria-hidden="true" fill="currentColor">
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            {strokes.map(({ d, width, start, duration }) => (
              <path key={d} d={d} pathLength="1" strokeWidth={width}
                style={{ animationDelay: delay(start), animationDuration: `${duration}ms` }} />
            ))}
          </g>
          {[65, 118, 175, 223, 273].map((x, i) => (
            <rect key={x} x={x} y="177" width="30" height="27"
              style={{ animationDelay: delay(1940 + i * 75) }} />
          ))}
          {[205, 234, 263].map((x, i) => (
            <rect key={x} x={x} y="84" width="27" height="26"
              style={{ animationDelay: delay(2190 + i * 105) }} />
          ))}
        </svg>
      </div>
    </div>
  );
}

export function AndanteProof() {
  const fieldset = useRef<HTMLFieldSetElement>(null);
  useEffect(() => {
    if (fieldset.current) return mountPhotoSwipe(fieldset.current);
  }, []);

  return (
    <figure className={`${hub.gallery} ${styles.gallery}`} data-pilot-enter>
      <fieldset ref={fieldset} data-photo-views="">
        <legend className="sr-only">Hotel Andante v Praze. Znak a tři ukázky jeho použití</legend>
        {views.map(({ id, label, alt }) => (
          <div className={hub.view} key={id}>
            <input type="radio" name="andante" id={`andante-${id}`} className="sr-only" defaultChecked={id === "znak"} />
            <label htmlFor={`andante-${id}`}><span>{label}</span></label>
            {id === "znak" ? <Signature alt={alt} /> : (
              <Media
                media={{ label, alt, variant: "square", src: `/images/realizace-andante-${id}-optimized.jpg` }}
                className={hub.shot}
                parallax={false}
                sizes="(max-width: 800px) 92vw, 48vw"
              />
            )}
          </div>
        ))}
      </fieldset>
    </figure>
  );
}
