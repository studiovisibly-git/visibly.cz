"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GiftDetailPage } from "@/lib/types";
import detail from "@/components/ServiceDetail.module.css";
import s from "./GiftBox.module.css";

const duration = 3840;
function phase(t: number, from: number, to: number) {
  const x = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

// Víko se otáčí kolem zadní hrany. Oba listy jsou složené přes sebe,
// takže horní list musí uvolnit prostředek dřív, než se pohne spodní.
function pose(box: HTMLElement, t: number) {
  const ribbon = phase(t, 3, 32);
  const lid = phase(t, 25, 66);
  const right = phase(t, 55, 85);
  const left = phase(t, 65, 98);
  const vars = {
    "--band": ribbon, "--lid": lid, "--left": left, "--right": right,
    "--fold": Math.sin(Math.PI * lid),
    "--shade": 1 - phase(t, 51, 96),
    "--reveal": phase(t, 80, 90) - phase(t, 90, 100),
  };
  for (const [k,v] of Object.entries(vars)) box.style.setProperty(k, v.toFixed(5));
}

function Foil() {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke="url(#med)" aria-hidden="true">
      <defs>
        <linearGradient id="med" x2="95%" y2="30%">
          {["#c78456","#ffdcaf","#cf7848","#ffdaab","#f7c592","#a35433","#ffd69b"].map((c,i) =>
            <stop key={c} offset={i / 6} stopColor={c} />)}
        </linearGradient>
      </defs>
      <g strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M155 166l33-24 26 23m-14-13 13-9 31 22M185 134a15 15 0 0 1 30 0" />
        {Array.from({ length: 9 }, (_, i) =>
          <path key={i} stroke="#f4b77e" d="M200 110v-7" transform={"rotate(" + (i*20-80) + " 200 134)"} />)}
      </g>
      <text x="202" y="197" fill="url(#med)" stroke="none" textAnchor="middle" fontSize="18" letterSpacing="9">HORA</text>
      {Array.from({ length: 25 }, (_, i) =>
        <path key={i} strokeOpacity={i % 7 === 0 ? 1 : .22} strokeWidth={i % 7 === 0 ? 1 : .5}
          d="M-12 234C85 229 88 300 181 298S281 357 417 326"
          transform={"translate(-15 " + (i * 6) + ") rotate(" + (Math.sin(i/4)*4) + " 190 300)"} />)}
    </svg>
  );
}

export function GiftBox({ media }: { media: GiftDetailPage["heroMedia"] }) {
  const frame = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLInputElement>(null);
  const time = useRef(100);
  const raf = useRef(0);
  const manual = useRef(false);
  const [status, setStatus] = useState<"paused" | "running" | "open">("open");
  const [reduce, setReduce] = useState(false);

  function seek(t: number) {
    time.current = t;
    if (frame.current) pose(frame.current, t);
    if (progress.current) {
      progress.current.value = String(Math.round(t));
      progress.current.setAttribute("aria-valuetext", Math.round(t) + " %");
    }
  }

  function play(from: number) {
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    setStatus("running");
    function tick(now: number) {
      const t = Math.min(100, from + 100 * Math.max(0, now - start) / duration);
      seek(t);
      if (t < 100) raf.current = requestAnimationFrame(tick);
      else setStatus("open");
    }
    tick(start);
  }

  useEffect(() => {
    const node = frame.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => {
      setReduce(motion.matches);
      if (motion.matches) {
        cancelAnimationFrame(raf.current);
        seek(100);
        setStatus("open");
      }
    };
    change();
    const threshold = Math.min(.74, .6 * innerHeight / Math.max(node.clientHeight, 1));
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold || manual.current || motion.matches) return;
      observer.disconnect();
      play(0);
    }, { threshold });
    if (!motion.matches) {
      seek(0);
      setStatus("paused");
      observer.observe(node);
    }
    motion.addEventListener("change", change);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", change);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  function scrub(t: number) {
    manual.current = true;
    cancelAnimationFrame(raf.current);
    seek(t);
    setStatus(t === 100 ? "open" : "paused");
  }

  const running = status === "running";
  const label = running ? "Zastavit" : status === "open" ? (reduce ? "Zavřít dárek" : "Rozbalit znovu")
    : reduce || time.current === 0 ? "Rozbalit dárek" : "Pokračovat";
  return (
    <figure className={`${detail.installation} ${s.wrap}`} data-pilot-controls="" data-pilot-enter>
      <div ref={frame} className={s.stage}>
        <div className={s.tray}>
          <div className={s.insert}>
            <Image priority src={media.src} alt={media.alt} width={1200} height={1200}
              sizes="(max-width: 700px) 78vw, (max-width: 800px) 445px, (max-width: 1440px) 33vw, 475px" />
          </div>
          <div aria-hidden="true" className={s.left} />
          <div aria-hidden="true" className={s.right} />
          <div aria-hidden="true" className={s.lid}>
            <div className={s.cover}><Foil /></div>
            <div className={s.lip} />
          </div>
        </div>
        <div aria-hidden="true" className={s.band}><span>Pro vás.</span></div>
      </div>
      <figcaption className={s.toolbar}>
        <button type="button" data-unwrap="" onClick={() => {
          manual.current = true;
          if (running) scrub(time.current);
          else if (reduce) scrub(status === "open" ? 0 : 100);
          else play(status === "open" ? 0 : time.current);
        }}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
            <path d={running ? "M7 3v14m6-14v14" : status === "open" ? "M2 3v6h6M2 9a7.7 7.7 0 1 1 2.3 6" : "M5 3l11 7-11 7Z"} />
          </svg>
          {label}
        </button>
        <input ref={progress} id="otevreni" aria-label="Otevření dárku" type="range" min="0" max="100" defaultValue="100"
          onChange={event => scrub(event.currentTarget.valueAsNumber)} />
      </figcaption>
    </figure>
  );
}
