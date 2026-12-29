"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { filmLabels, type OstravaFilm } from "@/lib/storefront";
import s from "./WindowScene.module.css";

const notes = {
  rezana: [
    "Mezi písmeny vidíte až ke kávovaru.",
    "Zezadu čtete nápis zrcadlově. Kolem něj je sklo čiré.",
  ],
  mlecna: [
    "Pruh rozostří pohled na hosty. Logo jsme z fólie vyřízli.",
    "Přes pruh projde světlo. Výřezem loga je vidět ven i dovnitř.",
  ],
  tistena: [
    "Za motivem schováte celou tabuli. Vstup zůstává průhledný.",
    "Vidíte rub krycí fólie. Světlo z ulice sem jde prosklenými dveřmi.",
  ],
};

// Každá strana má jeden pevný záběr. Tisk, pískovaný pruh i řez
// končí na stejné zasklívací liště. Dveře do srovnání nepatří.
function Pane({ inside, film }: { inside: boolean; film: OstravaFilm }) {
  const shot = inside ? "vnitr" : "ulice";
  return (
    <div className={s.view} data-inside={inside} aria-hidden="true">
      <Image unoptimized width={1536} height={1024} alt="" src={`/images/vylohy-ostrava/${shot}.webp`} />
      <div className={s.glass}>
        <div className={s.coverage}>
          <div className={s.print} data-active={film === "tistena"}>
            <Image unoptimized loading="eager" fetchPriority="low" width={1536} height={1024} alt=""
              src={`/images/vylohy-ostrava/${inside ? "rub" : "tisk"}.webp`} />
            {!inside && <span className={s.brand} />}
          </div>
          <div className={s.film} data-active={film === "mlecna"}>
            <div className={s.frost}>
              <Image unoptimized loading="eager" fetchPriority="low" width={1536} height={1024} alt="" src={`/images/vylohy-ostrava/${shot}.webp`} />
            </div>
          </div>
          <div className={s.cut} data-active={film === "rezana"}>
            <span className={s.brand} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WindowScene({ film }: { film: OstravaFilm }) {
  const [inside, setInside] = useState(false);
  const [amount, setAmount] = useState(100);
  const scene = useRef<HTMLDivElement>(null);
  const manual = useRef(false);
  const previous = useRef(film);

  // Po příchodu k ukázce jednou přejedeme po skle. První dotyk,
  // vstup z klávesnice nebo změna předvolby pohybu má vždy přednost.
  useEffect(() => {
    if (previous.current !== film) {
      previous.current = film;
      manual.current = true;
      setAmount(100);
      return;
    }
    const node = scene.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (manual.current || motion.matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .46) return;
      observer.disconnect();
      if (manual.current || motion.matches) return;
      const start = performance.now();
      function tick(now: number) {
        if (manual.current) return;
        const t = motion.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 2100));
        setAmount(Math.round(100 * t * t * (3 - 2 * t)));
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: .46 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [film]);

  const selected = inside ? 1 : 0;
  function setCoverage(value: number) {
    manual.current = true;
    setAmount(value);
  }
  return (
    <figure className={s.preview}>
      <div className={s.frame} data-window-scene="" data-from={inside ? "inside" : "street"}
        style={{ "--covered": amount + "%" } as CSSProperties} ref={scene}>
        <Pane inside={false} film={film} />
        <Pane inside film={film} />
        <input id="srovnani" type="range" min="0" max="100" step="1" value={amount}
          aria-label="Porovnat výlohu bez polepu a s polepem"
          aria-valuetext={amount === 0 ? "Bez polepu" : amount === 100 ? filmLabels[film] : `${amount} % ukázky s polepem`}
          aria-describedby="napoveda-srovnani"
          onFocus={() => { manual.current = true; }}
          onChange={event => setCoverage(event.currentTarget.valueAsNumber)} />
        <span className={s.guide} aria-hidden="true">
          <span className={s.handle}>
            <svg viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 4l-6 6 6 6m10-12 6 6-6 6" />
            </svg>
          </span>
        </span>
      </div>
      <figcaption>
        <div className={s.bar}>
          <div className={s.directions} role="group" aria-label="Pohled na výlohu">
            {["Z ulice", "Zevnitř"].map((text, index) =>
              <button key={text} type="button" aria-pressed={selected === index}
                onClick={() => { manual.current = true; setInside(index === 1); }}>{text}</button>
            )}
          </div>
          <button type="button" className={s.compare} onClick={() => setCoverage(amount ? 0 : 100)}>
            {amount ? "Bez polepu" : "Vrátit polep"}
          </button>
        </div>
        <p id="napoveda-srovnani" className="sr-only">Posuňte předěl tažením nebo šipkami. Vlevo je polep, vpravo čisté sklo.</p>
        <p aria-live="polite" aria-atomic="true" className={s.caption}>
          <span className="sr-only">Ukázková kavárna Ráno. {inside ? "Zevnitř" : "Z ulice"}. {filmLabels[film]}. </span>
          {amount === 0 ? "Čisté sklo bez fólie. Tažením po výloze vraťte polep." : notes[film][selected]}
        </p>
      </figcaption>
    </figure>
  );
}
