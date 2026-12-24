"use client";

import { useEffect, useRef, useState } from "react";
import { LinkLabel } from "./LinkLabel";
import { PosPreview, type PosPlace } from "./PosPreview";
import shared from "./SizeStudy.module.css";
import styles from "./Pos.module.css";

const examples = {
  pult: {
    label: "Na pult",
    title: "Pultový displej",
    size: "180 × 120 × 210 mm",
    material: "Vlnitá lepenka",
    action: "Doplnit zboží",
    text: "Tři plechovky vedle sebe, dvě řady za sebou. Přední hrana je drží na místě a nechá vyniknout etiketu. Než navrhneme dno, potřebujeme znát hmotnost všech šesti plných plechovek.",
    measure: "Změřte šířku, hloubku a výšku jednoho balení i volnou plochu vedle pokladny. Připište, kolik kusů chcete vystavit najednou.",
  },
  regal: {
    label: "K regálu",
    title: "Regálový wobbler",
    size: "Průměr 80 mm",
    material: "Karton na pružném pásku",
    action: "Rozhýbat wobbler",
    text: "Drobný pohyb upozorní na novou příchuť mezi desítkami podobných obalů. Pro delší nabídku přes několik výrobků se hodí regálová lišta s vyměnitelným proužkem.",
    measure: "Vyfoťte hranu police i cenovku z boku. Přidejte šířku místa pro uchycení a vzdálenost k polici pod ní.",
  },
  plocha: {
    label: "Ke vchodu",
    title: "Podlahová stojka",
    size: "50 × 140 cm",
    material: "Lehká deska s opěrou",
    action: "Postavit stojku",
    text: "Zákazník u dveří ještě nevidí na regál s nápoji. Velký citron pozná už od vchodu a šipka ho nasměruje do správné uličky. Tato stojka nese jen grafiku.",
    measure: "Změřte volné místo na podlaze včetně prostoru pro opěru. Vyfoťte pohled od dveří a označte, kterým směrem má šipka ukazovat.",
  },
} satisfies Record<PosPlace, Record<string, string>>;

export function PosStudy() {
  const [place, setPlace] = useState<PosPlace>("pult");
  const [play, setPlay] = useState(0);
  const scene = useRef<HTMLElement>(null);
  const sample = examples[place];

  useEffect(() => {
    if (!scene.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      setPlay(n => n || 1);
    }, { threshold: .42 });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`container ${shared.section}`} id="ukazka" data-pilot-sequence="reading" aria-labelledby="pos-vzorky">
      <h2 className="h2" id="pos-vzorky" data-pilot-enter="heading">Kam dáte novinku?</h2>
      <div className={styles.study} data-pilot-controls="" data-inquiry-clearance="">
        <fieldset className={styles.tabs} data-pilot-enter>
          <legend className="sr-only">Umístění v prodejně</legend>
          {(Object.keys(examples) as PosPlace[]).map(id => (
            <label key={id}>
              <input className="sr-only" type="radio" name="misto" value={id} checked={place === id}
                onChange={() => { setPlace(id); setPlay(n => n + 1); }} />
              <span>{examples[id].label}</span>
            </label>
          ))}
        </fieldset>
        <figure ref={scene} className={styles.scene} data-place={place} data-pilot-enter>
          <div data-playing={play || undefined}>
            <PosPreview key={play} place={place} />
          </div>
          <figcaption>
            <span>Modelová kampaň KLIK</span>
            <button type="button" onClick={() => setPlay(n => n + 1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M10 2 6 6l4 4M6 6h8a7 7 0 1 1-7 9"/>
              </svg>
              {sample.action}
            </button>
          </figcaption>
        </figure>
        <div className={styles.copy} data-pilot-enter>
          <div aria-live="polite">
            {(Object.keys(examples) as PosPlace[]).map(id => (
              <div key={id} hidden={place !== id}>
                <h3>{examples[id].title}</h3>
                <p className={styles.size}>{examples[id].material} · {examples[id].size}</p>
                <p>{examples[id].text}</p>
                <h4>Co nám poslat k nacenění?</h4>
                <p>{examples[id].measure}</p>
              </div>
            ))}
          </div>
          <a className="arrow-link" href="#sada"><LinkLabel arrow="↓">Sestavit sadu pro prodejny</LinkLabel></a>
        </div>
      </div>
    </section>
  );
}
