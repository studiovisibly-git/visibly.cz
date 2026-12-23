"use client";

import { memo, useEffect, useRef, useState } from "react";
import { angles, interpolate, panels, projectSheet, type Pose } from "@/lib/flyer-fold";
import type { FlyerFold, FlyerSides } from "@/lib/flyer-order";
import styles from "./FlyerPreview.module.css";

const faces = {
  market: ["TRHY", "OPAVA", "#ffaeaf", "tomato"],
  date: ["SOBOTA", "8–12 H", "#ffe587", "radish"],
  fresh: ["Z POLE", "NA STŮL", "#ffaeaf", "radish"],
  fruit: ["OVOCE", "ZE SADU", "#dae6a9", "pear"],
} as const;

type Face = keyof typeof faces;

const Motif = memo(function Motif({ name }: { name: Face }) {
  const [title, sub, , shape] = faces[name];
  return (
    <svg viewBox="0 0 160 224" focusable="false">
      <g fill="#161511" fontWeight="900">
        <text x="8" y="46" stroke="#161511" strokeWidth="2" fontSize="49" letterSpacing="-2" textLength="144" lengthAdjust="spacingAndGlyphs">{title}</text>
        <text x="10" y="64" fontSize="17" letterSpacing="-.5">{sub}</text>
      </g>
      {shape === "tomato" ? <>
        <path fill="#f53114" d="M75 100C36 86 5 113 4 151c-2 49 34 66 66 63 48 6 84-10 86-57 2-38-25-69-62-57Z" />
        <path fill="#123d22" d="M80 106Q61 94 32 91q23-7 43 2L68 72l9-4q7 8 8 26 15-17 42-19l-26 22 40 14-50-2-9 36-8-34-40 12Z" />
        <path d="M31 122q-14 16-12 33m15-13-3 10" stroke="#ffe0ad" strokeWidth="6" strokeLinecap="round" fill="none" />
      </> : shape === "radish" ? <>
        <path fill="#123d22" d="M68 142C45 105 3 133 6 104q0-12 10-12c-1-18 17-22 26-11 20-7 20 24 31 50C65 93 66 77 84 78c8-15 33-10 33 8 25 14-3 40-30 47 28-10 48-40 57-18 26 10 5 39-38 33l-4 18-9-3 5-18-22-4-10 31-9-2 12-29-24 10-2-5Z"/>
        <path fill="#e52a1c" d="M30 133c33-13 51 24 27 41-15 10-20-4-45 21 5-15 14-14 8-24-11-17-7-31 10-38Zm55 15c3-29 54-22 50 8-3 23-22 13-21 41-9-22-32-14-29-49Z"/>
        <path fill="#fa4117" d="M49 172c13-23 51-12 48 10-2 24-22 16-38 38 3-11 5-13 0-17-8-7-17-16-10-31Z"/>
        <path d="M27 150q2-6 10-8m60 6q4-6 9-6m-47 35 6-5" fill="none" stroke="#ffdda5" strokeWidth="5" strokeLinecap="round" />
      </> : <>
        <path fill="#123d22" d="M79 104Q82 71 57 70l-3 7q18 5 17 26Zm4-8q7-33 47-24-8 22-47 24Z" />
        <path fill="#ffb400" d="M74 94c30-1 29 24 38 38s31 22 28 50c-6 45-116 47-119-4-2-27 21-40 26-55s8-29 27-29Z"/>
        <path fill="none" stroke="#fff3ba" strokeWidth="7" strokeLinecap="round" d="M50 151q-12 10-12 22"/>
      </>}
    </svg>
  );
});

const poses = { flat: "Rozložit", bent: "V ohybu", closed: "Složit" };

