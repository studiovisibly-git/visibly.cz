"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { MAX_PANE_GROUPS, filmLabels, ostravaWindowInquiry, paneValue, type OstravaFilm, type PaneInput } from "@/lib/storefront";
import { WindowScene } from "./WindowScene";
import s from "./WindowStudy.module.css";

const films = [
  { id: "rezana", text: "Logo a otevírací doba. Mezi písmeny zůstane čisté sklo." },
  { id: "mlecna", text: "Soukromí u okna. Výšku matného pásu zvolíme podle toho, kde lidé sedí." },
  { id: "tistena", text: "Velký motiv přes celé sklo. Krycí fólie schová i záda regálů." },
] as const;

const fields = [
  { key: "width", name: "sirka", label: "Šířka v cm", hint: "120" },
  { key: "height", name: "vyska", label: "Výška v cm", hint: "210" },
  { key: "count", name: "pocet", label: "Počet", hint: "1" },
] as const;
const blank = { width: "", height: "", count: "1" };

export function WindowStudy({ active, chosen, onChoose }: {
  active: boolean; chosen: boolean; onChoose: () => void;
}) {
  const [film, setFilm] = useState<OstravaFilm>("rezana");
  const [panes, setPanes] = useState([{ ...blank, id: 0 }]);
  const nextId = useRef(1);
  const { href, invalid, area, count } = ostravaWindowInquiry(film, panes);

  useEffect(() => {
    if (active && chosen) return registerProductInquiry(href);
  }, [active, chosen, href]);

  function update(id: number, field: keyof PaneInput, value: string) {
    onChoose();
    setPanes(old => old.map(item => item.id === id ? { ...item, [field]: value } : item));
  }

  return (
    <div id="vylohy" hidden={!active} className={s.study}>
      <WindowScene film={film} />
      <div>
        <fieldset className={s.choices}>
          <legend>Kolik má být vidět dovnitř?</legend>
          {films.map(item => (
            <label key={item.id}>
              <input type="radio" name="folie" value={item.id} checked={film === item.id}
                onClick={onChoose} onChange={() => { setFilm(item.id); onChoose(); }} />
              <span>
                <strong>{filmLabels[item.id]}</strong>
                <span>{item.text}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <details className={s.sizes}>
          <summary>{area === null ? "Přidat rozměry skel" : `Plocha skel · ${area} m²`}</summary>
          <p>Každé sklo změřte mezi rámy. Stejné tabule stačí zadat jednou a upravit počet.</p>
          {panes.map((row, i) => (
            <fieldset key={row.id} aria-describedby={invalid.includes(i) ? "chyba-rozmeru" : undefined}>
              <legend className="sr-only">Sklo {i + 1}</legend>
              {fields.map(({ key, name, label, hint }) => (
                <label key={name}>{label}
                  <input name={name} value={row[key]} inputMode={key === "count" ? "numeric" : "decimal"}
                    autoFocus={row.id > 0 && key === "width"} autoComplete="off"
                    aria-invalid={invalid.includes(i) && !paneValue(key, row[key])}
                    onChange={event => update(row.id, key, event.currentTarget.value)}
                    onFocus={event => event.currentTarget.select()} placeholder={hint} />
                </label>
              ))}
              {panes.length > 1 && <button type="button" className={s.remove} aria-label={`Odebrat rozměr ${i+1}`}
                onClick={() => setPanes(previous => previous.filter(item => item.id !== row.id))}>×</button>}
            </fieldset>
          ))}
          <div className={s.edit}>
            {panes.length < MAX_PANE_GROUPS &&
              <button type="button" onClick={() => setPanes([...panes, { ...blank, id: nextId.current++ }])}>+ Další rozměr</button>}
            {(panes.length > 1 || panes[0].width || panes[0].height || panes[0].count !== "1") &&
              <button type="button" onClick={() => setPanes([{ ...blank, id: 0 }])}>Smazat rozměry</button>}
          </div>
          <p aria-live="polite" id="chyba-rozmeru">
            {invalid.length ? "Šířku a výšku zadejte od 1 do 999 cm s nejvýš jedním desetinným místem a počet od 1 do 999 v celých kusech. Zatím předáme jen volbu fólie."
              : area ? `Skla celkem ${count} ks · ${area} m². Plocha samotného polepu může být menší.`
              : "Rozměry neznáte? Pošlete v poptávce fotku výlohy a adresu. Domluvíme zaměření."}
          </p>
        </details>
        <div className={s.inquiry} data-inline-inquiry="">
          <Link prefetch={false} href={href} className="btn btn--solid">
            {invalid.length ? "Poptat bez rozměrů" : "Nacenit polep výlohy"}
          </Link>
          <span aria-live="polite">Do poptávky přeneseme výběr{area ? " i rozměry" : ""}.</span>
        </div>
      </div>
    </div>
  );
}
