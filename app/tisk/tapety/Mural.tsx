"use client";

import { useLayoutEffect, useId, useRef } from "react";
import s from "./Wallpaper.module.css";

export type Artwork = { src: string; preview?: string; ratio: number; name: string };
export type Crop = { x: number; y: number; zoom: number };

export function imageSize(aspect: number, ratio: number, zoom: number) {
  return {
    width: Math.max(1, ratio / aspect) * zoom / 100,
    height: Math.max(1, aspect / ratio) * zoom / 100,
  };
}

// Obrys zadní stěny v souřadnicích fotografie. Měřítko místnosti
// zůstává stejné i při nahrání fotografie na výšku.
const wall = "M0 0H1254V1063H1198Q1207 934 1170 887C1124 828 1049 829 934 829L470 830C354 830 317 839 280 885Q242 934 253 1063H220Q219 1013 201 998Q246 988 242 936L220 932L219 922L211 921V908L154 903L105 906L104 921L101 921V932L77 937Q73 990 116 999Q97 1015 96 1063H0Z";

type MuralProps = {
  art: Artwork;
  crop: Crop;
  strips: number;
  aspect: number;
  replay: number;
  room?: boolean;
  bare?: boolean;
};

/** Jediný souvislý tisk pod pohyblivou maskou. Po rozvinutí nezůstanou
 * mezi pruhy půlpixelové mezery ani při neceločíselném měřítku. */
export function Mural({ art, crop, strips, aspect, replay, room, bare }: MuralProps) {
  const id = "wall" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const root = useRef<SVGSVGElement>(null);
  const played = useRef<string | null>(null);
  const width = 1254;
  const height = width / aspect;
  const size = imageSize(aspect, art.ratio, crop.zoom);
  const strip = width / strips;
  const full = `M0 0H${width}V${height}H0Z`;

  useLayoutEffect(() => {
    const svg = root.current!;
    const mask = svg.querySelector("[data-mask]")!;
    const rolls = Array.from(svg.querySelectorAll<SVGRectElement>("[data-roll]"));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    mask.setAttribute("d", full);
    if (bare) { played.current = null; return; }
    // Přepočet rozměrů má být okamžitý. Znovu lepíme při výběru
    // jiného motivu nebo na výslovný pokyn, nikoli při psaní číslic.
    const key = art.src + ":" + replay;
    if (motion.matches || played.current === key) return;
    mask.setAttribute("d", "M0 0Z");
    let frame = 0;
    let stopped = false;
    const finish = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      mask.setAttribute("d", full);
      rolls.forEach(roll => roll.setAttribute("height", "0"));
    };
    function play() {
      played.current = key;
      const start = performance.now() + 120;
      const stagger = Math.min(380, 1850 / strips);
      function tick(now: number) {
        if (stopped) return;
        let path = "";
        for (const [i, roll] of rolls.entries()) {
          const t = Math.min(1, Math.max(0, (now - start - i * stagger) / 1370));
          const y = height * (t * t * (3 - 2 * t));
          // Ubývající role se při dojezdu zúží, až poslední okraj přilne.
          const curl = Math.min(46, height * .09, strip * .16, y) * Math.sqrt(1 - t);
          path += `M${strip * i} 0H${strip * (i + 1)}V${y}H${strip * i}Z`;
          roll.setAttribute("y", String(y - curl * .77));
          roll.setAttribute("height", String(curl));
        }
        mask.setAttribute("d", path);
        if (now < start + (strips - 1) * stagger + 1370) frame = requestAnimationFrame(tick);
        else finish();
      }
      frame = requestAnimationFrame(tick);
    }
    const threshold = Math.min(room ? .27 : .35, innerHeight * .42 / Math.max(svg.clientHeight, 1));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < threshold || stopped) return;
      observer.disconnect();
      play();
    }, { threshold });
    const asset = new Image();
    asset.onload = () => { if (!stopped) observer.observe(svg); };
    asset.onerror = finish;
    asset.src = art.preview ?? art.src;
    motion.addEventListener("change", finish);
    if (!room) svg.addEventListener("pointerdown", finish);
    return () => {
      finish();
      observer.disconnect();
      motion.removeEventListener("change", finish);
      svg.removeEventListener("pointerdown", finish);
    };
  }, [art.preview, art.src, bare, full, height, replay, room, strip, strips]);

  return (
    <svg ref={root} className={s.mural} viewBox={`0 0 ${width} ${room ? width : height}`}
      role="img" aria-label={bare ? "Stěna před lepením" : (room ? "Vizualizace tapety za oranžovou pohovkou. " : "Výřez na vaší stěně. ") + art.name}>
      <defs>
        {room && <clipPath id={id + "wall"}><path d={wall} /></clipPath>}
        <clipPath id={id}><path data-mask="" d={full} /></clipPath>
        <linearGradient id={id + "edge"} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#736451" />
          <stop offset=".18" stopColor="#dfd5c6" />
          <stop offset=".38" stopColor="#fffefb" />
          <stop offset=".67" stopColor="#eeeae2" />
          <stop offset=".91" stopColor="#bcb19e" />
          <stop offset="1" stopColor="#655947" />
        </linearGradient>
      </defs>
      {room && <image href="/images/tapety/pokoj.webp" width={width} height={width} />}
      <g clipPath={room ? `url(#${id}wall)` : undefined} opacity={bare ? 0 : 1}>
        <g style={room ? { mixBlendMode: "multiply" } : undefined} clipPath={`url(#${id})`}>
          {(art.preview ? [art.preview, art.src] : [art.src]).map(src => (
            <image key={src} href={src} x={width * (1 - size.width) * crop.x / 100} y={height * (1 - size.height) * crop.y / 100}
              width={width * size.width} height={height * size.height} preserveAspectRatio="none" />
          ))}
        </g>
        {Array.from({ length: strips }, (_, i) =>
          <rect data-roll="" key={i} x={i * strip} width={strip} height="0" rx="2" fill={`url(#${id}edge)`} />)}
      </g>
    </svg>
  );
}
