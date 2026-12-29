"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import detail from "@/components/ServiceDetail.module.css";
import s from "./Building.module.css";

const floors = ["Přízemí s recepcí", "První patro s kancelářemi", "Druhé patro se zasedací místností 204"];
// Oddělené tahy ponechají podlahu nad šachtou a linka u výtahu se nekříží.
const route = [
  "M 350 883 L 458 791",
  "M 458 791 V 272",
  "M 458 272 L 362 328 Q 348 336 365 339 L 517 366 Q 527 368 537 362 L 655 293 Q 664 287 677 289 L 706 294",
];

export function Building() {
  const view = useRef<HTMLDivElement>(null);
  const [floor, setFloor] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const touched = useRef(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!motion.matches && !touched.current) setPlaying(true);
    }, { threshold: .35 });
    observer.observe(view.current!);
    const stop = () => { if (motion.matches) setPlaying(false); };
    motion.addEventListener("change", stop);
    return () => { observer.disconnect(); motion.removeEventListener("change", stop); };
  }, []);

  function show(index: number | null, play = false) {
    touched.current = true;
    setPlaying(false);
    setFloor(index);
    if (play && !matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }

  return (
    <figure className={`${detail.installation} ${s.hero}`} data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
      <div ref={view} className={s.model} data-playing={playing} data-focus={floor !== null}
        role="img" aria-label={floor === null ? "Řez třípodlažní budovou. Oranžová trasa vede od recepce výtahem do druhého patra a k zasedací místnosti 204." : floors[floor]}>
        {floors.map((name, level) => (
          <Image unoptimized key={name} priority src={`/images/orientacni-systemy/patro${level}.webp`}
            alt="" width={1248} height={702} data-active={floor === level} />
        ))}
        <svg aria-hidden="true" viewBox="0 0 1000 1000">
          {route.map((part, i) => (
            <g key={part} className={s.line} strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d={part} stroke="#fff9ee" strokeWidth="14" pathLength="1" />
              <path d={part} stroke="#d64a17" strokeWidth="8" pathLength="1"
                onAnimationEnd={i === route.length - 1 ? () => setPlaying(false) : undefined} />
            </g>
          ))}
          <circle cx="350" cy="883" r="13" stroke="white" strokeWidth="6" fill="#d64a17"/>
          <g className={s.pin}>
            <circle cx="706" cy="294" r="13" stroke="white" strokeWidth="6" fill="#d64a17"/>
            <path d="M706 281V181" stroke="#d64a17" strokeWidth="5" />
            <rect x="641" y="115" width="130" height="73" rx="36" fill="#b53910" />
            <text x="706" y="167" textAnchor="middle" fill="white" fontSize="46" fontWeight="700">204</text>
          </g>
        </svg>
        {floor !== null && <span className={s.name}>{floors[floor]}</span>}
      </div>
      <figcaption className={s.controls}>
        <div role="group" aria-label="Zobrazit podlaží">
          <button type="button" aria-pressed={floor === null} onClick={() => show(null)}>Celek</button>
          {floors.map((name, i) => <button key={i} type="button" aria-pressed={floor === i}
            aria-label={name} onClick={() => show(floor === i ? null : i)}>{i}</button>)}
        </div>
        <button type="button" className={s.play} onClick={() => show(null, !playing)}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d={playing ? "M5 5H15V15H5Z" : "M2 3v6h6M2 9a7.7 7.7 0 1 1 2.3 6"}/>
          </svg>
          {playing ? "Zastavit" : "Přehrát trasu"}
        </button>
      </figcaption>
    </figure>
  );
}
