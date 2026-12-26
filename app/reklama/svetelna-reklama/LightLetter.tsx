"use client";

import { useEffect, useRef, useState } from "react";
import type { LightDetailPage } from "@/lib/types";
import detail from "@/components/ServiceDetail.module.css";
import s from "./LightLetter.module.css";

// Obrys čela modelu ve stejném úhlu jako kovový profil na podkladu.
const face = "M266 105L476 143L701 857Q703 860 705 856L917 230L1091 264L795 1115L587 1110Z";
const modules = [
  [386, 183], [428, 313], [470, 443], [512, 573], [554, 703], [596, 833], [638, 963],
  [694, 1053], [762, 963], [803, 845], [844, 727], [885, 609], [926, 491], [967, 373], [990, 302],
];

function Interior({ onFinish }: { onFinish: () => void }) {
  return (
    <svg viewBox="0 0 1254 1254" aria-hidden="true" className={s.open}
      onAnimationEnd={event => { if (event.target === event.currentTarget) onFinish(); }}>
      <defs>
        <linearGradient id="led-channel" x1="0" x2=".95" y1=".3" y2="0">
          <stop stopColor="#221d1a" /><stop offset=".18" stopColor="#756758" />
          <stop offset=".44" stopColor="#342c27" /><stop offset=".64" stopColor="#877561" />
          <stop offset="1" stopColor="#372c25" />
        </linearGradient>
        <linearGradient id="led-plate" x2=".15" y2="1">
          <stop stopColor="#ffecca" /><stop offset="1" stopColor="#998c74" />
        </linearGradient>
        <radialGradient id="led-lens">
          <stop offset=".4" stopColor="#ffdc96" /><stop offset=".57" stopColor="#805229" />
          <stop offset=".75" stopColor="#ede1d4" /><stop offset="1" stopColor="#49311d" />
        </radialGradient>
        <radialGradient id="led-glow">
          <stop offset=".08" stopColor="white" /><stop offset=".18" stopColor="#ffe7bc" />
          <stop offset=".36" stopColor="#ffcb7a" stopOpacity=".66" />
          <stop offset="1" stopColor="#ffbb5a" stopOpacity="0" />
        </radialGradient>
        <clipPath id="led-inside"><path d={face} /></clipPath>
        <g id="led-pair">
          <rect x="-56" y="-16" width="116" height="43" rx="9" fill="#17100a" opacity=".8" />
          <rect x="-58" y="-21" width="116" height="42" rx="9" fill="url(#led-plate)" stroke="#ebdfc4" />
          <path d="M-12 0H12" stroke="#675543" strokeWidth="4" />
          {[-33, 33].map(x => <circle key={x} cx={x} r="18" fill="url(#led-lens)" />)}
        </g>
      </defs>
      <rect width="1254" height="1254" fill="#060911" opacity=".54" />
      <g clipPath="url(#led-inside)">
        <path d={face} fill="url(#led-channel)" stroke="#15100b" strokeWidth="42" />
        <path d={face} transform="translate(-28 17)" fill="none" stroke="#edc58c" strokeOpacity=".36" strokeWidth="6" />
        <path d={modules.map(([x, y], i) => (i ? "L" : "M") + x + " " + y).join(" ")}
          stroke="#190f06" fill="none" strokeWidth="10" />
        {modules.map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${10 - y * .008}) scale(${i < 8 ? 1 : .9})`}>
            <use href="#led-pair" />
            <g className={s.diode} style={{ animationDelay: 430 + i * 91 + "ms" }}>
              {[-33, 33].map(cx => <circle key={cx} cx={cx} r="133" fill="url(#led-glow)" />)}
            </g>
          </g>
        ))}
      </g>
      <path d={face} fill="none" stroke="#fff4d1" strokeWidth="4" pathLength="1" className={s.edge} />
    </svg>
  );
}

export function LightLetter({ media }: { media: LightDetailPage["heroMedia"] }) {
  const box = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !box.current) return;
    const threshold = .82;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      observer.disconnect();
      setPlaying(true);
    }, { threshold });
    observer.observe(box.current);
    const stop = () => {
      observer.disconnect();
      setPlaying(false);
    };
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);

  return (
    <figure className={`${detail.installation} ${s.sample}`} data-pilot-enter data-inquiry-clearance="">
      <div className={s.product} ref={box}>
        <img src={media.src} alt={media.alt} width="1254" height="1254" fetchPriority="high" />
        {playing && <Interior onFinish={() => setPlaying(false)} />}
      </div>
      <figcaption>
        {media.label}
        <button data-replay="" type="button" onClick={() => setPlaying(!playing)}>
          {playing ? "Ukázat výsledek" : "Přehrát rozsvícení"}
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d={playing ? "M5 5H19V19H5Z" : "M3 4v6h6M3.3 10a9 9 0 1 1 .6 6"} />
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
