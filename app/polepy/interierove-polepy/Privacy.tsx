"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import hub from "@/components/ServiceHub.module.css";
import type { InteriorWrap } from "@/lib/interior-wrap";
import s from "./Interior.module.css";

type Film = InteriorWrap["film"];
export const films = {
  mlecna: { short: "Mléčná", name: "Mléčná fólie", copy: "Souvislá fólie rozostří pohled na obličeje i na stůl. Siluety blízko skla mohou zůstat viditelné." },
  pruhy: { short: "Pásy", name: "Čiré pásy", copy: "Mezi pruhy mléčné fólie zůstávají čiré průhledy. Zkuste, co uvidíte v úrovni očí sedícího člověka." },
  motiv: { short: "Motiv", name: "Řezaný motiv", copy: "Z mléčné fólie vyřežeme třeba znak firmy. V mezerách je do místnosti pořád vidět." },
};

export function Privacy({ film, choose }: { film: Film; choose: (next: Film) => void }) {
  const [size, setSize] = useState(40);
  const [clear, setClear] = useState(false);
  return (
    <section id="soukromi" className={hub.caseStudy} aria-labelledby="sklo-nadpis" data-pilot-sequence="reading"
      data-inquiry-clearance="" data-pilot-controls="">
      <div className={`container ${hub.caseGrid} ${s.privacy}`}>
        <h2 className="h2" id="sklo-nadpis" data-pilot-enter="heading">Co bude vidět z chodby?</h2>
        <div className={s.sample}>
          <div className={s.meeting} data-pilot-enter>
            <div className={s.glazing} data-clear={clear} data-pattern={film}
              style={{ "--margin": (100 - size) / 2 + "%" } as CSSProperties}>
              <Image src="/images/interierove-polepy/sklo.webp" width={1254} height={1254} unoptimized
                alt="Vizualizace pohledu přes skleněnou příčku na dva lidi sedící u stolu v zasedačce." />
              <div className={s.pane}><div className={s.band}><div className={s.diffusion} /></div></div>
            </div>
          </div>
          <div data-pilot-enter>
            <label htmlFor="vyska-pasu" className={s.height}>Výška pásu <strong>{size} % skla</strong></label>
            <input id="vyska-pasu" className={s.range} type="range" min="20" max="100" step="5" value={size}
              aria-valuetext={`${size} procent výšky skla`}
              onChange={event => { setClear(false); setSize(event.target.valueAsNumber); }} />
          </div>
        </div>
        <div className={s.options}>
          <div className={s.pills} role="group" aria-label="Vzhled skleněné příčky" data-pilot-enter>
            {(Object.keys(films) as Film[]).map(key => (
              <button type="button" key={key} aria-label={films[key].name} aria-pressed={!clear && key === film}
                onClick={() => { setClear(false); choose(key); }}>
                <span className={s.fullName}>{films[key].name}</span>
                <span className={s.shortName}>{films[key].short}</span>
              </button>
            ))}
            <button type="button" aria-pressed={clear} onClick={() => setClear(true)}>Bez fólie</button>
          </div>
          <div data-pilot-enter>
            <p aria-live="polite">{clear ? "Přes čiré sklo vidíte i na stůl. Vyberte fólii a zkuste změnit výšku pásu." : films[film].copy}</p>
          </div>
          <p data-pilot-enter>Výsledek závisí na světle a vzdálenosti od skla. Při zaměření ověříme, kam má pás sahat při pohledu ze židle i vestoje.</p>
          <div data-pilot-enter>
            <a href="#zadani" className="arrow-link" onClick={() => { setClear(false); choose(film); }}>
              <LinkLabel arrow="↓">{clear ? "Vybrat polep skla" : "Zadat rozměry pro tuto fólii"}</LinkLabel>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
