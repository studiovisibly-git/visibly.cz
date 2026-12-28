"use client";

import { useEffect, useRef, useState } from "react";
import detail from "@/components/ServiceDetail.module.css";
import { GalleryStand, positionRail } from "./Stand";
import s from "./Stand.module.css";

type Status = "open" | "running" | "paused";

export function RollupHero() {
  const box = useRef<HTMLDivElement>(null);
  const rail = useRef<SVGGElement>(null);
  const control = useRef<HTMLInputElement>(null);
  const manual = useRef(false);
  const frame = useRef(0);
  const position = useRef(1);
  const [status, setStatus] = useState<Status>("open");
  const [reduced, setReduced] = useState(false);

  function seek(value: number) {
    position.current = value;
    if (rail.current) positionRail(rail.current, value);
    if (control.current) {
      control.current.value = String(Math.round(value * 100));
      control.current.setAttribute("aria-valuetext", Math.round(value * 200) + " cm z 200 cm");
    }
  }

  function play(start: number) {
    cancelAnimationFrame(frame.current);
    const begin = performance.now();
    const duration = Math.max(450, 3200 * (1 - start));
    setStatus("running");
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - begin) / duration));
      // Lišta se rozjede a před dosednutím do podpěry zpomalí.
      seek(start + (1 - start) * (t * t * (3 - 2 * t)));
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else setStatus("open");
    }
    tick(begin);
  }

  useEffect(() => {
    const node = box.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const threshold = Math.min(.69, .65 * innerHeight / Math.max(node.clientHeight, 1));
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold || manual.current || motion.matches) return;
      observer.disconnect();
      play(0);
    }, { threshold });
    const change = () => {
      setReduced(motion.matches);
      if (motion.matches) {
        observer.disconnect();
        cancelAnimationFrame(frame.current);
        seek(1);
        setStatus("open");
      }
    };
    change();
    if (!motion.matches) {
      seek(0);
      setStatus("paused");
      observer.observe(node);
    }
    motion.addEventListener("change", change);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", change);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function scrub(value: number) {
    manual.current = true;
    cancelAnimationFrame(frame.current);
    seek(value);
    setStatus(value === 1 ? "open" : "paused");
  }

  const running = status === "running", open = status === "open";
  return (
    <figure className={detail.installation} data-pilot-controls="" data-pilot-enter>
      <div className={s.hall} ref={box} role="img" aria-label="Ukázkový roll-up 85 × 200 cm s motivem hor a pozvánkou na filmový festival">
        <GalleryStand rail={rail} />
      </div>
      <figcaption className={s.controls}>
        <button type="button" data-replay="" onClick={() => {
          manual.current = true;
          if (running) scrub(position.current);
          else if (reduced) scrub(open ? 0 : 1);
          else play(open ? 0 : position.current);
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d={running ? "M7 3v14m6-14v14" : open ? "M2 3v6h6M2 9a7.7 7.7 0 1 1 2.3 6" : "M5 3l11 7-11 7Z"} />
          </svg>
          {running ? "Zastavit" : open ? (reduced ? "Zasunout" : "Vysunout znovu") : position.current && !reduced ? "Pokračovat" : "Vysunout"}
        </button>
        <input ref={control} id="vysunuti" className={s.range} type="range" min="0" max="100" defaultValue="100"
          aria-label="Vysunutí roll-upu z kazety" onChange={event => scrub(event.currentTarget.valueAsNumber / 100)} />
      </figcaption>
    </figure>
  );
}
