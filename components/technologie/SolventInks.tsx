"use client";

import { useEffect, useState } from "react";

const groups = [
  {
    key: "zaklad",
    label: "Čtyři základní barvy",
    text: "Soutisk azurové, purpurové, žluté a černé tvoří základ barevné fotografie i grafiky.",
    inks: [["C", "Azurová"], ["M", "Purpurová"], ["Y", "Žlutá"], ["K", "Černá"]],
  },
  {
    key: "jemne",
    label: "Tři světlé odstíny",
    text: "Světlá azurová, purpurová a černá zjemňují přechody. Rozdíl oceníte u pleti, oblohy a šedých tónů na fotografii.",
    inks: [["Lc", "Světlá azurová"], ["Lm", "Světlá purpurová"], ["Lk", "Světlá černá"]],
  },
  {
    key: "syte",
    label: "Dvě syté barvy",
    text: "Oranžová a červená rozšiřují rozsah pro výrazné odstíny značky. Pro firemní odstín připravíme vzorek podle kódu Pantone nebo hodnot CMYK.",
    inks: [["Or", "Oranžová"], ["Rd", "Červená"]],
  },
] as const;

export function SolventInks() {
  const [selected, select] = useState<(typeof groups)[number]["key"] | null>(null);
  useEffect(() => { select("zaklad"); }, []);

  return (
    <section className="tech-section tech-frame solvent-inks" id="barvy" data-pilot-sequence aria-labelledby="ink-title">
      <header className="tech-heading">
        <h2 id="ink-title" data-pilot-enter="heading">Co umí devět inkoustů?</h2>
        <p data-pilot-enter>Světlé inkousty zjemní přechody na fotografii. Oranžová a červená pomohou trefit odstín loga.</p>
      </header>
      <div className="solvent-ink-desk" data-pilot-controls data-selected={selected ?? undefined}>
        <ol className="solvent-ink-strip" data-pilot-sequence aria-label="Devět inkoustů Epson UltraChrome GS3">
          {groups.flatMap(group => group.inks.map(([abbr, full]) => (
            <li key={abbr} data-ink={group.key} data-pilot-enter="circle"
              className={`solvent-chip s-${group.key === "syte" ? abbr[0].toLowerCase() : abbr.toLowerCase()}${selected === group.key ? " is-current" : ""}`}>
              <abbr title={full}>{abbr}</abbr>
            </li>
          )))}
        </ol>
        <div className="solvent-ink-controls" data-pilot-enter aria-label="Zvýraznění skupiny inkoustů" role="group" hidden={selected === null}>
          {groups.map(group => (
            <button key={group.key} type="button" aria-controls="ink-notes" aria-pressed={group.key === selected} onClick={() => select(group.key)}>
              {group.label}
            </button>
          ))}
        </div>
        <div className="solvent-ink-notes" id="ink-notes" data-pilot-enter aria-live="polite">
          {groups.map(group => (
            <div key={group.key} data-note={group.key} hidden={selected !== null && group.key !== selected}>
              <h3>{group.label}</h3><p>{group.text}</p>
            </div>
          ))}
        </div>
        <p className="solvent-ink-caption" data-pilot-enter>Barvy na obrazovce jsou orientační. Nátisk připravíme na zvoleném materiálu.</p>
      </div>
    </section>
  );
}
