"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import s from "./WorkshopTour.module.css";

const stations = [
  {
    label: "Grafika",
    title: "Jak dostat logo na zrcadlo?",
    text: "Na přívěsu opavského bistra BBQ ART se střídají odrazy oblohy a stromů. Černý burger by v nich místy zmizel. V grafickém studiu jsme mu proto přidali tenký bílý lem.",
  },
  {
    label: "Tisk",
    title: "Pohled pod kryt tiskárny",
    text: <>Takhle u nás tiskne <Link href="/technologie/solventni-tisk">Epson SureColor SC-S80610</Link>. Sledujte, jak pod tiskovou hlavou přibývá barva. Pro polep bistra jsme vybrali stříbrnou fólii, aby ladila s leštěným plechem.</>,
  },
  {
    label: "Výřez",
    title: "Burger velký jako známka",
    text: <>Pro stejné bistro jsme vytiskli i body na věrnostní kartičky. Řezací plotr <Link href="/technologie/rezaci-ploter">Roland CAMM-1 GR2-640</Link> nařízne fólii po obvodu každého kolečka. Podklad zůstane celý.</>,
  },
  {
    label: "Polep",
    title: "Bistro poznáte už z ulice",
    text: "Na přívěsu teď bílá linka odděluje logo od odrazů v plechu. Pro BBQ ART pracujeme od roku 2023. Když do bistra nastoupí někdo nový, stačí nám poslat velikost trička. Stříbrný motiv pro obsluhu máme uložený.",
  },
];

function Artwork() {
  return (
    <svg viewBox="0 0 720 540" role="img" aria-label="Grafik zvětšuje znak BBQ ART a přidává bílý obrys" className={s.art}>
      <defs>
        <pattern id="sit" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 30V0H30" fill="none" stroke="#262739" strokeOpacity=".16" />
        </pattern>
        <linearGradient id="stribro" x2="1" y2=".38">
          <stop stopColor="#abb1b4" />
          <stop offset=".42" stopColor="#eef1f1" />
          <stop offset=".72" stopColor="#c5cace" />
          <stop offset="1" stopColor="#e9e9e9" />
        </linearGradient>
        <filter id="lem" x="-10%" y="-10%" width="120%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="edge" />
          <feFlood floodColor="white" />
          <feComposite in2="edge" operator="in" />
        </filter>
      </defs>
      <rect width="720" height="540" fill="url(#stribro)" />
      <rect width="720" height="540" fill="url(#sit)" />
      <g fill="none" stroke="#204bfc" strokeOpacity=".5" strokeDasharray="4 4">
        <path d="M0 270H720M360 0V540M0 90H720M0 450H720" />
      </g>
      <g className={s.drawing}>
        <image href="/logos/bbq.svg" x="211.5" y="93" width="297" height="354" filter="url(#lem)" className={s.outline} />
        <image href="/logos/bbq.svg" x="211.5" y="93" width="297" height="354" />
        <g fill="white" stroke="#204bfc" strokeWidth="2">
          <rect x="204" y="84" width="312" height="372" fill="none" />
          {[84, 270, 456].map(y => [204, 360, 516].map(x => (x !== 360 || y !== 270) &&
            <rect key={x} x={x - 5} y={y - 5} width="10" height="10" />))}
        </g>
        <path className={s.cursor} d="M517 458l5 39 9-11 9 16 7-4-9-16 14-1z" fill="#141414" stroke="white" strokeWidth="2.5" />
      </g>
      <g transform="translate(40,40)">
        <rect width="27" height="27" fill="#151515" />
        <rect x="33" width="27" height="27" fill="white" />
        <rect x="66" width="27" height="27" fill="url(#stribro)" stroke="#858585" />
      </g>
    </svg>
  );
}

