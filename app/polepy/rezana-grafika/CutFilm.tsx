"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import detail from "@/components/ServiceDetail.module.css";
import { contours, logo } from "./artwork";
import s from "./CutFilm.module.css";

const frames = [
  [0, "Řez po křivkách"],
  [40, "Vybrání fólie"],
  [58, "Přenosová fólie"],
  [70, "Sejmutí papíru"],
  [81, "Lepení na sklo"],
  [100, "Hotový polep"],
] as const;

function stage(value: number) {
  return frames.reduce<string>((name, [start, label]) => value >= start ? label : name, "");
}

function Vinyl() {
  return (
    <svg viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <linearGradient id="cut-bed" x2=".8" y2="1">
          <stop stopColor="#33554f" /><stop offset="1" stopColor="#122f2b" />
        </linearGradient>
        <pattern id="cut-lines" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M0 60V0H60" stroke="#ebe9cc" opacity=".42" strokeWidth="1.8" fill="none" />
          <path d="M20 0V60M40 0V60M0 20H60M0 40H60" stroke="#ebe9cc" opacity=".14" fill="none" />
        </pattern>
        <linearGradient id="cut-white" x1="0" x2=".7" y2="1">
          <stop stopColor="#ece9df" /><stop offset=".35" stopColor="#fffcf6" />
          <stop offset=".59" stopColor="#f4f3eb" /><stop offset="1" stopColor="#e9e5da" />
        </linearGradient>
        <linearGradient id="cut-paper" x2="1" y2=".6">
          <stop stopColor="#6097ae" /><stop offset=".58" stopColor="#9cc5d1" /><stop offset="1" stopColor="#84b2bf" />
        </linearGradient>
        <linearGradient id="cut-steel">
          <stop stopColor="#3c3934" /><stop offset=".08" stopColor="#a4a39e" />
          <stop offset=".24" stopColor="#fdfcf9" /><stop offset=".4" stopColor="#a5a6a4" />
          <stop offset=".59" stopColor="#555759" /><stop offset=".8" stopColor="#33302e" />
          <stop offset=".95" stopColor="#a69e90" /><stop offset="1" stopColor="#454035" />
        </linearGradient>
        <linearGradient id="cut-glaze" x2=".87" y2=".45">
          <stop stopColor="#eeeeef" stopOpacity=".33" /><stop offset=".45" stopColor="#fff" stopOpacity=".14" />
          <stop offset=".58" stopColor="#fafdff" stopOpacity=".4" /><stop offset="1" stopColor="#e0e1e3" stopOpacity=".25" />
        </linearGradient>
        <linearGradient id="cut-crease">
          <stop stopColor="#fff" stopOpacity=".94" /><stop offset=".18" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".53" stopColor="#23232a" stopOpacity=".23" /><stop offset="1" stopColor="#131316" stopOpacity="0" />
        </linearGradient>
        <pattern id="cut-grid" width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M0 38V0H38" stroke="#45505b" strokeOpacity=".36" strokeWidth="1.6" fill="none" />
        </pattern>
        <path id="cut-mark" d={logo} fillRule="evenodd" />
        <path id="cut-waste" fillRule="evenodd" d={"M68 85H510V480H68Z" + logo} />
        <g id="cut-tape">
          <rect x="68" y="85" width="442" height="395" fill="url(#cut-glaze)" stroke="#fff" strokeOpacity=".44" />
          <rect x="68" y="85" width="442" height="395" fill="url(#cut-grid)" />
        </g>
        <clipPath id="cut-left"><rect data-left="" x="-620" y="0" width="620" height="600" /></clipPath>
        <clipPath id="cut-right"><rect data-right="" width="620" height="600" /></clipPath>
        <clipPath id="cut-arch"><rect x="68" y="85" width="442" height="395" /></clipPath>
      </defs>
      <g data-table="" opacity="0">
        <rect width="600" height="600" fill="url(#cut-bed)" />
        <rect width="600" height="600" fill="url(#cut-lines)" />
        <rect x="7" y="7" width="586" height="586" fill="none" stroke="#f8f6df" strokeOpacity=".25" />
        <path d="M0 0L600 600M0 600L600 0" fill="none" stroke="#f8f6df" strokeOpacity=".12" />
      </g>
      <g data-backing="" opacity="0">
        <rect x="71" y="92" width="442" height="395" fill="#06080a" opacity=".55" />
        <rect x="68" y="85" width="442" height="395" fill="url(#cut-paper)" />
      </g>
      <use href="#cut-mark" y="2" fill="#312e28" opacity=".33" />
      <use href="#cut-mark" fill="url(#cut-white)" />
      <g data-weeding="" opacity="0">
        <g clipPath="url(#cut-right)">
          <use href="#cut-waste" fill="url(#cut-white)" />
          <g data-cuts="" stroke="#454945" fill="none" strokeWidth="1.65">
            {contours.map(d => <path key={d} d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />)}
          </g>
        </g>
        <g data-fold="">
          <g clipPath="url(#cut-left)">
            <use href="#cut-waste" fill="#171c24" x="-4" y="8" opacity=".28" />
            <use href="#cut-waste" fill="#d9d7ce" />
          </g>
        </g>
      </g>
      <g data-knife="" opacity="0">
        <path d="M0 0L42 -97H99L9 -4Z" opacity=".13" />
        <g transform="rotate(18)">
          <path d="M-3 -18V0L4 -7V-18Z" fill="#242424" />
          <path d="M-19 -49H19V-28L9 -11H-9L-19 -28Z" fill="url(#cut-steel)" />
          <rect x="-24" y="-144" width="48" height="104" fill="url(#cut-steel)" rx="4" />
          <rect x="-26" y="-132" width="52" height="34" fill="#272522" rx="3" />
          <rect x="-26" y="-102" width="52" height="5" fill="#d65e18" />
          {Array.from({ length: 6 }, (_, i) =>
            <path key={i} d={`M-24 ${-46 - i * 4}h48`} stroke="#252728" strokeWidth="2" opacity=".72" />)}
        </g>
      </g>
      <g data-film="" opacity="0">
        <g clipPath="url(#cut-right)"><use href="#cut-tape" /></g>
        <g data-fold=""><g clipPath="url(#cut-left)"><use href="#cut-tape" /></g></g>
      </g>
      <g clipPath="url(#cut-arch)">
        <rect data-crease="" opacity="0" width="65" height="600" fill="url(#cut-crease)" />
      </g>
    </svg>
  );
}

