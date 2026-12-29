"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHead } from "@/components/Sections";
import { LinkLabel } from "@/components/LinkLabel";
import hub from "@/components/ServiceHub.module.css";
import s from "./Production.module.css";

const shots = [
  { title: "Tisk z role", text: "Motiv 3 × 1 m otočíme metrovou stranou napříč rolí. Po délce odvineme tři metry a plachtu vytiskneme bez spoje." },
  { title: "Svaření lemu", text: "Okraj přehneme a svaříme horkým vzduchem. Přítlačné kolečko spojí obě vrstvy. U plachty na plot tak zpevníme všech osm metrů po obvodu." },
  { title: "Lisování ok", text: "Do dvojité vrstvy zalisujeme kovová oka. Při rozteči půl metru vychází na tuhle plachtu 16 ok včetně rohů." },
] as const;
const duration = 6200;

// Souřadnice sledují hrany nástrojů v původních makrozáběrech 1536 × 1024.
// Pohyb materiálu je rovnoběžný se svarem. Píst má samostatný svislý zdvih.
function Tools() {
  return (
    <>
      <svg className={s.weld} viewBox="0 0 1536 1024" aria-hidden="true">
        <defs>
          <linearGradient id="pass" x1="0%" x2="100%">
            <stop offset="0" stopColor="white" />
            <stop offset=".72" stopColor="white" />
            <stop offset=".82" stopColor="black" />
          </linearGradient>
          <mask id="moving-vinyl">
            <path d="M0 0H1070L1090 563L420 1024H0Z" fill="url(#pass)" />
          </mask>
          <clipPath id="weld-wheel">
            <path d="M770 0L751 111L755 132L746 203L782 226Q795 306 758 391Q739 465 744 546Q750 570 774 556L951 459Q1082 489 1156 518Q1234 543 1297 378Q1365 435 1409 306L1448 0Z" />
          </clipPath>
        </defs>
        <image href="/images/bannery/lem.webp" width="1536" height="1024" />
        <g mask="url(#moving-vinyl)">
          <image className={s.feed} href="/images/bannery/lem.webp" width="1536" height="1024" />
        </g>
        <image href="/images/bannery/lem.webp" width="1536" height="1024" clipPath="url(#weld-wheel)" />
      </svg>
      <svg className={s.press} viewBox="0 0 1536 1024" aria-hidden="true">
        <defs>
          <clipPath id="eyelet-die">
            <path d="M530 0H1001V370L991 391V534L974 564C944 595 589 592 564 564L544 536V390L532 382Z" />
          </clipPath>
          <clipPath id="eyelet-shaft"><path d="M525 186H1010V376H525Z" /></clipPath>
          <radialGradient id="die-contact"><stop offset=".48" stopOpacity=".9" /><stop offset="1" stopOpacity="0" /></radialGradient>
        </defs>
        <image href="/images/bannery/lis.webp" width="1536" height="1024" />
        <image href="/images/bannery/lis.webp" width="1536" height="1024" y="185" clipPath="url(#eyelet-shaft)" />
        <ellipse className={s.shadow} cx="767" cy="694" rx="342" ry="116" fill="url(#die-contact)" />
        <image className={s.die} href="/images/bannery/lis.webp" width="1536" height="1024" clipPath="url(#eyelet-die)" />
      </svg>
    </>
  );
}

export function Production() {
  const film = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"auto" | "paused" | "single" | "end">("paused");
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const left = useRef(duration);
  const moving = visible && (mode === "auto" || mode === "single");

  useEffect(() => {
    const box = film.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduced.matches) setMode("auto");
    let inView = false;
    const visibility = () => setVisible(inView && !document.hidden);
    const stop = () => setMode("paused");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLoaded(true);
      inView = entry.intersectionRatio >= .4;
      visibility();
    }, { threshold: [0, .4] });
    observer.observe(box);
    reduced.addEventListener("change", stop);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => { left.current = duration; }, [active]);
  useEffect(() => {
    const reel = video.current!;
    if (active === 0 && moving) void reel.play().catch(() => {});
    else reel.pause();
    if (active !== 0 && reel.readyState) reel.currentTime = 0;
    if (!moving) return;
    const started = performance.now();
    const timer = setTimeout(() => {
      if (mode === "single" || active === shots.length - 1) setMode("end");
      else setActive(active + 1);
    }, left.current);
    return () => {
      clearTimeout(timer);
      left.current = Math.max(0, left.current - performance.now() + started);
    };
  }, [active, moving, mode]);

  const running = mode === "auto" || mode === "single";
  const restart = mode === "end";
  const toggle = () => {
    if (restart) {
      left.current = duration;
      setActive(0);
      if (video.current?.readyState) video.current.currentTime = 0;
    }
    setMode(running ? "paused" : "auto");
  };

  return (
    <section className={`container ${hub.handover}`} id="vyroba" data-pilot-sequence="reading">
      <SectionHead title="Jak vzniká plachta na plot?" circleMotion />
      <div className={s.layout} data-inquiry-clearance="">
        <div className={s.visual} data-pilot-enter>
          <div className={s.film} ref={film} data-step={active} data-moving={moving} aria-hidden="true">
            <video ref={video} muted playsInline loop preload="none" poster="/images/technologie/prehled-stroj.webp">
              <source src="/video/technologie/prehled-stroj.webm" type="video/webm" />
              <source src="/video/epson-tisk-mini.mp4" type="video/mp4" />
            </video>
            {loaded && <Tools />}
          </div>
          <div className={s.caption}>
            <span className={s.timeline} aria-hidden="true">
              {shots.map(({ title }, index) => <span key={title}>
                {index <= active && <i style={index === active ? {
                  animationDuration: duration + "ms", animationPlayState: moving ? "running" : "paused",
                } : undefined} />}
              </span>)}
            </span>
            <span>Ukázka výroby · 3 × 1 m</span>
            <button type="button" className={s.play} onClick={toggle}
              aria-label={running ? "Pozastavit ukázku" : restart ? "Přehrát od začátku" : "Spustit ukázku"}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {running ? <path d="M6 4H10V20H6ZM14 4H18V20H14Z" /> :
                  restart ? <path fill="none" stroke="currentColor" strokeWidth="2" d="M4 3v6h6M4 9a9 9 0 1 1 0 6"/> :
                  <path d="M6 3L21 12L6 21Z" />}
              </svg>
            </button>
          </div>
        </div>
        <div className={s.steps} role="group" aria-label="Kroky výroby plachty" data-pilot-enter data-pilot-controls="">
          {shots.map(({ title, text }, i) => (
            <div className={s.step} key={title}>
              <h3>
                <button type="button" aria-pressed={i === active} aria-describedby={`popis-${i}`}
                  onClick={() => {
                    if (i === active) return;
                    setActive(i);
                    setMode(matchMedia("(prefers-reduced-motion: reduce)").matches ? "paused" : "single");
                  }}>
                  <span aria-hidden="true">0{i + 1}</span>{title}
                </button>
              </h3>
              <p id={`popis-${i}`}>{text}</p>
            </div>
          ))}
          <a className="arrow-link" href="#cena"><LinkLabel arrow="↓">Vyzkoušet vlastní rozměr</LinkLabel></a>
        </div>
      </div>
    </section>
  );
}
