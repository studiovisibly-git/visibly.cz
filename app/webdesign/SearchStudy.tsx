"use client";

import { useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { StudyButtons } from "./StudyButtons";
import s from "./WebDetail.module.css";

const examples = [
  {
    label: "Krátký dotaz",
    query: "„Štěpkování Opava“",
    detail: "Kdo zná název služby, hledá firmu v okolí. Na webu PS GREEN hned zjistí, že parta vyjíždí z Opavy, a uvidí štěpkovač přímo v akci.",
  },
  {
    label: "Otázka pro AI",
    query: "„Co s větvemi po kácení na zahradě v Opavě?“",
    detail: "Zákazník ani nemusí znát slovo štěpkování. Proto jsme na web napsali, co se stane s větvemi. PS GREEN je na místě zpracuje a štěpku vám nechá na zahradě, nebo ji odveze.",
  },
];

export function SearchStudy() {
  const [active, select] = useState(0);
  return (
    <div className={s.example} data-pilot-enter data-inquiry-clearance="">
      <img src="/images/webdesign/psgreen-ukazka.webp" width="1142" height="784" loading="lazy"
        alt="Štěpkovač GreenMech při práci u zákazníka na webu PS GREEN" />
      <div>
        <h3>Příklad z webu PS GREEN</h3>
        <StudyButtons label="Příklady dotazů zákazníků" options={examples.map(e => e.label)} active={active} onSelect={select} />
        <div className={s.answers} aria-live="polite" aria-atomic="true">
          {examples.map(({ query, detail }, i) => (
            <div key={query} aria-hidden={i !== active}>
              <strong>{query}</strong>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <a className="arrow-link" href="https://www.psgreen.cz/#technika" target="_blank" rel="noopener noreferrer">
          <LinkLabel>Štěpkování na webu PS GREEN</LinkLabel>
        </a>
      </div>
    </div>
  );
}
