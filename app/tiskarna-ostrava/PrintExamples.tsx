"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CoffeePrint } from "@/components/CoffeePrint";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import { splitAgencyHref } from "@/lib/agency-order";
import { ostravaBannerHref } from "@/lib/banner-order";
import { largeFormat } from "@/lib/large-format";
import { withRegion } from "@/lib/region-order";
import journey from "../pro-agentury/PrintJourney.module.css";
import banner from "../tisk/bannery-a-plachty/Planner.module.css";
import s from "./PrintExamples.module.css";

// Stejný převod cm na mm i cílový konfigurátor jako ve výpočtu velkoformátu.
function series(width: string, height: string, count: string, material: "folie" | "papir") {
  const product = largeFormat(width, height, count, material)?.product;
  if (!product) throw new Error("Chybí odkaz na konfigurátor ukázkové série.");
  return withRegion(product.href, "Ostrava", material === "folie" ? "vyloha" : "vylep");
}

const examples = [
  {
    label: "Stavba", title: "Dvě plachty na plot v Porubě",
    text: "Pošlete fotku plotu i s krajními sloupky. Podle nich rozvrhneme oka, aby šly obě plachty rovnoměrně napnout. Zvlášť naceníme dopravu a zavěšení.",
    rows: [["Rozměr jednoho kusu", "3 × 1 m"], ["Plocha obou plachet", "6 m²"], ["Zpevněný lem s oky", "16 m"]],
    href: ostravaBannerHref, action: "Upravit rozměr a uchycení",
    photo: "bannery/plot", art: "plot",
  },
  {
    label: "Prodejny", title: "Nová nabídka do osmi výloh",
    text: "Každá kavárna dostane jednu fólii. Stačí nám seznam poboček s rozměry skel. Před další výměnou pak jen upřesníte, kde se mění formát nebo motiv.",
    rows: [["Fólie na jedno sklo", "90 × 120 cm"], ["Počet kusů", "8"], ["Plocha celé série", "8,64 m²"]],
    href: series("90", "120", "8", "folie"), action: "Upravit sérii fólií",
    photo: "vylohy-ostrava/ulice", art: "sklo",
  },
  {
    label: "Agentura", title: "Dvě verze, dvě adresy",
    text: "Z jednoho PDF vytiskneme čtyři bannery pro Ostravu, z druhého dva pro Opavu. Každou zásilku zabalíme bez našeho loga a na přání přiložíme váš dodací list.",
    rows: [["Banner s oky", "3 × 1 m"], ["Ostrava / Opava", "4 ks / 2 ks"], ["Celkem k tisku", "18 m²"]],
    href: splitAgencyHref, action: "Upravit poptávku pro agenturu",
    photo: "agentury/zasilky", before: "agentury/natisky", art: "baliky",
  },
  {
    label: "Akce", title: "Dvě stě plakátů na výlep",
    text: "Nejdřív si u provozovatele výlepových ploch ověřte formát a den předání. Potřebujete i pár větších plakátů do foyer? V dalším kroku je přidáte ke stejné poptávce.",
    rows: [["Formát A2", "420 × 594 mm"], ["Náklad", "200 ks"], ["Předání", "Ostrava"]],
    href: series("42", "59,4", "200", "papir"), action: "Vybrat papír a další formáty",
    photo: "plakaty/vylep", before: "plakaty/serie", art: "plakaty",
  },
] as const;

type Example = typeof examples[number];

function Fence() {
  return (
    <div className={`${banner.sheet} ${s.sheet}`} data-finish="oka">
      <div className={`${banner.surface} ${s.vinyl}`}>
        <svg viewBox="0 0 900 300" fill="#141414" focusable="false">
          <g fontSize="111" fontWeight="700" letterSpacing="-6">
            <text x="54" y="136">Stavíme</text>
            <text x="54" y="239">v Porubě.</text>
          </g>
          <path d="M529 240V132l148-85 148 85v108h-58v-76l-90-52-90 52v76Z"/>
          <path d="M608 240v-64l69-40 69 40v64h-47v-37l-22-13-22 13v37Z"/>
        </svg>
      </div>
      <div className={banner.eyes}>
        {Array.from({ length: 7 }, (_, i) =>
          <span key={i} data-axis="x" style={{ left: `${100 * i / 6}%` }}><i /><i /></span>)}
        <span data-axis="y" style={{ top: "50%" }}><i /><i /></span>
      </div>
    </div>
  );
}

function Scene({ example }: { example: Example }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!box.current || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .35) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: .35 });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const sizes = "(max-width: 720px) 94vw, (max-width: 880px) 680px, (max-width: 1500px) 55vw, 880px";
  return (
    <div className={`${banner.scene} ${s.scene}`} data-place={example.art} data-start={ready && visible}
      ref={box} aria-hidden="true">
      {"before" in example && <Image fill loading="eager" src={`/images/${example.before}.webp`} alt="" sizes={sizes} />}
      <div className={s.result}>
        {/* Druhý snímek je před animací celý oříznutý. Lazy loading by čekal na jeho odhalení.
            Oba snímky se do DOM vloží teprve při výběru příkladu. */}
        <Image fill loading={"before" in example ? "eager" : "lazy"} src={`/images/${example.photo}.webp`} alt="" sizes={sizes} quality={85}
          onLoad={() => setReady(true)} onError={() => setReady(true)} />
      </div>
      {example.art === "plot" && <Fence />}
      {example.art === "sklo" && <div className={s.glass}><CoffeePrint /></div>}
    </div>
  );
}

export function PrintExamples() {
  const [selected, select] = useState(0);
  const [replay, restart] = useState(0);
  return (
    <section className={`container ${s.examples}`} id="zakazky" data-pilot-sequence="reading">
      <SectionHead title="Od dvou plachet po celou kampaň" circleMotion />
      <div className={journey.story} data-inquiry-clearance="">
        <div data-pilot-controls="">
          <Scene key={`${selected}-${replay}`} example={examples[selected]} />
          <div className={`${journey.controls} ${s.controls}`}>
            <div className={journey.options} role="group" aria-label="Příklady tiskových zakázek">
              {examples.map(({ label }, i) => <button key={label} type="button" aria-pressed={i === selected}
                onClick={() => select(i)}>
                <span aria-hidden="true">0{i + 1}</span> {label}
              </button>)}
            </div>
            <button type="button" className={`${journey.play} ${s.replay}`} aria-label="Přehrát ukázku znovu"
              onClick={() => restart(value => value + 1)}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 3v6h6M3 9a9 9 0 1 1 0 6"/>
              </svg>
            </button>
          </div>
        </div>
        <div className={journey.brief} data-pilot-enter>
          <div className="eyebrow">Příklad zakázky</div>
          <div className={`${journey.frames} ${s.frames}`} aria-live="polite" aria-atomic="true">
            {examples.map(({ label, title, text, rows, href, action }, i) =>
              <div key={label} hidden={i !== selected} aria-hidden={i !== selected}>
                <h3>{title}</h3>
                <p>{text}</p>
                <dl className={journey.breakdown}>
                  {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
                </dl>
                <Link className="btn btn--solid" data-inline-inquiry="" prefetch={false} href={href}>
                  <LinkLabel>{action}</LinkLabel>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
