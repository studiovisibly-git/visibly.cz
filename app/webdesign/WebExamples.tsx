"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import s from "./WebExamples.module.css";

const work = [
  {
    name: "LineaLux", type: "Dočasná vizitka", src: "/images/webdesign/linealux.webp",
    alt: "Vizitka LineaLux s bílým monogramem přes fotografii osvětlené ložnice",
    text: "Než byl hotový celý web, potřeboval brněnský showroom přivést lidi ke dveřím. Na dočasnou vizitku stačil jeden výrazný interiér a pozvání k návštěvě.",
    href: "https://linealux.webflow.io/", label: "Otevřít vizitku", detail: "/realizace/linealux",
  },
  {
    name: "Smart Phoenix", type: "Rozsáhlý firemní web", src: "/images/webdesign/smartphoenix.webp",
    alt: "Výběr mezi fotovoltaikou a tepelným čerpadlem na stránce Smart Phoenix",
    text: "Zájemce o solární panely řeší jiné otázky než majitel domu, který vybírá čerpadlo. Na jednom z našich starších webů má každý obor vlastní cestu od výběru až ke kalkulaci.",
    href: "https://www.smartphoenix.cz/", label: "Otevřít web",
  },
  {
    name: "Monika a Petr", type: "Svatební letenka", src: "/images/webdesign/letenka.webp",
    alt: "Svatební web ve stylu letenky s časem nástupu a odletu vedle fotografie páru při západu slunce",
    text: "Místo začátku obřadu čas odletu. Místo programu letový plán. Na svatebním webu Moniky a Petra se hosté z letenky jedním klepnutím dostanou k navigaci na místo.",
    href: "https://monikaapetr.webflow.io/", label: "Prohlédnout letenku",
  },
  {
    name: "Roofvolt", type: "Střechy a výškové práce", src: "/images/webdesign/roofvolt.webp",
    alt: "Žlutobílý úvod opavské firmy Roofvolt s pohledem na práci na střeše",
    text: "Když vám zatéká do domu, hledáte telefon. Když plánujete novou střechu, chcete vidět práci firmy. Na starším webu opavského Roofvoltu máte obojí hned nahoře.",
    href: "https://www.roofvolt.cz/", label: "Otevřít web",
  },
  {
    name: "Jirdos", type: "Objednání obhlídky", src: "/images/webdesign/jirdos.webp",
    alt: "Úvod webu Jirdos s techniky u okna a tlačítkem pro domluvení obhlídky",
    text: "Táhne vám oknem. Jak poznáte, jestli potřebuje seřídit, nebo vyměnit těsnění? U téhle starší realizace zveme zákazníka rovnou na obhlídku. Příčinu zjistí technik na místě.",
    href: "https://www.jirdos.cz/", label: "Otevřít web",
  },
  {
    name: "ReformLab", type: "Web a značení studia", src: "/images/realizace-reformlab-hero-optimized.jpg",
    alt: "Web studia ReformLab na notebooku před prosklenou stěnou pilates studia",
    text: "První lekci pilates si vyberete na webu. Cestou brněnskou pasáží pak hledáte správný vchod. Stejnou značku jsme ze stránek přenesli na sklo, dveře i dárkové poukazy.",
    href: "/realizace/reformlab", label: "Prohlédnout realizaci",
  },
];

export function WebExamples() {
  const [selected, select] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  return (
    <section className={`container ${hub.handover}`} data-pilot-sequence="reading" id="realizace">
      <SectionHead title="Od webové vizitky po svatební letenku" />
      <div className={s.gallery} data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
        <div className={s.choices} role="group" aria-label="Vybrat realizaci">
          {work.map(({ name, type }, i) => (
            <button type="button" key={name} data-project={name} aria-pressed={i === selected}
              aria-controls="ukazka" onClick={() => select(i)}>
              <span>{name}</span><small>{type}</small><span className={s.arrow} aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <div className={s.study} id="ukazka">
          <div className={s.shots}
            onTouchStart={e => {
              const touch = e.touches[0];
              start.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchEnd={e => {
              if (!start.current || e.touches.length) return;
              const dx = e.changedTouches[0].clientX - start.current.x;
              const dy = e.changedTouches[0].clientY - start.current.y;
              start.current = null;
              if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) select((selected - Math.sign(dx) + work.length) % work.length);
            }}>
            {work.map(({ name, src, alt }, i) => (
              <img key={name} src={src} width={1440} height={940} loading="lazy"
                aria-hidden={i !== selected} alt={alt} draggable="false" />
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            {work.map(({ name, text, label, href, detail }, i) => (
              <div key={name} hidden={i !== selected} className={s.story}>
                <p>{text}</p>
                <div className={hub.actions}>
                  {href.startsWith("/") ?
                    <Link href={href} className="arrow-link"><LinkLabel>{label}</LinkLabel></Link> :
                    <a href={href} target="_blank" rel="noopener noreferrer" className="arrow-link" aria-label={`${label} · ${name}`}>
                      <LinkLabel>{label}</LinkLabel>
                    </a>}
                  {detail && <Link href={detail} className="arrow-link"><LinkLabel>Celá realizace</LinkLabel></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
