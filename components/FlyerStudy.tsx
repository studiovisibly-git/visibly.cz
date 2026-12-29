"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import { RegionalLink } from "@/components/RegionalLink";
import { useEffect, useState } from "react";
import {
  flyerCount, flyerFormats, flyerMm, flyerOrder, flyerPaperHref, flyerPapers,
  type FlyerFold, type FlyerPaper, type FlyerSides,
} from "@/lib/flyer-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { PaperChoice, type PaperView } from "./PaperChoice";
import { SheetFields } from "./SheetFields";
import { FlyerPreview } from "./FlyerPreview";
import shared from "./SizeStudy.module.css";
import styles from "./Flyers.module.css";

const papers: PaperView<FlyerPaper>[] = [
  {
    id: "ofset", label: "Nenatíraný", src: "/images/letaky/ofset.webp",
    alt: "Jemná vlákna nenatíraného papíru v detailu tisku rajčete",
    title: "Levnější papír do schránek",
    text: "Na krátkou akci často stačí lehký nenatíraný papír. Snadno na něj dopíšete třeba termín návštěvy. U oboustranného tisku pohlídáme, aby tmavá fotka nerušila text na druhé straně.",
  },
  {
    id: "matny", label: "Matný", src: "/images/letaky/matny.webp",
    alt: "Hladký matný povrch s jemným rozptýleným světlem",
    title: "Matná křída na ceník",
    text: "Křída je papír s hladkou povrchovou vrstvou. V matném provedení se méně leskne pod světly v prodejně. Hodí se na jídelní lístek, program i ceník s drobným písmem.",
  },
  {
    id: "lesk", label: "Lesklý", src: "/images/letaky/lesk.webp",
    alt: "Světlý odraz okna na sytě červeném tisku na lesklé křídě",
    title: "Lesklá křída pro fotografie",
    text: "Na lesku vyniknou barvy jídel, oblečení i produktové fotky. Má se leták sám udržet ve stojánku? Vybereme tužší papír a u přehybů připravíme rýhy pro čisté složení.",
  },
];

const folds = {
  bez: { title: "Bez skladu", path: "M3 12H41", text: "Krátká pozvánka nebo akční nabídka. Na líc dejte hlavní sdělení, na rub třeba mapku." },
  pul: { title: "Napůl", path: "M3 18 22 5 41 18", text: "Jeden přehyb jako u přání. Po otevření uvidíte celý jídelní lístek nebo program najednou." },
  z: { title: "Do Z", path: "M2 18 15 5 29 18 42 5", text: "Harmonika se rozevírá na obě strany. Hodí se třeba na program festivalu s mapou areálu." },
  c: { title: "Do C", path: "M32 13H10L3 5H41L35 19H6", text: "Užší díl se schová dovnitř. Po otevření obálky se ukáže nabídka, po dalším rozložení celý ceník." },
} satisfies Record<FlyerFold, { title: string; path: string; text: string }>;

export function FlyerStudy({ label }: { label: string }) {
  const [values, setValues] = useState({
    width: "297", height: "210", pieces: "500", compare: "", fold: "z" as FlyerFold, sides: "2" as FlyerSides,
  });
  const [paper, setPaper] = useState<FlyerPaper>();
  const [edited, setEdited] = useState(false);
  useEffect(() => {
    // Návod v Průvodci pracuje s oboustrannou A5 bez přehybu.
    const formats = new URLSearchParams(window.location.search).getAll("format");
    if (formats.length !== 1 || formats[0] !== "A5") return;
    const [w, h] = flyerFormats.A5;
    setValues(current => ({ ...current, width: String(w), height: String(h), fold: "bez" }));
    setEdited(true);
  }, []);
  const { width, height, pieces, compare, fold, sides } = values;
  const w = flyerMm(width), h = flyerMm(height);
  const count = flyerCount(pieces), other = flyerCount(compare);
  const order = flyerOrder(width, height, pieces, compare, paper, sides, fold);
  const selected = edited ? order?.href : paper && flyerPaperHref(paper);

  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function update(fields: Partial<typeof values>) {
    setValues(current => ({ ...current, ...fields }));
    setEdited(true);
  }

  return <>
    <section id="skladani" className={`container ${shared.section}`} aria-labelledby="skladani-title" data-pilot-sequence="reading">
      <h2 className="h2" id="skladani-title" data-pilot-enter="heading">Jak se leták složí?</h2>
      <div className={`${shared.layout} ${styles.study}`} data-pilot-controls="" data-inquiry-clearance="">
        <fieldset className={styles.folds} data-pilot-enter>
          <legend className="sr-only">Způsob skládání</legend>
          {(Object.keys(folds) as FlyerFold[]).map(id => (
            <label key={id}>
              <input type="radio" name="sklad" className="sr-only" value={id} checked={fold === id}
                onChange={() => update({ fold: id })} />
              <span>
                <svg width="44" height="24" viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={folds[id].path} />
                </svg>
                {folds[id].title}
              </span>
            </label>
          ))}
        </fieldset>
        <FlyerPreview w={w} h={h} fold={fold} sides={sides} />
        <p className={styles.tip} data-pilot-enter aria-live="polite">
          {folds[fold].text}
        </p>
        <div className={styles.order}>
          <div id="zadani" className={shared.fields} data-pilot-enter>
            <p>{fold === "bez" ? "Formát letáku" : "Formát před složením"}</p>
            <SheetFields values={values} update={update} w={w} h={h} count={count} other={other}
              formats={flyerFormats} legend="Formát rozloženého letáku" status="letak-stav"
              paper={paper} papers={flyerPapers} onSelect={setPaper}>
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
            </SheetFields>
          </div>
          <div className={shared.result} data-pilot-enter>
            <div id="letak-stav" aria-live="polite" aria-atomic="true">
              {order ? <>
                <h3>{order.format ?? `${w} × ${h} mm`} · {folds[fold].title} · {count.toLocaleString("cs-CZ")}{order.compare && ` a ${other.toLocaleString("cs-CZ")}`} ks</h3>
                <p>{order.compare ? "Obě množství naceníme zvlášť. V poptávce doplníte termín a místo předání."
                  : "Chcete porovnat dvě ceny? Zadejte i druhý počet kusů."}</p>
              </> : <p>{!w || !h ? "Oba rozměry zadejte v celých milimetrech od 1 do 99 999."
                : count && count === other ? "Zadejte dva různé počty nebo druhé pole nechte prázdné."
                : "Zadejte celý počet kusů od 1 do 999 999. Druhé množství je volitelné."}</p>}
            </div>
            {order ? <RegionalLink className="btn btn--solid btn--lg" href={order.href} prefetch={false}>{label}</RegionalLink>
              : <CorrectInquiry sectionId="skladani" describedBy="letak-stav" />}
          </div>
        </div>
      </div>
    </section>
    <PaperChoice papers={papers} initial="ofset" target="#zadani" arrow="↑" onSelect={setPaper}
      intro="Porovnejte si povrch na jednom motivu. Skutečné vzorky si můžete po domluvě prohlédnout u nás v Opavě." />
  </>;
}
