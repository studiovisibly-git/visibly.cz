"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { millimetres, stickerCount, stickerOrder, type StickerShape } from "@/lib/sticker-order";
import { LinkLabel } from "./LinkLabel";
import { PrintProof } from "./SizeStudy";
import styles from "./SizeStudy.module.css";
import s from "./Stickers.module.css";

const cuts = [
  { id: "kruh", label: "Kruh" },
  { id: "obdelnik", label: "Obdélník" },
  { id: "obrys", label: "Vlastní obrys" },
] as const;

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
        <g stroke="#18140d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-16 200 200)">
          <path fill="#fff" d="M196 201C89 167 144 81 173 121Q196 149 196 201ZM196 201C230 70 308 140 244 177Q226 188 196 201Z" />
          <path d="M253 221l37 8-36 8Z" />
          <path fill="#fa642d" d="M167 186C303 158 294 289 169 257Z" />
          <path fill="none" strokeWidth="18" d="M205 189Q224 226 198 258M238 196Q252 221 231 253" />
          <path d="M156 186Q154 165 136 162M146 190Q127 174 115 182" fill="none"/>
          <circle cx="160" cy="221" r="40" />
          <ellipse cx="145" cy="211" rx="4" ry="8" fill="#fff" stroke="none"/>
          <path d="M133 228q7 13 19 3" fill="none" stroke="#fff" strokeWidth="4" />
        </g>
        <path d="M49 176Q52 199 72 201Q52 202 49 226Q46 202 26 201Q46 199 49 176M351 176Q354 199 374 201Q354 202 351 226Q348 202 328 201Q348 199 351 176" />
      </svg>
    </div>
  );
}

export function StickerStudy({ label }: { label: string }) {
  const [shape, setShape] = useState<StickerShape>("kruh");
  const [values, setValues] = useState({ width: "40", height: "30", pieces: "100", designs: "3" });
  const [edited, setEdited] = useState(false);
  const order = stickerOrder(shape, values.width, values.height, values.pieces, values.designs);
  const w = millimetres(values.width);
  const h = shape === "kruh" ? w : millimetres(values.height);
  const selected = edited && order?.href;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function field(key: keyof typeof values, title: string) {
    const decimal = key === "width" || key === "height";
    const valid = decimal ? millimetres(values[key]) : stickerCount(values[key], key);
    return (
      <label>{title}
        <input value={values[key]} inputMode={decimal ? "decimal" : "numeric"} autoComplete="off"
          aria-invalid={!valid || undefined} aria-describedby={valid ? undefined : "serie-status"} onFocus={e => e.target.select()}
          onChange={e => { setValues({ ...values, [key]: e.target.value }); setEdited(true); }} />
      </label>
    );
  }

  return (
    <section className={`container ${styles.section} ${s.series}`} id="serie" aria-labelledby="serie-title">
      <h2 className="h2" id="serie-title" data-pilot-enter="heading">Jak bude vypadat vaše série?</h2>
      <div className={styles.layout}>
        <figure className={`${styles.diagram} ${s.preview}`} data-pilot-enter>
          {w && h ? <PrintProof w={w} h={h} unit="mm"><HoneyLabel shape={shape} /></PrintProof> :
            <div className={s.empty}>Doplňte rozměr etikety.</div>}
          <figcaption>Ukázková etiketa na med{shape === "obrys" ? " · Řez povede podle vaší grafiky." : ""}</figcaption>
        </figure>

        <div className={styles.fields} data-pilot-enter>
          <fieldset className={s.cuts}>
            <legend className="sr-only">Tvar samolepky</legend>
            {cuts.map(cut => (
              <label key={cut.id}>
                <input className="sr-only" type="radio" name="tvar" value={cut.id}
                  checked={shape === cut.id} onChange={() => { setShape(cut.id); setEdited(true); }} />
                <span>{cut.label}</span>
              </label>
            ))}
          </fieldset>
          <div className={`${styles.pair} ${s.inputs}`}>
            {shape === "kruh" ? field("width", "Průměr v mm") : <>
              {field("width", "Šířka v mm")}{field("height", "Výška v mm")}
            </>}
            {field("designs", "Počet motivů")}
            {field("pieces", "Kusů od motivu")}
          </div>
        </div>

        <div className={styles.result} data-pilot-enter data-inquiry-clearance="">
          <div id="serie-status" aria-live="polite" aria-atomic="true">
            {order ? <>
              <h3>Celkem {order.total.toLocaleString("cs-CZ")} {order.total === 1 ? "samolepka" : order.total <= 4 ? "samolepky" : "samolepek"}</h3>
              <p>{order.size}. V poptávce doplníte povrch a termín.</p>
            </> : <p>{!w || !h ? "Rozměr zadejte v milimetrech od 0,1 do 9 999,9. Stačí jedno desetinné místo."
              : !stickerCount(values.designs, "designs") ? "Zadejte celý počet motivů od 1 do 999."
              : "Zadejte celý počet kusů od 1 do 999 999 pro každý motiv."}</p>}
          </div>
          {order && <Link className="btn btn--solid" prefetch={false} href={order.href}>{label}</Link>}
        </div>
      </div>
      <div className={styles.methods} data-pilot-sequence>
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