// Měříme skutečné délky kontur jednou. Při posouvání v obou směrech zůstane
// hrot přesně na konci řezu a zbytek stránky se nemusí překreslovat v Reactu.
function filmPlayer(scene: HTMLElement) {
  const part = (key: string) => scene.querySelector<SVGElement>(`[data-${key}]`)!;
  const knife = part("knife"), backing = part("backing"), waste = part("weeding"), tape = part("film");
  const table = part("table"), crease = part("crease"), left = part("left"), right = part("right");
  const folds = scene.querySelectorAll<SVGGElement>("[data-fold]");
  let total = 0;
  const paths = Array.from(scene.querySelectorAll<SVGPathElement>("[data-cuts] path"), path => {
    const start = total, length = path.getTotalLength();
    total += length;
    return { path, start, length };
  });
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));

  let cut = false;
  return (time: number) => {
    if (time <= 40 || !cut) {
      const distance = total * clamp(time / 39);
      for (const { path, start, length } of paths) {
        const offset = clamp((distance - start) / length);
        const stroke = String(1 - offset);
        if (path.getAttribute("stroke-dashoffset") !== stroke) path.setAttribute("stroke-dashoffset", stroke);
        if (distance >= start && distance <= start + length) {
          const point = path.getPointAtLength(distance - start);
          knife.setAttribute("transform", `translate(${point.x} ${point.y})`);
        }
      }
      cut = time >= 39;
    }
    table.style.opacity = String(1 - ease((time - 66) / 6));
    knife.style.opacity = String(1 - ease((time - 38) / 2));
    backing.style.opacity = time < 81 ? "1" : "0";
    backing.setAttribute("transform", `translate(0 ${540 * ease((time - 70) / 11)})`);
    waste.style.opacity = time < 58 ? "1" : "0";
    tape.style.opacity = time >= 58 && time < 100 ? "1" : "0";

    // Levá část fólie se ohýbá zpět okolo šikmé hrany. Na rubu se objeví
    // zrcadlově otočené výřezy. Přenosku nejprve položíme, pak ji stáhneme.
    const peel = time < 58 ? ease((time - 40) / 18)
      : time < 70 ? 1 - ease((time - 58) / 12) : ease((time - 81) / 19);
    const x = -26 + peel * 650;
    const edge = `translate(${x} 0) skewX(9)`;
    left.setAttribute("transform", edge);
    right.setAttribute("transform", edge);
    crease.setAttribute("transform", edge);
    crease.style.opacity = String(Math.min(1, 24 * peel, 24 * (1 - peel)));
    folds.forEach(fold => fold.setAttribute("transform", `${edge} scale(-.63 1) skewX(-9) translate(${-x} 0)`));
  };
}

