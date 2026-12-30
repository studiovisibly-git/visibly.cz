"use client";

import { useEffect, useRef } from "react";
import { mountVideo } from "@/components/videoMotion";
import s from "./ChapterFilm.module.css";

type Chapter = { start: number; label: string; description: string };

type FilmProps = {
  id: string;
  title: string;
  description: string;
  subject: string;
  source: string;
  poster: string;
  initialChapter?: number;
  chapters: Chapter[];
};

/** Tři záběry na časové ose videa. Při pauze lze každý záběr prohlédnout samostatně. */
export function ChapterFilm({ id, title, description, subject, source, poster, initialChapter = 0, chapters }: FilmProps) {
  const film = useRef<HTMLVideoElement>(null);
  const controls = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = film.current!;
    const bar = controls.current!;
    const buttons = bar.querySelectorAll("button");
    // Úvodní snímek i první přehrávaná kapitola krajské stránky ukazují rozvoz.
    // Časy střihů zůstávají v přirozeném pořadí výroby.
    if (initialChapter && video.currentTime === 0) video.currentTime = chapters[initialChapter].start;
    const cleanup = mountVideo(video);
    const update = () => {
      buttons.forEach((button, index) => {
        const { start } = chapters[index];
        const end = chapters[index + 1]?.start ?? (video.duration || Infinity);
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
  }, [chapters, initialChapter]);

  return (
    <figure data-pilot-enter className={s.reel} aria-label={title}>
      <video ref={film} id={id} muted playsInline controls loop preload="metadata"
        poster={poster} width="768" height="768"
        aria-label={description}>
        <source src={source + ".webm"} type="video/webm" />
        <source src={source + ".mp4"} type="video/mp4" />
      </video>
      <button type="button" className={s.toggle} aria-label={"Přehrát " + subject}
        data-video-toggle={subject} aria-controls={id}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M7 4 20 12 7 20Z" />
          <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
        </svg>
      </button>
      <div className={s.track} ref={controls} role="group" aria-label="Přejít na část ukázky">
        {chapters.map(({ start, label, description }, index) => (
          <button type="button" key={label} aria-controls={id}
            aria-label={label + " – " + description} aria-current={index === initialChapter}
            onClick={() => { film.current!.currentTime = start; }}>
            <span>0{index + 1}</span> {label}
          </button>
        ))}
      </div>
    </figure>
  );
}
