"use client";

import { useEffect, useRef, useState } from "react";
import { readConsent, useConsent, writeConsent } from "@/lib/consent";
import type { TechnologyDetailContent } from "@/lib/technology-detail";
import styles from "./TechnologyDetail.module.css";

type Hero = TechnologyDetailContent["hero"];

export function ManufacturerFilm({ photo, demo }: { photo: Hero; demo: NonNullable<Hero["demo"]> }) {
  const consent = useConsent();
  const [playing, setPlaying] = useState(false);
  const [ask, setAsk] = useState(false);
  const action = useRef<HTMLButtonElement>(null);
  const allow = useRef<HTMLButtonElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const permitted = consent?.embeds === true;

  useEffect(() => {
    if (!permitted) setPlaying(false);
  }, [permitted]);
  useEffect(() => {
    if (ask) allow.current?.focus();
    if (playing && permitted) frame.current?.focus();
  }, [ask, playing, permitted]);

  function play() {
    if (permitted) setPlaying(true);
    else setAsk(true);
  }

  function allowAndPlay() {
    writeConsent({ analytics: readConsent()?.analytics ?? false, embeds: true });
    setAsk(false);
    setPlaying(true);
  }

  function closeChoice() {
    setAsk(false);
    requestAnimationFrame(() => action.current?.focus());
  }

  return (
    <div className={styles.player} data-pilot-enter>
      {permitted && playing ? (
        <iframe ref={frame} className={styles.frame} title={demo.label}
          src={`https://www.youtube-nocookie.com/embed/${demo.youtubeId}?autoplay=1&rel=0`}
          referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <>
          <img className={styles.heroPhoto} width={960} height={540} src={photo.src} alt={photo.alt} fetchPriority="high" />
          {consent !== undefined && !ask && (
            <button type="button" ref={action} className={`btn btn--invert ${styles.play}`} onClick={play} aria-label={`Přehrát: ${demo.label}`}>
              <span aria-hidden="true">▶</span> Video výrobce
            </button>
          )}
          {ask && (
            <div className={styles.consent} role="group" aria-labelledby="video-consent-copy"
              onKeyDown={event => { if (event.key === "Escape") closeChoice(); }}>
              <p id="video-consent-copy">Pro přehrání z YouTube povolte externí obsah na webu.</p>
              <button ref={allow} type="button" className="btn btn--invert" onClick={allowAndPlay}>Povolit a přehrát</button>
              <button type="button" className={styles.back} onClick={closeChoice}><span className="link-label">Zpět</span></button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
