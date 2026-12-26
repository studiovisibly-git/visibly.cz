"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import type { IdentityDetailPage } from "@/lib/types";
import detail from "@/components/ServiceDetail.module.css";
import styles from "./LogoConstruction.module.css";

/** Řezný kotouč z opavské cedule. Obě poloviny sdílejí výřezy po obvodu. */
function Drawing({ finish }: { finish: () => void }) {
  const id = useId();
  return (
    <svg className={styles.drawing} viewBox="-230 -230 460 460" aria-hidden="true"
      onAnimationEnd={event => { if (event.target === event.currentTarget) finish(); }}>
      <defs>
        <pattern id={id + "-grid"} patternUnits="userSpaceOnUse" width="33" height="33">
          <path d="M33 0H0V33" fill="none" stroke="#fff" strokeOpacity=".14" />
        </pattern>
        <mask id={id} x="-145" y="-145" width="290" height="290" maskUnits="userSpaceOnUse">
          <circle r="132" fill="white" />
          {Array.from({ length: 16 }, (_, i) =>
            <path key={i} transform={`rotate(${i * 22.5 - 6})`}
              d="M-7 -139H7L2 -113a7 7 0 1 1 -4 0Z" fill="black" />
          )}
        </mask>
      </defs>
      <rect x="-230" y="-230" width="460" height="460" fill="#121212" className={styles.board} />
      <g className={styles.guides}>
        <rect x="-230" y="-230" width="460" height="460" fill={`url(#${id}-grid)`} />
        <g fill="none" stroke="#fff" strokeWidth=".75">
          <path d="M-190 0H190M0 -190V190M-147 175L147 -175" opacity=".55" />
          <circle r="132" pathLength="1" className={styles.trace} />
          <circle r="107" strokeDasharray="2 5" />
          <path d="M-73 -132H73M132 -73V73M-73 132H73M-132 -73V73" />
        </g>
        {[-132,132].map(y => (
          <g key={y} fill="#fff">
            <rect x="-3" y={y-3} width="6" height="6" /><rect x={y-3} y="-3" width="6" height="6" />
            <circle cx="-73" cy={y} r="2" /><circle cx="73" cy={y} r="2" />
            <circle cy="-73" cx={y} r="2" /><circle cy="73" cx={y} r="2" />
          </g>
        ))}
      </g>
      <g className={styles.place}>
        <g className={styles.spin}>
          <g mask={`url(#${id})`}>
            <path className={styles.red} fill="#dc001a" d="M-194 -194H157L-168 194H-194Z" />
            <path className={styles.silver} fill="#bcbcbc" d="M194 194H-159L166 -194H194Z" />
          </g>
        </g>
        <path className={styles.diamond} d="M-43 -11L-26 -28H26L43 -11L0 36Z" fill="white" />
      </g>
      <path d="M-162 194L163 -194" pathLength="1" stroke="white" strokeWidth="2" className={styles.cut} />
    </svg>
  );
}

export function LogoConstruction({ media, project }: {
  media: IdentityDetailPage["heroMedia"];
  project: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !frame.current) return;
    // Na telefonu bývá po načtení vidět jen horní okraj fotografie.
    const threshold = .82;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      observer.disconnect();
      setPlaying(true);
    }, { threshold });
    observer.observe(frame.current);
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
    <figure className={`${detail.installation} ${styles.proof}`} data-pilot-enter data-inquiry-clearance="">
      <div className={styles.frame} ref={frame}>
        <img src={media.src} alt={media.alt} width="1280" height="1280" fetchPriority="high" />
        {playing && <Drawing finish={() => setPlaying(false)} />}
      </div>
      <figcaption>
        <Link className="arrow-link" href={`/realizace/${project}`}><LinkLabel>{media.label}</LinkLabel></Link>
        <button type="button" onClick={() => setPlaying(!playing)}>
          {playing ? "Ukázat ceduli" : "Přehrát návrh"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d={playing ? "M5 5H19V19H5Z" : "M3 4v6h6M3.3 10a9 9 0 1 1 .6 6"} />
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