function useFold(fold: FlyerFold, position: Pose, flipped: boolean) {
  const [frame, setFrame] = useState(() => angles(fold, position, flipped));
  const current = useRef(frame);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = angles(fold, position, flipped);
    let request = 0;
    function draw(value: typeof target) {
      current.current = value;
      setFrame(value);
    }
    function play(start: typeof target) {
      let begin: number;
      function step(now: number) {
        begin ??= now;
        const elapsed = now - begin;
        const next = interpolate(start, target, elapsed, fold === "c");
        draw(next);
        if (elapsed < (fold === "c" ? 1060 : 720)) {
          request = requestAnimationFrame(step);
        }
      }
      request = requestAnimationFrame(step);
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(target);
      return;
    }
    const el = stage.current;
    // Úvodní rozevření spustíme jen při prvním příchodu k ukázce.
    let observer: IntersectionObserver | undefined;
    if (el && !el.dataset.seen && position === "bent") {
      el.dataset.seen = "true";
      observer = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) {
          observer?.disconnect();
          play(angles(fold, "closed", flipped));
        }
      }, { threshold: .01 });
      observer.observe(el);
    } else {
      play(current.current);
    }
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(request);
    };
  }, [fold, position, flipped]);

  return { stage, frame };
}

const sidesByPanel = {
  left: ["date", "market"],
  center: ["market", "fruit"],
  right: ["fruit", "fresh"],
} as const;

export function FlyerPreview({ w, h, fold, sides }: { w: number; h: number; fold: FlyerFold; sides: FlyerSides }) {
  const [pose, setPose] = useState<Pose>("bent");
  const [reverse, setReverse] = useState(false);
  const flat = fold === "bez";
  const { count: parts, width: ratio } = panels(fold);
  const position = flat ? "flat" : pose;
  const inside = sides === "2";
  // Natištěná vnější strana leží při pohledu na rozložený leták na rubu modelu.
  const flipped = !flat && !inside && position !== "closed" ? !reverse : reverse;
  const trimmed = fold === "c";
  const { stage, frame } = useFold(fold, position, flipped);
  const width = w * ratio;
  const finished = width.toLocaleString("cs-CZ", { maximumFractionDigits: 1 });
  // Měřítko zůstává stejné po celou dobu skládání.
  const scale = w && h ? Math.min(1, w / (1.4 * h)) : 0;
  return (
    <figure className={styles.preview} data-pilot-enter>
      <div ref={stage} className={styles.stage} data-fold={fold} data-position={position}>
        {w && h ? (
          <div className={styles.model} aria-hidden="true" data-flipped={flipped}
            style={{ width: `calc(var(--size) * ${scale})`, height: `calc(var(--size) * ${scale * h / w})` }}>
            {projectSheet(fold, frame, w / h).map(({ id, back, x, y, a, b, d, size }) => {
              const printed = inside || (flat ? !back : back);
              const motif = flat && back ? "date" : sidesByPanel[id][back ? 1 : 0];
              return (
                <div key={id} className={styles.panel} data-panel={id} data-back={back}
                  style={{
                    width: 100 * size + "%",
                    backgroundColor: printed ? faces[motif][2] : "#fffef8",
                    transform: `translate(${x * 100 / size - 50}%, ${y * 100 - 50}%) matrix(${a},${b},0,${d},0,0)`,
                  }}>
                  {printed && <Motif name={motif} />}
                  <span style={{ opacity: (1 - a) * .55 }} />
                </div>
              );
            })}
          </div>
        ) : <p>Doplňte oba rozměry.</p>}
      </div>
      <div className={styles.tools}>
        {!flat && (Object.keys(poses) as Pose[]).map(key =>
          <button type="button" key={key} aria-pressed={key === pose} onClick={() => setPose(key)}>{poses[key]}</button>)}
        <button type="button" className={styles.flip} onClick={() => setReverse(!reverse)} aria-label="Otočit leták na druhou stranu">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M9 10 5 6l4-4M5 6h9a7 7 0 1 1-7 9" />
          </svg>
          Otočit
        </button>
      </div>
      <figcaption aria-live="polite">
        {w && h ? <>
          {flat ? (flipped ? inside ? "Rub" : "Nepotištěný rub" : "Líc") : "Po složení"}
          {" "}{(trimmed || w % parts !== 0) && "cca "}{finished} × {h} mm
          {!flat && <> · {inside && parts === 3 ? "6 potištěných ploch" : (inside ? 4 : parts) + " potištěné plochy"}</>}
        </> : "Zadejte šířku a výšku rozloženého listu."}
      </figcaption>
    </figure>
  );
}