function Cutting() {
  return (
    <div className={s.sheet}>
      <img src="/images/technologie/arch-po-vyrezu.webp" loading="lazy" width="720" height="720"
        alt="Kulaté samolepky s barevnými burgery na archu pro BBQ ART" />
      <svg viewBox="0 0 720 720" aria-hidden="true">
        {[[180, 216, 63, 41, -9], [322, 238, 63, 43, -6], [468, 257, 65, 45, 0],
          [624, 277, 69, 47, 7], [608, 400, 77, 60, 11], [435, 374, 72, 57, 2],
          [273, 348, 71, 53, -8], [118, 323, 72, 50, -17]].map(([x, y, rx, ry, angle], i) =>
          <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${angle} ${x} ${y})`}
            pathLength="1" style={{ animationDelay: `${.35 + i * .55}s` }} />)}
      </svg>
    </div>
  );
}

const last = stations.length - 1;

export function WorkshopTour() {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const [playback, setPlayback] = useState<"initial" | "playing" | "paused" | "ended">("initial");
  const playing = playback === "playing";
  const ended = playback === "ended";
  const running = visible && playing;

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => setPlayback("paused");
    setPlayback(reduce.matches ? "paused" : "playing");
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .5;
      update();
    }, { threshold: .5 });
    observer.observe(stage.current!);
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", stop);
    };
  }, []);

  useEffect(() => {
    const press = video.current;
    if (!press || step !== 1 || !running) return;
    press.muted = true;
    void press.play().catch(() => { /* Při zákazu přehrávání zůstane snímek ze stroje. */ });
    return () => press.pause();
  }, [step, running]);

  function select(index: number) {
    if (index < 0 || index > last || index === step) return;
    setStep(index);
    if (ended) setPlayback(matchMedia("(prefers-reduced-motion: reduce)").matches ? "paused" : "playing");
  }

  return (
    <div className={s.tour} data-running={running}>
      <div className={s.player} data-pilot-enter data-pilot-controls="">
        <div className={s.stage} ref={stage}
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = changedTouches[0].clientX - start.x;
            const dy = changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) select(step + (dx < 0 ? 1 : -1));
          }}>
          <div className={s.scene} aria-hidden={step !== 0}><Artwork /></div>
          <div className={s.scene} aria-hidden={step !== 1}>
            <video ref={video} playsInline muted loop preload="none" poster="/images/technologie/solvent-pohled-ze-stroje.webp"
              aria-label="Záběr z vnitřku naší tiskárny Epson při tisku na roli">
              <source src="/video/technologie/solvent-tisk-v-pohybu.webm" type="video/webm" />
              <source src="/video/epson-tisk-mini.mp4" type="video/mp4" />
            </video>
          </div>
          <div className={s.scene} aria-hidden={step !== 2}><Cutting /></div>
          <div className={s.scene} aria-hidden={step !== 3}>
            <img className={s.truck} src="/images/realizace-bbqart-hero-optimized.jpg" loading="lazy"
              alt="Hotový polep na zrcadlovém přívěsu BBQ ART v Opavě" />
            <img className={s.detail} src="/images/technologie/polep-na-stribrne-folii.webp" loading="lazy"
              alt="Detail bílé linky kolem černého loga na stříbrné fólii" />
          </div>
        </div>
        <div className={s.controls} role="group" aria-label="Zastávky prohlídky">
          {stations.map(({ label }, i) =>
            <button type="button" className={s.tab} key={label} aria-pressed={i === step}
              onClick={() => select(i)}
              onKeyDown={event => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                const target = (i + (event.key === "ArrowRight" ? 1 : -1) + stations.length) % stations.length;
                event.currentTarget.parentElement?.querySelectorAll("button")[target].focus();
                select(target);
              }}>
              <span aria-hidden="true">0{i + 1}</span>{label}
              {i === step && <span className={s.progress} aria-hidden="true"
                onAnimationEnd={() => {
                  if (step === last) setPlayback("ended");
                  else setStep(step + 1);
                }} />}
            </button>
          )}
          <button type="button" className={s.play}
            aria-label={playing ? "Pozastavit prohlídku" : ended ? "Přehrát od začátku" : "Spustit prohlídku"}
            onClick={() => {
              if (ended) setStep(0);
              setPlayback(playing ? "paused" : "playing");
            }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M6 4H10V20H6ZM14 4H18V20H14Z" /> :
                ended ? <path fill="none" stroke="currentColor" strokeWidth="2" d="M4 3v6h6M4 9a9 9 0 1 1 0 6"/> :
                <path d="M6 3L21 12L6 21Z" />}
            </svg>
          </button>
        </div>
      </div>
      <div className={s.story} data-pilot-enter>
        <span className="eyebrow">BBQ ART · Opava</span>
        <div className={s.frames} aria-live={playing ? "off" : "polite"} aria-atomic="true"
          onFocus={() => { if (playing) setPlayback("paused"); }}>
          {stations.map(({ title, text }, i) =>
            <div key={title} data-active={i === step}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>)}
        </div>
        <Link className="arrow-link" href="/realizace/bbq-art"><LinkLabel>Celá zakázka pro BBQ ART</LinkLabel></Link>
      </div>
    </div>
  );
}
