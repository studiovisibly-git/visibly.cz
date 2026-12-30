"use client";

import { CoffeePrint } from "@/components/CoffeePrint";
import { printPurpose } from "@/lib/region-order";
import { readPlotter } from "@/lib/plotter-order";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { finishingHref, guideStickerDefaults, readFinishing, sampleLabelSize } from "@/lib/finishing-order";
import { FinishingChoice, useFinishingChoice } from "./FinishingChoice";
import { useEffect, useState } from "react";
import { labelFromQuery } from "@/lib/label-measure";
import { registerProductInquiry } from "@/lib/product-inquiry";
import {
  maxStickerBreakdown, millimetres, stickerCount, stickerFromQuery, stickerOrder, type StickerShape,
} from "@/lib/sticker-order";
import { LinkLabel } from "./LinkLabel";
import { PrintProof } from "./SizeStudy";
import styles from "./SizeStudy.module.css";
import s from "./Stickers.module.css";

const cuts = [
  { id: "kruh", label: "Kruh" },
  { id: "obdelnik", label: "Obdélník" },
  { id: "obrys", label: "Vlastní obrys" },
] as const;

function HoneyBee() {
  return (
    <g transform="translate(200 200) rotate(26)" stroke="#2b1b10" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="med-jantar">
          <stop stopColor="#9b4916" />
          <stop offset=".38" stopColor="#ffbd37" />
          <stop offset=".75" stopColor="#e9941b" />
          <stop offset="1" stopColor="#763610" />
        </linearGradient>
        <radialGradient id="med-hrud" cx=".4" cy=".35" r=".65">
          <stop stopColor="#57321b" />
          <stop offset=".64" stopColor="#301c0e" />
          <stop offset="1" stopColor="#db8e26" />
        </radialGradient>
      </defs>
      <path fill="url(#med-jantar)" d="M0 5C-42 5-38 73 0 98C38 73 42 5 0 5Z" />
      <path stroke="none" d="M-26 27Q0 16 26 27L29 37Q0 27-29 37ZM-29 47Q0 37 29 47L26 58Q0 48-26 58ZM-23 67Q0 59 23 67L17 78Q0 71-17 78ZM-12 84Q0 80 12 84L0 99Z" />
      <ellipse cy="-55" rx="22" ry="19" />
      <ellipse cy="-15" rx="29" ry="32" fill="url(#med-hrud)" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path fill="none" d="M6-70L14-85L30-92" />
          <ellipse cx="17" cy="-57" rx="7" ry="14" transform="rotate(-16 17 -57)" />
          <path stroke="#f8d88c" strokeWidth="2" d="M17-66L19-61" />
          <g fill="none" strokeWidth="4">
            <path d="M19-31L39-42L38-63L48-76" />
            <path d="M25-17L47-29L66-27L80-35" />
            <path d="M19 3L38 19L44 55L39 76" />
          </g>
          <path fill="#704122" d="M37 20Q51 26 47 53L40 55Z" />
          <g fill="#fffdf3" fillOpacity=".87" strokeWidth="2.6">
            <path d="M23-10Q98 22 71 50C51 68 32 19 23-10Z" />
            <path d="M20-18C51-17 111-8 103 20C94 47 54 28 20-18Z" />
          </g>
          <path fill="none" stroke="#805525" strokeWidth="1.6" d="M23-16L58-4L80-4L101 10M58-4L65 11L87 15L99 6M65 11L44 3M80-4L87 15L83 30M44 11L57 34L75 43M57 34L53 45" />
        </g>
      ))}
    </g>
  );
}

// Vnější obrys se přizpůsobí rozměrům, ilustrace i písmo drží svůj poměr stran.
function HoneyLabel({ shape }: { shape: StickerShape }) {
  return (
    <div className={s.label} key={shape}>
      <svg viewBox="0 0 400 400" preserveAspectRatio="none" focusable="false" fill="#ffc82e">
        {shape === "obrys" ? (
          <g>
            <circle cx="200" cy="200" r="166" />
            {Array.from({ length: 12 }, (_, i) =>
              <circle key={i} cx="200" cy="52" r="52" transform={`rotate(${i * 30} 200 200)`} />
            )}
          </g>
        ) : shape === "kruh" ? <circle cx="200" cy="200" r="200" /> : <rect width="400" height="400" />}
      </svg>
      <svg viewBox="0 0 400 400" fill="#18140d" focusable="false">
        <defs>
          <path id="med-horni" d="M66 200a134 134 0 0 1 268 0" />
          <path id="med-dolni" d="M37 200a163 163 0 0 0 326 0" />
        </defs>
        <circle cx="200" cy="200" r="118" fill="#fff5ce" />
        <g textAnchor="middle" fontWeight="900" fontSize="39" letterSpacing="3">
          <text><textPath href="#med-horni" startOffset="50%">KVĚTOVÝ MED</textPath></text>
          <text><textPath href="#med-dolni" startOffset="50%">Z OPAVSKA</textPath></text>
        </g>
        <HoneyBee />
        <path d="M49 176Q52 199 72 201Q52 202 49 226Q46 202 26 201Q46 199 49 176M351 176Q354 199 374 201Q354 202 351 226Q348 202 328 201Q348 199 351 176" />
      </svg>
    </div>
  );
}

