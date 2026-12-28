"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { printSize } from "@/lib/print-size";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { LinkLabel } from "./LinkLabel";
import styles from "./SizeStudy.module.css";

const example = printSize("400", "200")!;

export function PrintProof({ w, h, unit = "cm", children }: { w: number; h: number; unit?: "cm" | "mm"; children?: ReactNode }) {
  const scale = Math.min(100 / w, 62 / h);
  return (
    <div className={styles.proof} aria-hidden="true">
      <div className={styles.frame} style={{ "--w": w * scale + "%", "--h": h * scale / .62 + "%" } as CSSProperties}>
        <div className={styles.sheet}>
          <div className={styles.horizontal}><span>{String(w).replace(".", ",")} {unit}</span></div>
          <div className={styles.vertical}><span>{String(h).replace(".", ",")} {unit}</span></div>
          {children ?? <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" focusable="false">
            <rect width="800" height="400" fill="#ffef30" />
            <circle cx="200" cy="200" r="200" fill="#00b6f1" />
            <circle cx="600" cy="200" r="200" fill="#ff3782" />
            <g fill="none" stroke="#111" strokeWidth="16">
              {Array.from({ length: 10 }, (_, i) => <circle key={i} cx="400" cy="200" r={24 + i * 31} />)}
            </g>
            <circle cx="400" cy="200" r="70" fill="white" />
            <image href="/visibly-logo.svg" x="331" y="131" width="138" height="138" />
          </svg>}
        </div>
      </div>
    </div>
  );
}

export function SizeStudy() {
  const [width, setWidth] = useState("400");
  const [height, setHeight] = useState("200");
  const [edited, setEdited] = useState(false);
  const print = printSize(width, height);
  // Příklad se přenese jen tlačítkem přímo u něj. Po úpravě znají rozměr i ostatní výzvy.
  const selected = edited && print?.href;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  return (
    <section className={`container ${styles.section}`} id="rozmer" aria-labelledby="format-title" data-pilot-sequence="reading">
      <h2 className="h2" id="format-title" data-pilot-enter="heading">Půjde to bez spoje?</h2>
      <div className={styles.layout} data-pilot-controls="">
        <div className={styles.diagram} data-invalid={!print || undefined} data-pilot-enter>
          <PrintProof {...(print ?? example)} />
        </div>
        <div className={styles.fields} data-pilot-enter>
          <p>Zadejte rozměr plachty, fólie nebo plakátu.</p>
          <div className={styles.pair}>
            <label>Šířka v cm<input inputMode="decimal" maxLength={7} autoComplete="off" value={width} onFocus={e => e.target.select()}
              onChange={e => { setWidth(e.target.value); setEdited(true); }} /></label>
            <span aria-hidden="true">×</span>
            <label>Výška v cm<input inputMode="decimal" maxLength={7} autoComplete="off" value={height} onFocus={e => e.target.select()}
              onChange={e => { setHeight(e.target.value); setEdited(true); }} /></label>
          </div>
        </div>
        <div className={styles.result} data-pilot-enter>
          <div aria-live="polite" aria-atomic="true">
            {print ? <>
              <h3>{print.area} m² · {print.short > 320 ? "Tisk po dílech" : print.short === 320 ? "Na hranici šířky" : "Vejde se na roli"}</h3>
              <p>{print.short > 320
                ? "Obě strany přesahují 3,2 m. Navrhneme, kde motiv rozdělit, aby byl spoj co nejméně vidět."
                : print.short === 320
                  ? "Kratší strana přesně odpovídá maximální šířce tisku. Ověříme, jestli zbývá místo na dokončení okrajů."
                  : "Kratší strana měří méně než 3,2 m. Zbývá ověřit šířku materiálu a rezervu na okraje."}</p>
            </> : <p>Zadejte oba rozměry v centimetrech. Použijte kladná čísla s nejvýš jedním desetinným místem.</p>}
          </div>
          {print && <Link className="btn btn--solid" prefetch={false} href={print.href}>Nacenit {print.size}</Link>}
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
