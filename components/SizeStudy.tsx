"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { EMAIL, EMAIL_HREF } from "@/lib/site";
import { defaultSolvent, solventOrder } from "@/lib/solvent-order";
import { boardFromFormat } from "@/lib/board-order";
import { BoardFace } from "./technologie/BoardFace";
import { printDimension } from "@/lib/print-size";
import { largeFormat, largeFormatCount, rollMaterials, type RollMaterial } from "@/lib/large-format";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { LinkLabel } from "./LinkLabel";
import styles from "./SizeStudy.module.css";
import s from "./LargeFormat.module.css";

export function PrintProof({ w, h, unit = "cm", children }: { w: number; h: number; unit?: "cm" | "mm"; children?: ReactNode }) {
  const scale = Math.min(100 / w, 62 / h);
  return (
    <div className={styles.proof} aria-hidden="true">
      <div className={styles.frame} style={{ "--w": w * scale + "%", "--h": h * scale / .62 + "%" } as CSSProperties}>
        <div className={styles.sheet}>
          <div className={styles.horizontal}><span>{String(w).replace(".", ",")} {unit}</span></div>
          <div className={styles.vertical}><span>{String(h).replace(".", ",")} {unit}</span></div>
          {children ?? <Artwork />}
        </div>
      </div>
    </div>
  );
}

function Artwork() {
  return (
    <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" focusable="false">
      <rect width="800" height="400" fill="#ffef30" />
      <circle cx="200" cy="200" r="200" fill="#00b6f1" />
      <circle cx="600" cy="200" r="200" fill="#ff3782" />
      <g fill="none" stroke="#111" strokeWidth="16">
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx="400" cy="200" r={24 + i * 31} />)}
      </g>
      <circle cx="400" cy="200" r="70" fill="white" />
      <image href="/visibly-logo.svg" x="331" y="131" width="138" height="138" />
    </svg>
  );
}

export function PrintPanels({ panels, vertical, material, children }: {
  panels: number; vertical: boolean; material?: RollMaterial; children?: ReactNode;
}) {
  // Každý výřez ukazuje stejnou část motivu i při změně proporcí.
  const n = Math.min(panels, 8);
  const gap = Math.min(7, 26 / n);
  return (
    <div key={n + "-" + vertical} className={s.panels} data-material={material} data-vertical={vertical}>
      {Array.from({ length: n }, (_, i) => {
        const a = i / n * 100, b = (n - i - 1) / n * 100;
        return (
          <div className={s.piece} key={i} style={{
            clipPath: vertical ? `inset(0 ${b}% 0 ${a}%)` : `inset(${a}% 0 ${b}% 0)`,
            "--shift": `${(i - (n - 1) / 2) * gap}px`,
          } as CSSProperties}>
            {children ?? <Artwork />}
          </div>
        );
      })}
    </div>
  );
}

function explanation({ roll, material, panels, short, vertical, atLimit }: NonNullable<ReturnType<typeof largeFormat>>) {
  const model = roll.machine === "Agfa"
    ? "Počítáme s tiskem na stroji Agfa do šířky 3,2 m."
    : "Na Epsonu počítáme s tiskem do 162 cm po odečtení okrajů role.";
  const reserve = material === "folie" ? "přesahy pásů" : material === "papir" ? "ořez" : "zakončení okrajů";
  if (panels === 1) {
    return `${model} Napříč rolí potřebujeme ${String(short).replace(".", ",")} cm. ` +
      (atLimit ? `Na ${reserve} už nezbývá rezerva. Ověříme možnosti v dílně.`
        : `Před tiskem ověříme šířku materiálu a rezervu na ${reserve}.`);
  }
  const seam = vertical ? (panels === 2 ? "Svislý spoj" : "Svislé spoje")
    : (panels === 2 ? "Vodorovný spoj" : "Vodorovné spoje");
  const check = roll.machine === "Epson"
    ? "Prověříme i možnost tisku na širší roli."
    : "Počet dílů upřesníme podle materiálu a přesahů.";
  return `${model} ` + (panels > 8 ? "Pro přehlednost ukazujeme jen osm dílů. "
    : `${seam} umístíme podle grafiky. `) + check;
}

