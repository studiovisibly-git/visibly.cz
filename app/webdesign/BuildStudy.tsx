"use client";

import { usePreviewSequence } from "./usePreviewSequence";
import { StudyButtons } from "./StudyButtons";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import s from "./BuildStudy.module.css";

const stages = [
  { title: "Rozvržení", text: "Hledáte partu na sádrokartony. Nejdřív vás zajímá, co přesně dělá a odkud přijede. Proto jsou obě informace na první obrazovce, hned vedle poptávky." },
  { title: "Grafika", text: "Na běžné fotce hotové kanceláře vidíte bílý strop. V řezu místností můžete ukázat i to, co po montáži zmizí. Modrá konstrukce nad kazetami má stejnou barvu jako logo." },
  { title: "Hotový web", text: "Na telefonu jsme nechali kontakt i tlačítko pro poptávku nahoře. Rozcestník služeb se schová do menu a ukázka stropu se přesune pod text." },
];

function Layout() {
  return (
    <svg viewBox="0 0 1440 940" fill="none" stroke="#262626" strokeWidth="2" aria-hidden="true">
      <path d="M0 126H1440M0 742H1440M72 180V697M1368 180V697" strokeDasharray="8 8" />
      <path strokeWidth="13" d="M72 44h180M1130 44h94m24 0h120M72 80h180M742 90h50m44 0h30m41 0h80m45 0h38m41 0h42" />
      <rect x="1200" y="68" width="168" height="46" rx="8" />
      <path strokeWidth="49" d="M72 267h485M72 345h370M72 425h290" />
      <path strokeWidth="13" d="M72 191h174M72 500h419M72 528h465M72 556h358M72 668h258M249 613h156M72 813h162" />
      <path strokeWidth="35" d="M72 863h380" />
      <rect x="72" y="587" width="155" height="50" rx="5" />
      <path d="M660 180H1368V660H660ZM660 180l708 480m0-480L660 660" />
    </svg>
  );
}

const progression = [[1, 1250], [2, 2750]] as const;

export function BuildStudy() {
  const { preview, current: stage, select, controls, manual } = usePreviewSequence<number>(0, progression);
  return (
    <section className={`container ${hub.handover}`} data-pilot-sequence="reading" id="staveris">
      <SectionHead title="Jak vzniká web pro řemeslníky" />
      <div className={s.study} {...controls} data-pilot-enter data-inquiry-clearance="">
        <div className={s.preview} ref={preview} data-stage={stage} data-pilot-mask="">
          <Layout />
          <img className={s.design} src="/images/webdesign/staveris-desktop.webp" width="1440" height="940"
            alt="Návrh webu Staveris s řezem místnosti a podhledem" loading="lazy" aria-hidden={stage === 0} />
          <img className={s.phone} src="/images/webdesign/staveris-mobil.webp" width="390" height="844"
            alt="Na telefonu má Staveris poptávku nahoře vedle loga" loading="lazy" aria-hidden={stage !== 2} />
        </div>
        <div>
          <h3>Staveris · Opava</h3>
          <StudyButtons label="Od rozvržení k hotovému webu" options={stages.map(s => s.title)} active={stage} onSelect={select} />
          <div aria-live={manual ? "polite" : "off"} className={s.description}>
            {stages.map(({ title, text }, i) => <p key={title} aria-hidden={stage !== i}>{text}</p>)}
          </div>
          <a className="arrow-link" href="https://staveris.cz/" target="_blank" rel="noopener noreferrer">
            <LinkLabel>Otevřít web Staveris</LinkLabel>
          </a>
        </div>
      </div>
    </section>
  );
}
