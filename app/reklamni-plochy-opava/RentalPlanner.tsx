"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { rentalPeriod, rentalUrl, type RentalExtra } from "@/lib/rental-order";
import type { LinkItem } from "@/lib/types";
import s from "./Rental.module.css";

const services = [
  { id: "navrh", label: "Grafický návrh", text: "Z loga, fotky a textu připravíme návrh ke schválení." },
  { id: "tisk", label: "Tisk reklamy", text: "Grafiku zkontrolujeme a vytiskneme na rozměr plochy." },
  { id: "instalace", label: "Instalace", text: "Reklamu upevníme a výsledek vám vyfotíme." },
] as const;

const stadium = "https://www.google.com/maps/search/?api=1&query=Zimn%C3%AD+stadion+Opava";

// Nabízíme souvislé období včetně přelomu roku. Obsazenost ověřuje studio.
function monthAt(start: number, offset: number) {
  const index = start + offset;
  return `${Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, "0")}`;
}

export function RentalPlanner({ inquiry }: { inquiry: LinkItem }) {
  const [start, setStart] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [extras, setExtras] = useState<RentalExtra[]>([]);
  useEffect(() => {
    // Měsíce se posouvají i na staticky sestavené stránce.
    const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" }).format(new Date());
    const [year, month] = today.split("-").map(Number);
    setStart(year * 12 + month - 1);
  }, []);

  const href = rentalUrl({ from, to, extras });
  const selected = href !== inquiry.href;
  useEffect(() => selected ? registerProductInquiry(href) : undefined, [selected, href]);

  function choose(month: string) {
    if (!from || to || month < from) {
      setFrom(month);
      setTo("");
    } else if (month === from) {
      setFrom("");
    } else {
      setTo(month);
    }
  }

  return (
    <div className={s.planner} data-pilot-controls="">
      <div data-pilot-enter>
        <div className={s.period}>
          <h3 id="obdobi">Období pronájmu</h3>
          <div>
            <button type="button" aria-label="Předchozích 12 měsíců" disabled={offset === 0} onClick={() => setOffset(offset - 12)}>←</button>
            <button type="button" aria-label="Dalších 12 měsíců" onClick={() => setOffset(offset + 12)}>→</button>
          </div>
        </div>
        <p id="vyber-obdobi">Zvolte měsíc. U delší kampaně označte první a poslední.</p>
        <div className={s.months} role="group" aria-labelledby="obdobi" aria-describedby="vyber-obdobi">
          {start !== null && Array.from({ length: 12 }, (_, i) => {
            const month = monthAt(start, offset + i);
            const edge = month === from || month === to;
            const [label, year] = rentalPeriod(month, "").split(" ");
            return (
              <button type="button" key={month} onClick={() => choose(month)}
                aria-pressed={edge || (month > from && month < to)} data-edge={edge || undefined}>
                {label} <small>{year}</small>
              </button>
            );
          })}
        </div>
      </div>
      <div data-pilot-enter>
        <h3 id="doplnky">Co přidat k pronájmu?</h3>
        <p>Služby jsou volitelné. Každou naceníme zvlášť.</p>
        <div className={s.extras} role="group" aria-labelledby="doplnky">
          {services.map(({ id, label, text }) => (
            <label key={id}>
              <input type="checkbox" checked={extras.includes(id)} onChange={event => {
                setExtras(event.target.checked ? [...extras, id] : extras.filter(value => value !== id));
              }} />
              <span>{label}<small>{text}</small></span>
            </label>
          ))}
        </div>
      </div>
      <div className={s.summary} data-pilot-enter data-inline-inquiry="">
        <div>
          <h3 aria-live="polite">Těšínská, Opava{from && ` · ${rentalPeriod(from, to)}`}</h3>
          <p>Ověříme dostupnost a pošleme vám fotky, rozměry a cenu. Výběrem termínu plochu nerezervujete.</p>
          <a className="arrow-link" href={stadium} target="_blank" rel="noopener"><LinkLabel>Okolí zimního stadionu na mapě</LinkLabel></a>
        </div>
        <div className={s.actions}>
          {selected && <button type="button" onClick={() => {
            setFrom(""); setTo(""); setOffset(0); setExtras([]);
          }}>Zrušit výběr</button>}
          <Link className="btn btn--solid btn--lg" href={href}>{inquiry.label}</Link>
        </div>
      </div>
    </div>
  );
}
