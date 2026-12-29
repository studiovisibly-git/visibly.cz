"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import s from "./Materials.module.css";

const samples = [
  {
    name: "Dibond", use: "Pro stálé směrovky s přímým UV tiskem.",
    src: "/images/cedule/dibond.webp", focus: "50% 64%",
    alt: "Černé jádro desky mezi dvěma vrstvami kartáčovaného hliníku",
  },
  {
    name: "Čiré plexisklo", use: "Na tabuli, za kterou má zůstat vidět stěna.",
    src: "/images/cedule/plexi.webp", focus: "48% 57%",
    alt: "Leštěná hrana plexiskla a kovový distanční úchyt",
  },
  {
    name: "Hliníkový profil", use: "Pro jmenovky, kde se mění lidé i názvy firem.",
    src: "/images/orientacni-systemy/profil.webp", focus: "62% 40%",
    alt: "Výměnná vložka vysunutá z boční strany profilu",
  },
  {
    name: "Řezaná fólie", use: "Pro šipky a piktogramy na prosklené příčky.",
    src: "/images/orientacni-systemy/sklo.webp", focus: "36% 49%",
    alt: "Zelený symbol výtahu a šipka na mléčném pruhu skla",
  },
  {
    name: "Prostorové číslice", use: "Pro pevné označení pokojů a kanceláří.",
    src: "/images/orientacni-systemy/cislo.webp", focus: "47% 47%",
    alt: "Vystouplé číslo 204 na dřevěných dveřích",
  },
];

function focusPoint(event: MouseEvent<HTMLButtonElement>, fallback: string) {
  const button = event.currentTarget;
  const { left, top, width, height } = button.getBoundingClientRect();
  const x = 100 * (event.clientX - left) / width;
  const y = 100 * (event.clientY - top) / height;
  // Klávesnice i tlačítko lupy přiblíží nejzajímavější část snímku.
  const preset = event.type === "click" && (!event.detail || (event.target as Element).closest("span"));
  button.style.setProperty("--point", preset ? fallback : `${x}% ${y}%`);
}

export function Materials() {
  const [chosen, setChosen] = useState(0);
  const [zoom, setZoom] = useState(false);
  const sample = samples[chosen];

  return (
    <section id="materialy" className={`container ${hub.handover}`} data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Z čeho vyrobit orientační tabulky?" circleMotion />
      <div className={s.layout} data-pilot-sequence="reading">
        <fieldset className={s.choices} data-pilot-enter>
          <legend className="sr-only">Vyberte provedení značení</legend>
          {samples.map((item, index) => (
            <label key={item.src}>
              <input className="sr-only" type="radio" name="provedeni-znaceni" value={item.name} checked={chosen === index}
                onChange={() => { setZoom(false); setChosen(index); }} />
              <span><strong>{item.name}</strong>{item.use}</span>
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 13H23M14 4L23 13L14 22" />
              </svg>
            </label>
          ))}
        </fieldset>
        <figure className={s.sample} data-pilot-enter>
          <button type="button" className={s.macro} aria-label={`Přiblížení detailu – ${sample.name}`} aria-pressed={zoom}
            aria-describedby="popis-materialu"
            onClick={event => {
              if (!zoom) focusPoint(event, sample.focus);
              setZoom(!zoom);
            }}
            onPointerMove={event => {
              if (zoom && event.pointerType === "mouse") focusPoint(event, sample.focus);
            }}
            onKeyDown={event => { if (event.key === "Escape") setZoom(false); }}>
            {samples.map((item, index) => (
              <Image key={item.src} src={item.src} width={1200} height={800} alt={item.alt}
                unoptimized loading="lazy" aria-hidden={chosen !== index} draggable={false} />
            ))}
            <span className={s.zoom} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="8" cy="8" r="6.5" /><path d="M13 13L19 19M4 8H12" />{!zoom && <path d="M8 4V12" />}
              </svg>
              {zoom ? "Oddálit" : "Přiblížit"}
            </span>
          </button>
          <figcaption id="popis-materialu" role="status">{sample.alt}</figcaption>
        </figure>
      </div>
      <div className={`${hub.actions} ${s.links}`} data-pilot-enter>
        <Link className="arrow-link" href="/technologie/uv-tisk-na-desky"><LinkLabel>Jak tiskneme na desky</LinkLabel></Link>
        <Link className="arrow-link" href="/polepy/rezana-grafika"><LinkLabel>Jak řežeme fólie</LinkLabel></Link>
      </div>
    </section>
  );
}