export function CutFilm() {
  const scene = useRef<HTMLDivElement>(null);
  const control = useRef<HTMLInputElement>(null);
  const draw = useRef<(value: number) => void>(() => {});
  const position = useRef(100);
  const frame = useRef(0);
  const manual = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [caption, setCaption] = useState(stage(100));

  function seek(value: number) {
    position.current = value;
    draw.current(value);
    if (control.current) {
      control.current.value = String(Math.floor(value));
      const label = stage(value);
      if (control.current.getAttribute("aria-valuetext") !== label) {
        setCaption(label);
        control.current.setAttribute("aria-valuetext", label);
      }
    }
  }

  function play(start: number) {
    const begin = performance.now();
    setPlaying(true);
    function tick(now: number) {
      const value = Math.min(100, start + Math.max(0, now - begin) / 105);
      seek(value);
      if (value < 100) frame.current = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    tick(begin);
  }

  function scrub(value: number) {
    manual.current = true;
    cancelAnimationFrame(frame.current);
    setPlaying(false);
    seek(value);
  }

  useEffect(() => {
    const node = scene.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    draw.current = filmPlayer(node);
    const threshold = Math.min(.7, innerHeight * .6 / Math.max(node.clientHeight, 1));
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (entry.intersectionRatio < threshold || motion.matches || manual.current) return;
      // Na prvním záběru musí být čas prohlédnout si výsledek na skle.
      timer = window.setTimeout(() => {
        observer.disconnect();
        if (!manual.current && !motion.matches) play(0);
      }, 1050);
    }, { threshold });
    if (!motion.matches) observer.observe(node);
    const change = () => { if (motion.matches) scrub(100); };
    motion.addEventListener("change", change);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      motion.removeEventListener("change", change);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const complete = caption === stage(100);
  return (
    <figure className={`${detail.installation} ${s.demo}`} data-pilot-controls="" data-inquiry-clearance="" data-pilot-enter>
      <div className={s.scene} role="img" aria-label="Ukázka výroby bílého loga Ráno se sluncem a jeho přenosu na skleněné dveře kavárny" ref={scene}>
        <Image src="/images/rezana-grafika/vyloha.webp" priority unoptimized width={1254} height={1254} alt="" />
        <Vinyl />
      </div>
      <figcaption className={s.controls}>
        <button type="button" onClick={() => {
          manual.current = true;
          if (playing) scrub(position.current);
          else play(complete ? 0 : position.current);
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d={playing ? "M7 3v14m6-14v14" : complete ? "M2 3v6h6M2 9a7.7 7.7 0 1 1 2.3 6" : "M5 3l11 7-11 7Z"} />
          </svg>
          {playing ? "Zastavit" : complete ? "Přehrát řez" : "Pokračovat"}
        </button>
        <input ref={control} type="range" min="0" max="100" defaultValue="100" aria-label="Postup řezání a přenosu loga"
          aria-valuetext={caption} onChange={event => scrub(event.currentTarget.valueAsNumber)} />
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
