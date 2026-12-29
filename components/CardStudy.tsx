"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import { RegionalLink } from "@/components/RegionalLink";
import { finishingHref, guideCardDefaults, readFinishing } from "@/lib/finishing-order";
import { FinishingChoice, useFinishingChoice } from "./FinishingChoice";
import { useEffect, useState } from "react";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { cardCount, cardFinishes, cardFormats, cardMm, cardOrder, type CardFinish, type CardSides } from "@/lib/stationery-order";
import { CardPreview } from "./CardPreview";
import { SheetDimensions } from "./SheetFields";
import shared from "./SizeStudy.module.css";
import sheet from "./SheetFields.module.css";
import styles from "./Stationery.module.css";

const finishes = {
  bez: {
    label: "Klasika",
    text: "Vynikne struktura papíru. Na nenatíraný rub snadno dopíšete čas další návštěvy. Hodí se třeba do kadeřnictví nebo ordinace.",
  },
  mat: {
    label: "Mat",
    text: "Matné lamino rozptýlí světlo a chrání tisk při nošení v peněžence. I pod ostrými světly na veletrhu zůstane drobný text dobře čitelný.",
  },
  lesk: {
    label: "Lesk",
    text: "Odlesk přejde přes celou vizitku. Na lesklé fólii vyniknou syté barvy. Hodí se třeba na vizitku cukrárny s fotkou dortu přes celý líc.",
  },
  soft: {
    label: "Soft touch",
    text: "Na pohled mat, pod prsty jemný samet. Rozdíl nejlépe poznáte v ruce. V Opavě si můžete po domluvě oba povrchy osahat.",
  },
  lak: {
    label: "UV lak",
    text: "Posuňte světlo přes vizitku. Leskne se jen logo a slunce, zbytek zůstává matný. Stejně můžeme lakem zvýraznit váš monogram nebo jemný vzor.",
  },
} satisfies Record<CardFinish, { label: string; text: string }>;

const sample = {
  width: "90", height: "50", people: "3", perPerson: "100", sides: "2" as CardSides, finish: "lak" as CardFinish,
};

export function CardStudy() {
  const [values, setValues] = useState(sample);
  const [edited, setEdited] = useState(false);
  const { choice, setChoice, remove } = useFinishingChoice();
  const { width, height, people, perPerson, sides, finish } = values;
  const w = cardMm(width), h = cardMm(height);
  const valid = { width: w, height: h, people: cardCount(people), perPerson: cardCount(perPerson) };
  const order = cardOrder(width, height, people, perPerson, sides, finish);
  const href = finishingHref(order, choice);
  const selected = (edited || choice) && href;

  useEffect(() => {
    const finishing = readFinishing(new URLSearchParams(window.location.search), "vizitka");
    if (finishing) setValues(current => ({ ...current, ...guideCardDefaults }));
    setChoice(finishing);
  }, [setChoice]);

  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function update(fields: Partial<typeof values>) {
    setValues(current => ({ ...current, ...fields }));
    setEdited(true);
  }

  function field(key: keyof typeof valid, title: string) {
    const invalid = !valid[key] || (!!order && !href && (key === "width" || key === "height"));
    return (
      <label>{title}
        <input value={values[key]} inputMode="numeric" autoComplete="off"
          aria-invalid={invalid || undefined} aria-describedby={invalid ? "vizitky-stav" : undefined}
          onFocus={e => e.currentTarget.select()} onChange={e => update({ [key]: e.target.value })} />
      </label>
    );
  }

  return (
    <section id="vizitky" className={`container ${shared.section}`} aria-labelledby="vizitky-title" data-pilot-sequence="reading">
      <h2 className="h2" id="vizitky-title" data-pilot-enter="heading">Jaký povrch na vizitky?</h2>
      <div className={`${shared.layout} ${styles.study}`} data-pilot-controls="" data-inquiry-clearance="">
        <fieldset className={styles.finishes} data-pilot-enter>
          <legend className="sr-only">Povrch vizitky</legend>
          {(Object.keys(finishes) as CardFinish[]).map(id => (
            <label key={id}>
              <input type="radio" name="uprava" className="sr-only" value={id} checked={finish === id}
                onChange={() => update({ finish: id })} />
              <span>{finishes[id].label}</span>
            </label>
          ))}
        </fieldset>
        <CardPreview w={w} h={h} finish={finish} sides={sides} />
        <div className={styles.tip} data-pilot-enter aria-live="polite">
          <h3>{cardFinishes[finish]}</h3>
          <p>{finishes[finish].text}</p>
        </div>
        <div className={styles.order}>
          <div className={`${shared.fields} ${sheet.fields}`} data-pilot-enter>
            <FinishingChoice choice={choice} remove={remove}
              hint="Doplňte počet osob a kusů na osobu. Vyberte si povrch i počet potištěných stran." />
            <p>Rozměr vizitky v mm</p>
            <SheetDimensions values={values} update={update} w={w} h={h} field={field} formats={cardFormats} legend="Rozměr vizitky" />
            <fieldset className={styles.sides}>
              <legend className="sr-only">Potištěné strany</legend>
              {(["1", "2"] as const).map(id => (
                <label key={id}>
                  <input type="radio" name="strany" value={id} checked={sides === id}
                    onChange={() => update({ sides: id })} />
                  {id === "1" ? "Jednostranně" : "Oboustranně"}
                </label>
              ))}
            </fieldset>
            <div className={`${shared.pair} ${sheet.quantities}`}>
              {field("people", "Počet osob")}
              {field("perPerson", "Kusů na osobu")}
            </div>
          </div>
          <div className={shared.result} data-pilot-enter>
            <div id="vizitky-stav" aria-live="polite" aria-atomic="true">
              {order && !href ? <p>Zvětšete vizitku tak, aby kolem QR kódu zbylo místo na ořez.</p> : order ? <>
                <h3>Celkem {order.total.toLocaleString("cs-CZ")} ks</h3>
                <p>{cardFinishes[finish]} · {sides === "1" ? "jednostranný" : "oboustranný"} tisk na pevném papíru.</p>
              </> : <p>{!w || !h ? "Oba rozměry zadejte v celých milimetrech od 1 do 99 999."
                : "Počet osob i kusů na osobu musí být celé číslo od 1 do 999 999."}</p>}
            </div>
            {href ? <RegionalLink className="btn btn--solid btn--lg" href={href} prefetch={false}>Nacenit vizitky</RegionalLink>
              : <CorrectInquiry sectionId="vizitky" describedBy="vizitky-stav" />}
          </div>
        </div>
      </div>
    </section>
  );
}
