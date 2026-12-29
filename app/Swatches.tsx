"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./Swatches.module.css";

// Každý lístek se otáčí kolem stejného knihařského šroubu.
const colours = [
  "#ee3230", "#ff5123", "#ff7921", "#ff9f09", "#ffbc00", "#ffdb00",
  "#e4e209", "#b2d808", "#7bc51c", "#39ae37", "#00a76a", "#00ad90",
  "#00b9b8", "#00b7dd", "#009ee8", "#007be2", "#1359c3", "#2536a4",
  "#4524a1", "#6a269e", "#9128a7", "#be26ad", "#e71e95", "#f60065",
  "#ef003d", "#bc0d30", "#76172e",
];

export function Swatches() {
  const [closed, setClosed] = useState(false);
  const coverRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cover = coverRef.current;
    const button = cover?.closest("button");
    if (!cover || !button) return;

    // Po rychlém přejetí dokončíme rozevření až za horní hranou okna.
    // Pod ohybem může být vzorník už při načtení na malém telefonu.
    const view = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      if (entry.isIntersecting || entry.boundingClientRect.bottom > 0) return;
      for (const animation of button.getAnimations({ subtree: true })) {
        const effect = animation.effect;
        if (effect instanceof KeyframeEffect && effect.target?.parentElement === cover.parentElement &&
            "transitionProperty" in animation && animation.transitionProperty === "transform") animation.finish();
      }
    });

    // Kryt se otáčí po celou dobu rozevírání i zavírání. Po dojezdu animace
    // a posunu už jednotlivé listy vlastní vrstvy nepotřebují ani při návratu.
    let timer = 0;
    const scheduleRelease = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.removeAttribute("data-moving");
        window.removeEventListener("scroll", scheduleRelease);
      }, 200);
    };
    const cancelRelease = () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", scheduleRelease);
    };
    const sync = () => {
      if (cover.getAnimations().some(animation => animation.playState === "running")) {
        view?.observe(button);
        cancelRelease();
        button.setAttribute("data-moving", "");
      } else {
        view?.unobserve(button);
        if (!button.hasAttribute("data-moving")) return;
        window.addEventListener("scroll", scheduleRelease, { passive: true });
        scheduleRelease();
      }
    };
    const events = ["transitionrun", "transitionend", "transitioncancel"];
    events.forEach(event => cover.addEventListener(event, sync));
    sync(); // První rozevření může začít ještě před načtením skriptů.
    return () => {
      view?.disconnect();
      events.forEach(event => cover.removeEventListener(event, sync));
      cancelRelease();
    };
  }, []);

  return (
    <button className={s.sample} type="button" aria-label="Barevný vzorník" aria-expanded={!closed}
      data-inquiry-clearance=""
      onClick={() => setClosed(!closed)}>
      <span className={s.fan} aria-hidden="true">
        {colours.map((ink, i) => (
          <span key={ink} className={s.leaf} style={{
            "--ink-sample": ink,
            "--angle": `${-152 + i * 11}deg`,
            "--grain": `${(i * 37) % 100}% ${(i * 59) % 100}%`,
          } as CSSProperties}>
            <span className={s.number}>{String(i + 1).padStart(2, "0")}</span>
          </span>
        ))}
        <span ref={coverRef} className={s.cover}>
          <span className={s.label}><img alt="" src="/visibly-logo.svg" width="72" height="72" draggable={false} /></span>
          <span className={s.registration} />
          <span className={s.inks} />
        </span>
        <span className={s.pin} />
      </span>
    </button>
  );
}
