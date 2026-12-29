"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { largeFormat, rollMaterials, type RollMaterial } from "@/lib/large-format";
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

function Panels({ panels, vertical, material }: NonNullable<ReturnType<typeof largeFormat>>) {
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
            <Artwork />
          </div>
        );
      })}
    </div>
  );
}

function explanation(order: NonNullable<ReturnType<typeof largeFormat>>) {
  if (order.panels > 1) {
    const n = order.panels;
    const seam = n === 2 ? "spoj" : "spoje";
    const direction = order.vertical ? (n === 2 ? "svislý" : "svislé") : (n === 2 ? "vodorovný" : "vodorovné");
    return `Na roli široké 3,2 m vychází jeden kus nejméně na ${n} ${n < 5 ? "díly" : "dílů"}. ` +
      (n > 8 ? "Ukázka zachycuje jen část dělení. " : `Náhled ukazuje ${direction} ${seam}. `) +
      "Podle materiálu a přesahů navrhneme dělení mimo text a logo.";
  }
  if (order.atLimit) return "Kratší strana měří přesně 3,2 m. Ověříme, jestli zbývá místo i na dokončení okrajů.";
  return `Napříč rolí potřebujeme ${String(order.short).replace(".", ",")} cm. Ověříme dostupnou šířku materiálu a rezervu na okraje.`;
}

export function SizeStudy() {
  const [width, setWidth] = useState("400");
  const [height, setHeight] = useState("200");
  const [quantity, setQuantity] = useState("1");
  const [material, setMaterial] = useState<RollMaterial>("plna");
  const [edited, setEdited] = useState(false);
  const order = largeFormat(width, height, quantity, material);
  const selected = edited && order?.href;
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
      <div className={styles.layout} data-pilot-controls="" data-inquiry-clearance="">
        <div className={styles.diagram} data-invalid={!order || undefined} data-pilot-enter>
          <PrintProof w={order?.w ?? 400} h={order?.h ?? 200}>
            {order && <Panels {...order} />}
          </PrintProof>
          <div className={s.samples} role="group" aria-label="Příklady rozměrů">
            <button type="button" onClick={() => sample("400", "200")} aria-pressed={order?.w === 400 && order.h === 200}>Vcelku 4 × 2 m</button>
            <button type="button" onClick={() => sample("900", "720")} aria-pressed={order?.w === 900 && order.h === 720}>Po dílech 9 × 7,2 m</button>
          </div>
        </div>
        <div className={styles.fields} data-pilot-enter>
          <fieldset className={s.options}>
            <legend>Na co budeme tisknout?</legend>
            {(Object.keys(rollMaterials) as RollMaterial[]).map(key =>
              <label key={key}>
                <input type="radio" name="material" value={key} checked={material === key}
                  onChange={() => { setMaterial(key); setEdited(true); }} />
                {rollMaterials[key]}
              </label>)}
          </fieldset>
          <div className={`${styles.pair} ${s.dimensions}`}>
            {([
              ["Šířka v cm", width, setWidth], ["Výška v cm", height, setHeight], ["Počet kusů", quantity, setQuantity],
            ] as const).map(([label, value, set], i) =>
              <label key={label}>{label}
                <input inputMode={i === 2 ? "numeric" : "decimal"} value={value}
                  autoComplete="off" maxLength={i === 2 ? 6 : 7} onFocus={e => e.target.select()}
                  onChange={e => { set(e.target.value); setEdited(true); }} />
              </label>)}
          </div>
        </div>
        <div className={styles.result} data-pilot-enter>
          <div aria-live="polite" aria-atomic="true">
            {order ? <>
              <h3>{order.total} m²{order.count > 1 && " celkem"} · {order.panels > 1 ? "Tisk po dílech" : order.atLimit ? "Na hranici šířky" : "Vejde se na roli do 3,2 m"}</h3>
              <p>{explanation(order)}</p>
              {!order.product && <p>Tento rozsah naceníme individuálně. Rozměr i počet přeneseme do poptávky.</p>}
            </> : <p>Zadejte oba rozměry v cm s nejvýš jedním desetinným místem a počet od 1 do 999 999 kusů.</p>}
          </div>
          {order && <div className={s.actions}>
            <Link className="btn btn--solid" prefetch={false} href={order.href}>Nacenit tisk</Link>
            {order.product && <Link className="arrow-link" prefetch={false} href={order.product.href}>
              <LinkLabel>{order.product.label}</LinkLabel>
            </Link>}
          </div>}
        </div>
      </div>
      <div className={styles.methods} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <Link className="arrow-link" href="/technologie/rolovy-uv-tisk"><LinkLabel>Rolový UV tisk do 3,2 m</LinkLabel></Link>
          <p>U plachty 4 × 2 m vedou dva metry napříč rolí. Čtyři metry odvineme po délce. Na stroji Agfa tak můžeme potisknout celou plachtu najednou.</p>
        </div>
        <div data-pilot-enter>
          <Link className="arrow-link" href="/technologie/uv-tisk-na-desky"><LinkLabel>Tisk na desky do 2,05 m</LinkLabel></Link>
          <p>Na pevnou ceduli tiskneme přímo, třeba na dibond nebo pěněné PVC. Velikost desky volíme i podle toho, kudy ji dostaneme na místo.</p>
        </div>
      </div>
    </section>
  );
}
