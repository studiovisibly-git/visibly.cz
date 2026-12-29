"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { brandingParts, type BrandingPart } from "@/lib/branding-order";
import { parts, useBrandingPlan } from "./BrandingPlan";
import s from "./Branding.module.css";

const sequence: BrandingPart[] = ["logo", "pult", "sklo", "stena", "znaceni"];

export function Reception({ image }: { image: string }) {
  const { order, update } = useBrandingPlan();
  const frame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [shown, show] = useState<BrandingPart[]>(parts);
  const [playing, play] = useState(false);

  // Ukázka běží jen jednou při vstupu do záběru. Ruční volba má vždy přednost.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .32) return;
      observer.disconnect();
      if (!reduced.matches && !touched.current) play(true);
    }, { threshold: .32 });
    observer.observe(frame.current!);
    const stop = () => play(false);
    reduced.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", stop);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    show([]);
    const timers = sequence.map((_, i) => window.setTimeout(() => {
      show(sequence.slice(0, i + 1));
      if (i === sequence.length - 1) play(false);
    }, 630 + 510 * i));
    return () => timers.forEach(id => window.clearTimeout(id));
  }, [playing]);

  function select(next: BrandingPart[]) {
    touched.current = true;
    play(false);
    show(next);
  }

  return (
    <figure id="promena" className={s.showcase} data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
      <div className={s.frame} ref={frame}>
        <div className={s.scene} role="img" aria-label={`Modelová recepce LUNO. ${shown.length ? shown.map(id => brandingParts[id]).join(", ") : "Bez označení"}.`}>
          <Image src={image} alt="" width={1536} height={1024} priority unoptimized />
          {parts.map(id => <span key={id} className={s.patch} data-part={id} data-hidden={!shown.includes(id)} />)}
        </div>
        <div className={s.compare} role="group" aria-label="Recepce před instalací a po ní">
          <button type="button" aria-pressed={!shown.length} onClick={() => select([])}>Před</button>
          <button type="button" aria-pressed={shown.length === parts.length} onClick={() => select(parts)}>Po</button>
        </div>
        <button type="button" className={s.replay} onClick={() => {
          touched.current = true;
          play(!playing);
        }}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d={playing ? "M7 3V17M13 3V17" : "M2 3v5h5M2 8a8 8 0 1 1 1 6"} />
          </svg>
          {playing ? "Zastavit proměnu" : "Přehrát proměnu"}
        </button>
      </div>
      <figcaption className={s.legend}>
        <p>Modelová recepce <span>·</span> Vyberte prvky v náhledu.</p>
        <div className={s.tools}>
          <div className={s.parts} role="group" aria-label="Prvky v náhledu recepce">
            {parts.map(id => {
              const active = shown.includes(id);
              return <button key={id} type="button" aria-pressed={active} onClick={() =>
                select(active ? shown.filter(item => item !== id) : [...shown, id])}>
                <span className={s.check} aria-hidden="true" />{brandingParts[id]}
              </button>;
            })}
          </div>
          <a className="arrow-link" href="#zadani" onClick={() => {
            select(shown);
            if (shown.length) update({ space: order.space ?? "recepce", parts: shown });
          }}>
            <LinkLabel arrow="↓">{shown.length ? "Použít v zadání" : "Přejít k zadání"}</LinkLabel>
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