const materials = { ...rollMaterials, deska: "Pevná deska" };

export function SizeStudy() {
  const [width, setWidth] = useState("400");
  const [height, setHeight] = useState("200");
  const [quantity, setQuantity] = useState("1");
  const [material, setMaterial] = useState<keyof typeof materials>("plna");
  const [edited, setEdited] = useState(false);
  const rigid = material === "deska";
  const order = rigid ? null : largeFormat(width, height, quantity, material);
  const transfer = boardFromFormat(width, height, quantity);
  const board = rigid ? transfer.order : null;
  const proof = board ?? order;
  const errors = rigid ? transfer.errors : [
    !printDimension(width) && "Šířku",
    !printDimension(height) && "Výšku",
    !largeFormatCount(quantity) && "Počet kusů",
  ];
  const invalid = errors.findIndex(Boolean);
  const selected = edited && (proof?.href ?? "#rozmer");
  const solvent = order && (material === "folie" || material === "papir")
    ? solventOrder({ ...defaultSolvent, width, height, quantity, material }) : null;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function sample(w: string, h: string) {
    setWidth(w);
    setHeight(h);
    setEdited(true);
  }

  return (
    <section className={`container ${styles.section}`} id="rozmer" aria-labelledby="format-title" data-pilot-sequence="reading">
      <h2 className="h2" id="format-title" data-pilot-enter="heading">Půjde to bez spoje?</h2>
      <noscript><p>Pro výpočet zapněte JavaScript nebo nám na <a href={EMAIL_HREF}>{EMAIL}</a> napište rozměry, materiál a počet kusů. Ověříme, jestli se tisk vejde na jednu roli nebo desku.</p></noscript>
      <div className={`${styles.layout} ${s.calculator}`} data-pilot-controls="" data-inquiry-clearance="">
        <div className={styles.diagram} data-invalid={!proof || undefined} data-pilot-enter>
          <PrintProof w={proof?.w ?? 400} h={proof?.h ?? 200}>
            {board ? <BoardFace className={s.board} /> : order && <PrintPanels {...order} />}
          </PrintProof>
          <div className={s.samples} role="group" aria-label="Příklady rozměrů">
            {rigid ? <>
              <button type="button" onClick={() => sample("120", "80")} aria-pressed={board?.w === 120 && board.h === 80}>120 × 80 cm</button>
              <button type="button" onClick={() => sample("300", "200")} aria-pressed={board?.w === 300 && board.h === 200}>300 × 200 cm</button>
            </> : <>
              <button type="button" onClick={() => sample("400", "200")} aria-pressed={order?.w === 400 && order.h === 200}>4 × 2 m</button>
              <button type="button" onClick={() => sample("900", "720")} aria-pressed={order?.w === 900 && order.h === 720}>Po dílech 9 × 7,2 m</button>
            </>}
          </div>
        </div>
        <div className={styles.fields} data-pilot-enter>
          <fieldset className={s.options}>
            <legend>Na co budeme tisknout?</legend>
            {(Object.keys(materials) as (keyof typeof materials)[]).map(key =>
              <label key={key} className={key === "deska" ? s.boardChoice : undefined}>
                <input type="radio" name="material" value={key} checked={material === key}
                  onChange={() => { setMaterial(key); setEdited(true); }} />
                {materials[key]}
                {key === "deska" && <span>Dibond, PVC, plexisklo…</span>}
              </label>)}
          </fieldset>
          <div className={`${styles.pair} ${s.dimensions}`}>
            {([
              ["Šířka v cm", width, setWidth], ["Výška v cm", height, setHeight], ["Počet kusů", quantity, setQuantity],
            ] as const).map(([label, value, set], i) =>
              <label key={label}>{label}
                <input inputMode={i === 2 ? "numeric" : "decimal"} value={value}
                  autoComplete="off" aria-invalid={Boolean(errors[i])} aria-describedby={invalid === i ? "chyba-rozmeru" : undefined}
                  onFocus={e => e.target.select()}
                  onChange={e => { set(e.target.value); setEdited(true); }} />
              </label>)}
          </div>
          {invalid >= 0 && <p className={s.error} id="chyba-rozmeru" role="alert">
            {errors[invalid]} {!rigid && (invalid === 2 ? "zadejte celým číslem od 1 do 999 999." :
              "zadejte v cm od 0,1 do 99 999,9 s nejvýš jedním desetinným místem.")}
          </p>}
        </div>
        <div className={styles.result} data-pilot-enter>
          <div aria-live="polite" aria-atomic="true">
            {board && <>
              <h3>{board.count.toLocaleString("cs-CZ")} ks · {board.total} m² {board.count > 1 ? "celkem" : "tisku"}</h3>
              <p>{board.fit}</p>
              <p>Rozměr i počet přeneseme do výběru desky. Tam doladíte materiál, tloušťku a krycí bílou.</p>
            </>}
            {order && <>
              <h3>{order.total} m²{order.count > 1 && " celkem"} · {order.panels > 1
                ? `Minimálně ${order.panels} ${order.panels < 5 ? "díly" : "dílů"} na kus`
                : order.atLimit ? "Na hranici tiskové šířky" : "V náhledu bez spoje"}</h3>
              <p>{explanation(order)}</p>
              {!order.product && <p>Tento rozsah naceníme individuálně. Rozměr i počet přeneseme do poptávky.</p>}
            </>}
          </div>
          {board ? <div className={s.actions}>
            <RegionalLink className="btn btn--solid" prefetch={false} href={board.editHref}>
              <LinkLabel>Vybrat materiál desky</LinkLabel>
            </RegionalLink>
            <RegionalLink className="arrow-link" prefetch={false} href={board.href}>
              <LinkLabel>Poptat s odběrem v Opavě</LinkLabel>
            </RegionalLink>
          </div> : order ? <div className={s.actions}>
            <RegionalLink className="btn btn--solid" prefetch={false} href={order.href}>Nacenit tisk</RegionalLink>
            {order.product && <RegionalLink className="arrow-link" prefetch={false} href={order.product.href}>
              <LinkLabel>{order.product.label}</LinkLabel>
            </RegionalLink>}
          </div> : <div className={s.actions}><CorrectInquiry sectionId="rozmer" describedBy="chyba-rozmeru" /></div>}
        </div>
      </div>
      <div className={styles.methods} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <Link className="arrow-link" href="/technologie/rolovy-uv-tisk"><LinkLabel>Rolový UV tisk do 3,2 m</LinkLabel></Link>
          <p>U plachty 4 × 2 m vedou dva metry napříč rolí. Čtyři metry odvineme po délce. Na stroji Agfa tak můžeme potisknout celou plachtu najednou.</p>
        </div>
        <div data-pilot-enter>
          <RegionalLink className="arrow-link" href={transfer.order?.editHref ?? "/technologie/uv-tisk-na-desky"} prefetch={false}><LinkLabel>Tisk na desky do 2,05 m</LinkLabel></RegionalLink>
          <p>Na pevnou ceduli tiskneme přímo, třeba na dibond nebo pěněné PVC. Při výběru desky už budete mít rozměry i počet kusů vyplněné.</p>
        </div>
        <div data-pilot-enter>
          <RegionalLink className="arrow-link" href={solvent?.editHref ?? "/technologie/solventni-tisk"} prefetch={false}><LinkLabel>Solventní tisk z role</LinkLabel></RegionalLink>
          <p>Na výlohu nebo auto vybereme fólii podle povrchu. Na stejném motivu si můžete porovnat odlesky matné a lesklé laminace.</p>
        </div>
      </div>
    </section>
  );
}
