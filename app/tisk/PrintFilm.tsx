"use client";

import { useEffect, useRef } from "react";
import { mountVideo } from "@/components/videoMotion";
import s from "./tisk-overview.module.css";

// Střihy ve 120. a 240. snímku. Kapitoly sledují přímo čas přehrávače,
// takže se ani při čekání na data či po návratu na stránku nepředbíhají.
const chapters = [
  { start: 0, label: "Plachty", description: "Rolový UV tisk plachty s motivem hor" },
  { start: 4, label: "Fólie", description: "Pohled do tiskárny Epson při tisku z role" },
  { start: 8, label: "Desky", description: "Přímý UV tisk ledňáčka na desku" },
];

export function PrintFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const controls = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = film.current!;
    const bar = controls.current!;
    const buttons = bar.querySelectorAll("button");
    const cleanup = mountVideo(video);
    const update = () => {
      buttons.forEach((button, index) => {
        const { start } = chapters[index];
        const end = chapters[index + 1]?.start ?? 12;
        const progress = (video.currentTime - start) / (end - start);
        const current = String(progress >= 0 && progress < 1);
        if (button.getAttribute("aria-current") !== current) button.setAttribute("aria-current", current);
        button.style.setProperty("--progress", String(Math.min(1, Math.max(0, progress))));
      });
    };
    update();
    video.addEventListener("timeupdate", update);
    video.addEventListener("seeking", update);
    return () => {
      video.removeEventListener("timeupdate", update);
      video.removeEventListener("seeking", update);
      cleanup();
    };
  }, []);

  return (
    <figure data-pilot-enter className={s.reel} aria-label="Ukázka velkoplošného tisku">
      <video ref={film} id="film-tisku" muted playsInline controls loop preload="metadata"
        poster="/images/tisk/vyroba.webp" width="768" height="768"
        aria-label="Animace UV tisku na plachtu a desku se záběrem z výroby na tiskárně Epson">
        <source src="/video/tisk/vyroba.webm" type="video/webm" />
        <source src="/video/tisk/vyroba.mp4" type="video/mp4" />
      </video>
      <button type="button" className={s.toggle} aria-label="Přehrát ukázku výroby"
        data-video-toggle="ukázku výroby" aria-controls="film-tisku">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M7 4 20 12 7 20Z" />
          <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
        </svg>
      </button>
      <div className={s.track} ref={controls} role="group" aria-label="Přejít na část ukázky">
        {chapters.map(({ start, label, description }, index) => (
          <button type="button" key={label} aria-controls="film-tisku"
            aria-label={label + " – " + description} aria-current={index === 0}
            onClick={() => { film.current!.currentTime = start; }}>
            <span>0{index + 1}</span> {label}
          </button>
        ))}
      </div>
    </figure>
  );
}