export function StickerStudy({ label }: { label: string }) {
  const [shape, setShape] = useState<StickerShape>("kruh");
  const [values, setValues] = useState({ width: "40", height: "30", pieces: "100", designs: "3" });
  const [windowFilm, setWindowFilm] = useState(false);
  const [fromGuide, setFromGuide] = useState(false);
  const [separate, setSeparate] = useState(false);
  const [byDesign, setByDesign] = useState<Record<number, string>>({});
  const [edited, setEdited] = useState(false);
  const { choice, setChoice, remove } = useFinishingChoice();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("plotr")) {
      const plan = readPlotter(params, "obrys");
      if (plan) {
        setShape("obrys");
        setValues({ width: plan.width, height: plan.height, pieces: plan.count, designs: "1" });
        setEdited(true);
      }
      return;
    }
    const largeFormat = stickerFromQuery(params);
    const dimensions = largeFormat ?? labelFromQuery(params);
    const finishing = readFinishing(params, "etiketa");
    if (!dimensions && !finishing) return;
    setChoice(finishing);
    setShape(finishing?.key === "vyrez" ? "obrys" : "obdelnik");
    const size = dimensions ?? (finishing?.key === "qr" ? sampleLabelSize(finishing.value) : null);
    setWindowFilm(!!largeFormat && printPurpose(params) === "vyloha");
    setFromGuide(!largeFormat);
    setValues(current => ({ ...current, ...(largeFormat ? {} : guideStickerDefaults), ...size }));
    setEdited(true);
  }, [setChoice]);

  const designs = stickerCount(values.designs, "designs");
  const tooMany = separate && designs > maxStickerBreakdown;
  // Při přepsání počtu motivů nebo dočasném přepnutí zůstanou rozepsané hodnoty k dispozici.
  const piecesFor = (index: number) => byDesign[index] ?? values.pieces;
  const quantities = separate ? Array.from({ length: tooMany ? 0 : designs }, (_, i) => piecesFor(i)) : null;
  const order = stickerOrder(shape, values.width, values.height, quantities ?? values.pieces, values.designs);
  const w = millimetres(values.width);
  const h = shape === "kruh" ? w : millimetres(values.height);
  const href = finishingHref(order, choice, shape);
  const selected = edited && href;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function field(key: keyof typeof values, title: string, index?: number) {
    const value = index === undefined ? values[key] : piecesFor(index);
    const decimal = key === "width" || key === "height";
    const valid = decimal ? millimetres(value) && (!order || !!href)
      : key === "designs" ? designs && !tooMany : stickerCount(value, "pieces");
    return (
      <label key={index ?? key}>{title}
        <input value={value} inputMode={decimal ? "decimal" : "numeric"} autoComplete="off"
          aria-invalid={!valid || undefined} aria-describedby={valid ? undefined : "serie-status"} onFocus={e => e.target.select()}
          onChange={e => {
            if (index === undefined) setValues({ ...values, [key]: e.target.value });
            else setByDesign({ ...byDesign, [index]: e.target.value });
            setEdited(true);
          }} />
      </label>
    );
  }

  return (
    <section className={`container ${styles.section} ${s.series}`} id="serie" aria-labelledby="serie-title" data-pilot-sequence="reading">
      <h2 className="h2" id="serie-title" data-pilot-enter="heading">Jak bude vypadat vaše série?</h2>
      <div className={styles.layout} data-pilot-controls="">
        <figure className={`${styles.diagram} ${s.preview}`} data-pilot-enter>
          {w && h ? <PrintProof w={w} h={h} unit="mm">{windowFilm && shape === "obdelnik" ? <CoffeePrint /> : <HoneyLabel shape={shape} />}</PrintProof> :
            <div className={s.empty}>Doplňte rozměr etikety.</div>}
          <figcaption>{windowFilm && shape === "obdelnik" ? "Ukázka fólie do výlohy" : "Ukázková etiketa na med"}{shape === "obrys" ? " · Řez povede podle vaší grafiky." : ""}</figcaption>
        </figure>

        <div className={styles.fields} data-pilot-enter>
          <FinishingChoice choice={choice} remove={remove}
            hint={choice?.key === "qr" ? "Níže upravte rozměry celé etikety. Kolem kódu nechte místo na ořez." : undefined} />
          <fieldset className={s.cuts}>
            <legend className="sr-only">Tvar samolepky</legend>
            {cuts.map(cut => (
              <label key={cut.id}>
                <input className="sr-only" type="radio" name="tvar" value={cut.id}
                  checked={shape === cut.id} onChange={() => {
                    if (choice?.key === "vyrez") remove();
                    setShape(cut.id);
                    setEdited(true);
                  }} />
                <span>{cut.label}</span>
              </label>
            ))}
          </fieldset>
          <div className={`${styles.pair} ${s.inputs}`}>
            {shape === "kruh" ? field("width", "Průměr v mm") : <>
              {field("width", "Šířka v mm")}{field("height", "Výška v mm")}
            </>}
          </div>
          {fromGuide && <p>Zadejte počet motivů a kolik kusů od každého chcete vytisknout.</p>}
          <label className={s.perDesign}>
            <input type="checkbox" checked={separate} onChange={e => {
              setSeparate(e.target.checked);
              setEdited(true);
            }} />
            Různé počty kusů podle motivu
          </label>
          <div className={`${styles.pair} ${s.inputs} ${s.counts}`}>
            {field("designs", "Počet motivů")}
            {quantities ? quantities.map((_, i) => field("pieces", `Motiv ${i + 1} (ks)`, i))
              : field("pieces", "Kusů od motivu")}
          </div>
        </div>

        <div className={styles.result} data-pilot-enter data-inquiry-clearance="">
          <div id="serie-status" aria-live="polite" aria-atomic="true">
            {order && !href ? <p>{shape === "kruh"
              ? "Zvětšete průměr etikety. Do kruhu se musí vejít i rohy QR kódu."
              : "Šířka i výška etikety musí být větší než strana QR kódu."}</p> : order ? <>
              <h3>Celkem {order.total.toLocaleString("cs-CZ")} {order.total === 1 ? "samolepka" : order.total <= 4 ? "samolepky" : "samolepek"}</h3>
              <p>{order.size}. {order.description
                ? "Počty přeneseme do poptávky. K číslům motivů můžete připsat názvy souborů."
                : "V poptávce doplníte povrch a termín."}</p>
            </> : <p>{!w || !h ? "Rozměr zadejte v milimetrech od 0,1 do 9 999,9. Stačí jedno desetinné místo."
              : !designs || tooMany ? separate
                ? `Rozepište 1 až ${maxStickerBreakdown} motivů. U větší série nám do poptávky vložte odkaz na seznam počtů.`
                : "Zadejte celý počet motivů od 1 do 999."
              : "Zadejte celý počet kusů od 1 do 999 999 pro každý motiv."}</p>}
          </div>
          {href ? <RegionalLink className="btn btn--solid" prefetch={false} href={href}>{label}</RegionalLink>
              : <CorrectInquiry sectionId="serie" describedBy="serie-status" />}
        </div>
      </div>
      <div className={styles.methods} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <Link className="arrow-link" href="/pruvodce/matna-nebo-leskla-laminace"><LinkLabel>Kdy přidat laminaci?</LinkLabel></Link>
          <p>Na krabičku, kterou zákazník jednou otevře, obvykle stačí samotný tisk. Na lahev, kterou bere denně do ruky, doporučíme průhlednou ochrannou vrstvu proti oděru.</p>
        </div>
        <div data-pilot-enter>
          <Link className="arrow-link" href="/polepy"><LinkLabel>Na sklo, lak, nebo zeď?</LinkLabel></Link>
          <p>Venku rozhoduje déšť, slunce i doba použití. Připište, jestli chcete samolepku po akci sejmout, nebo ji na místě nechat několik let. Podle povrchu vybereme fólii i lepidlo.</p>
        </div>
      </div>
    </section>
  );
}
