"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { finishingHref, readFinishing } from "@/lib/finishing-order";
import { FinishingChoice, useFinishingChoice } from "./FinishingChoice";
import { useEffect, useRef, useState } from "react";
import {
  maxPosterItems, posterBatch, posterCount, posterFormats, posterItem, posterMm, posterPaperHref,
  posterPapers, readPosterSize, type PosterPaper, type PosterValues,
} from "@/lib/poster-order";
import { readPosterFormat } from "@/lib/poster-resolution";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { SheetFields } from "./SheetFields";
import { PaperChoice, type PaperView } from "./PaperChoice";
import { LinkLabel } from "./LinkLabel";
import shared from "./SizeStudy.module.css";
import styles from "./Posters.module.css";

const papers: PaperView<PosterPaper>[] = [
  {
    id: "vylep", label: "Na výlep", src: "/images/plakaty/papir-vylep.webp",
    alt: "Fotografie trumpety na tenkém plakátovém papíru ve stohu",
    title: "Levnější papír na výlep",
    text: "Na pár týdnů před koncertem, plesem nebo zápasem obvykle stačí běžný plakátový papír. Máte od výlepové služby předepsaný formát nebo gramáž? Pošlete nám její pokyny.",
  },
  {
    id: "matny", label: "Matný", src: "/images/plakaty/papir-matny.webp",
    alt: "Detail stejné fotografie na silnějším matném papíru bez lesklého odrazu",
    title: "Pevnější matný papír do výlohy",
    text: "Matný povrch méně odráží světlo. V programu kina tak lidé snáz přečtou i časy promítání sázené drobným písmem. Silnější papír navíc lépe drží tvar v závěsných lištách.",
  },
  {
    id: "foto", label: "Fotopapír", src: "/images/plakaty/papir-foto.webp",
    alt: "Odraz světla na lesklém fotopapíru s detailem zlaté trumpety",
    title: "Fotopapír pro snímky zblízka",
    text: "Na lesklém fotopapíru vyniknou syté barvy i jemné přechody ve stínech. Hodí se na výstavní fotografii i na velký portrét z vašeho vlastního snímku.",
  },
];

function PosterScale({ w, h }: { w: number; h: number }) {
  // Standardní formáty ve stejné scéně 3 × 2,25 m. U atypů oddálíme i postavu a její kótu.
  const scale = Math.min(1, 1500 / w, 1640 / h);
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.person} style={{ height: 100 * 1750 * scale / 2250 + "%" }}>
        <svg viewBox="0 0 96 175" fill="currentColor" focusable="false">
          <path d="M37 18C32 9 37 0 45 0q9 0 10 10l2 4-2 1-1 6-5 1-1 6-12-2Z"/>
          <path d="M40 1c-10 3-6 10-13 13C20 17 17 12 12 19c9-4 12 6 22 0l6-6Z"/>
          <path d="M33 25l2-4 16 4 1 4c11 12 5 20 4 32l11 29-8 7-5-3-26 6-12-5c8-16 13-27 12-36-3-18 0-28 5-34Z"/>
          <path d="M31 84l22 4-9 37-30 36-8-6 23-39Zm12 5 13-4 9 38 14 42-10 3-20-42-9-24Z" />
          <path d="M8 152l7 6-3 6c-1 4 4 8 2 11H9l-9-15Zm61 12 9-2 4 5c4 3 11 2 12 6l-1 2H69Z"/>
          <path d="m47 33 12 26 15 11 3 6-3 1-5-4-18-9-10-24Z"/>
          <path d="M10 73c6-11 20-40 29-41 4 4 1 26 0 40" fill="none" stroke="#264fde" strokeWidth="2.5"/>
          <path fill="#264fde" d="m6 70 35-5 4 30-34 5Z"/>
          <circle fill="#fff3dc" cx="26" cy="82" r="9" />
          <circle fill="#264fde" cx="26" cy="82" r="3" />
        </svg>
        {scale > .35 && <span className={styles.ruler}>175 cm</span>}
      </div>
      {w && h ? (
        <div className={styles.sheet} style={{ width: w * scale / 30 + "%", height: h * scale / 22.5 + "%" }}>
          <svg viewBox="0 0 200 280" preserveAspectRatio="xMaxYMax meet" focusable="false">
            <rect width="200" height="280" fill="#ff5118" />
            <g transform="translate(137 227)">
              <circle r="126" fill="#151416" />
              {Array.from({ length: 14 }, (_, i) =>
                <circle key={i} r={53 + i * 5} fill="none" stroke="#fff0d4" strokeWidth="1.2" />)}
              <circle r="42" fill="#fff0d4" />
              <circle r="7" fill="#151416" />
            </g>
          </svg>
          <svg viewBox="0 0 200 280" preserveAspectRatio="xMinYMin meet" focusable="false">
            <path fill="#151416" fillRule="evenodd" d="M34 10h17v63c0 26-41 26-41 0V58h16v13a4 4 0 0 0 8 0ZM66 10h24l12 80H84l-2-14H71l-1 14H53Zm11 18-4 34h8Zm27-18h40v15l-22 49h22v16h-41V75l22-49h-21Zm46 0h40v15l-22 49h22v16h-41V75l22-49h-21Z" />
            <text x="10" y="112" fontWeight="700" fontSize="19" fill="#151416">OPAVA</text>
          </svg>
        </div>
      ) : null}
    </div>
  );
}

