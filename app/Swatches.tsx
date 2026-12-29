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
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = ref.current;
    if (!button || !("IntersectionObserver" in window) || !window.matchMedia("(pointer: coarse)").matches) return;

    // Neskládat všechny listy do jedné vrstvy uprostřed tahu. Uvolnění
    // naplánujeme až mimo výřez a po zastavení setrvačného posunu.
    let timer = 0;
    const scheduleRelease = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.removeAttribute("data-near");
        window.removeEventListener("scroll", scheduleRelease);
      }, 200);
    };
    const cancelRelease = () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", scheduleRelease);
    };
    const observer = new IntersectionObserver(entries => {
      // Při otočení a posunu může přijít několik změn pro stejný vzorník.
      if (entries[entries.length - 1].isIntersecting) {
        cancelRelease();
        button.setAttribute("data-near", "");
      } else if (button.hasAttribute("data-near")) {
        window.addEventListener("scroll", scheduleRelease, { passive: true });
        scheduleRelease();
      }
    }, { rootMargin: "100px 0px" });
    observer.observe(button);
    return () => {
      observer.disconnect();
      cancelRelease();
    };
  }, []);

  return (
    <button ref={ref} className={s.sample} type="button" aria-label="Barevný vzorník" aria-expanded={!closed}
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
        <span className={s.cover}>
          <span className={s.label}><img alt="" src="/visibly-logo.svg" width="72" height="72" draggable={false} /></span>
          <span className={s.registration} />
          <span className={s.inks} />
        </span>
        <span className={s.pin} />
      </span>
    </button>
  );
}