function itemLabel(item: NonNullable<ReturnType<typeof posterItem>>) {
  const alternate = item.compare ? " nebo " + item.compare.toLocaleString("cs-CZ") : "";
  return `${item.size} · ${item.count.toLocaleString("cs-CZ")}${alternate} ks`;
}

export function PosterStudy({ label }: { label: string }) {
  const [rows, setRows] = useState<PosterValues[]>([{ width: "420", height: "594", pieces: "1", compare: "" }]);
  const [active, setActive] = useState(0);
  const [edited, setEdited] = useState(false);
  const editor = useRef<HTMLParagraphElement>(null);
  const { choice, setChoice, remove } = useFinishingChoice();
  const values = rows[active];
  const { width, height, pieces, compare, paper } = values;
  const items = rows.map(posterItem);
  const order = items[active];
  const batch = posterBatch(items);
  const w = posterMm(width), h = posterMm(height);
  const count = posterCount(pieces);
  const other = posterCount(compare);
  const multiple = rows.length > 1;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setChoice(readFinishing(params, "plakat"));
    const size = readPosterSize(params);
    const selection = readPosterFormat(params);
    if (size) {
      setRows([size]);
    } else if (selection) {
      const [a, b] = posterFormats[selection.format];
      const [w, h] = selection.landscape ? [b, a] : [a, b];
      setRows([{ width: String(w), height: String(h), pieces: "1", compare: "" }]);
    } else return;
    setEdited(true);
  }, [setChoice]);

  // QR kód musí mít místo na každém plakátu. Do poptávky předáváme celý výběr najednou.
  const problem = items.findIndex(item => !finishingHref(item, choice));
  const href = batch && problem < 0 ? finishingHref({ ...batch.items[0], href: batch.href }, choice) : undefined;
  const selected = edited || choice ? href : paper && posterPaperHref(paper);
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function update(fields: Partial<PosterValues>) {
    setRows(rows.map((row, i) => i === active ? { ...row, ...fields } : row));
    if (!("paper" in fields)) setEdited(true);
  }

  function edit(index: number) {
    setActive(index);
    requestAnimationFrame(() => {
      editor.current?.focus({ preventScroll: true });
      editor.current?.scrollIntoView({ block: "nearest" });
    });
  }

  function add() {
    // Výchozí dvojice odpovídá příkladu na stránce. Další položka nabízí dosud nepoužitý rozměr.
    const options = ["B1", "A2", ...Object.keys(posterFormats)] as (keyof typeof posterFormats)[];
    const next = options.find(name => !items.some(item => item?.format === name));
    const [a, b] = posterFormats[next ?? "A2"];
    setRows([...rows, { width: String(a), height: String(b), pieces: "1", compare: "", paper }]);
    setEdited(true);
    edit(rows.length);
  }

  function discard(index: number) {
    setRows(rows.filter((_, i) => i !== index));
    edit(index < active ? active - 1 : Math.min(active, rows.length - 2));
  }

  return (
    <>
      <PaperChoice papers={papers} initial="foto" target="#formaty" onSelect={paper => update({ paper })}
        intro="Porovnejte si tři povrchy na stejném motivu. Všimněte si hlavně odlesků na tmavém pozadí.">
        <Link className="arrow-link" href="/tisk/billboardy-a-citylighty"><LinkLabel>Tisk do prosvětlených rámů</LinkLabel></Link>
      </PaperChoice>
      <section id="formaty" className={`container ${shared.section}`} aria-labelledby="formaty-title" data-pilot-sequence="reading">
        <h2 className="h2" id="formaty-title" data-pilot-enter="heading">Jak velký bude váš plakát?</h2>
        <div className={shared.layout} data-pilot-controls="" data-inquiry-clearance="">
          <div className={shared.fields} data-pilot-enter>
            <FinishingChoice choice={choice} remove={remove} hint={multiple ? "QR kód použijeme na všech formátech." : undefined} />
            <p ref={editor} tabIndex={-1} className={styles.editing}>
              {multiple ? `Upravujete formát ${active + 1} z ${rows.length}` : "Vyberte formát nebo zadejte vlastní rozměry."}
            </p>
            <SheetFields values={values} update={update} w={w} h={h} count={count} other={other}
              formats={posterFormats} legend="Formát plakátu" status="plakat-stav" sizeError={!!order && problem === active}
              paper={paper} papers={posterPapers} onSelect={paper => update({ paper })} />
            {multiple && (
              <ol className={styles.items} aria-label="Plakáty v poptávce">
                {items.map((item, i) => (
                  <li key={i}>
                    <button type="button" className={styles.edit} aria-pressed={i === active} onClick={() => edit(i)}>
                      <span>
                        {i + 1}. {item ? itemLabel(item) : "Doplňte zadání"}
                        <small>{item?.paper ? posterPapers[item.paper] : "Papír nechám na vás"}</small>
                      </span>
                      <span className="link-label">Upravit</span>
                    </button>
                    <button type="button" className={styles.discard} aria-label={`Odebrat ${i + 1}. formát`} onClick={() => discard(i)}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M4 4l12 12M4 16 16 4" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ol>
            )}
            {rows.length < maxPosterItems ? (
              <button type="button" className={styles.add} onClick={add} disabled={!href}>
                <span aria-hidden="true">+</span>
                <span className="link-label">Přidat další formát</span>
              </button>
            ) : <p>Další formáty nám připište do poptávky.</p>}
          </div>

          <figure className={`${shared.diagram} ${styles.preview}`} data-pilot-enter>
            <PosterScale w={w} h={h} />
            <figcaption>{w && h ? `Plakát ${w} × ${h} mm · Postava 175 cm` : "Doplňte oba rozměry plakátu."}</figcaption>
          </figure>

          <div className={shared.result} data-pilot-enter>
            <div id="plakat-stav" aria-live="polite" aria-atomic="true">
              {problem >= 0 && problem !== active ? <p>Zkontrolujte zadání u {problem + 1}. formátu.</p>
              : order && !href ? <p>Zvětšete plakát tak, aby kolem QR kódu zbylo místo na ořez.</p>
              : order && batch ? <>
                <h3>{multiple ? batch.total ? `Celkem ${batch.total.toLocaleString("cs-CZ")} ks` : "Porovnání nákladů"
                  : itemLabel(order)}</h3>
                <p>{batch.items.some(item => Math.min(item.w, item.h) > 1600)
                  ? "U velkých plakátů ověříme, jestli je na vybraný papír vytiskneme v jednom kuse."
                  : !batch.total ? "U formátů se dvěma počty kusů naceníme obě možnosti zvlášť."
                  : multiple ? "Všechny formáty pošlete najednou. V poptávce doplníte termín a místo předání."
                  : "Chcete porovnat ceny? Zadejte i druhý počet kusů. Každou variantu naceníme zvlášť."}</p>
              </> : <p>{!w || !h ? "Oba rozměry zadejte v celých milimetrech od 1 do 99 999."
                : count && count === other ? "Pro porovnání zadejte dvě různá množství nebo druhé pole nechte prázdné."
                : "Zadejte celý počet kusů od 1 do 999 999. Druhé množství je volitelné."}</p>}
            </div>
            {href ? <RegionalLink className="btn btn--solid btn--lg" href={href} prefetch={false}>{label}</RegionalLink>
              : problem >= 0 && problem !== active
              ? <button type="button" className="btn btn--solid btn--lg" onClick={() => edit(problem)}>Opravit {problem + 1}. formát</button>
              : <CorrectInquiry sectionId="formaty" describedBy="plakat-stav" />}
          </div>
        </div>
      </section>
    </>
  );
}
