"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import { largeFormat, largeFormatCount, rollMaterials } from "@/lib/large-format";
import { printDimension } from "@/lib/print-size";
import { registerProductInquiry } from "@/lib/product-inquiry";
import study from "@/components/SizeStudy.module.css";
import controls from "@/components/LargeFormat.module.css";
import styles from "./UvPanels.module.css";

type Material = "plna" | "sitovina";
type Model = NonNullable<ReturnType<typeof largeFormat>>;
type Props = { material: Material; onMaterialChange: (material: Material) => void };
const samples = [
  ["400", "200", "4 × 2 m"],
  ["600", "400", "6 × 4 m"],
  ["900", "720", "9 × 7,2 m"],
] as const;

function stripSize({ w, h, panels, vertical }: Model) {
  const metres = (cm: number) => (cm / 100).toLocaleString("cs-CZ", { maximumFractionDigits: 3 });
  return `${metres(vertical ? w / panels : w)} × ${metres(vertical ? h : h / panels)} m`;
}

function description({ panels, vertical, atLimit }: Model) {
  if (panels === 1) return atLimit
    ? "Kratší strana zabere celou šířku role. V dílně ověříme, jak vyřešit zakončení okrajů."
    : "Kratší strana se vejde na šířku role. Před tiskem zkontrolujeme ještě rezervu na lemy.";
  const seams = panels === 2 ? (vertical ? "Svislý spoj" : "Vodorovný spoj")
    : (vertical ? "Svislé spoje" : "Vodorovné spoje");
  return `${seams} v návrhu posuneme mimo důležité části motivu. Počet dílů upřesníme podle přesahů a lemů.`;
}

function PanelPreview({ model }: { model: Model }) {
  const [apart, setApart] = useState(true);
  const { w, h, panels, vertical, material } = model;
  const ratio = w / h;
  const showParts = panels > 1 && panels <= 16;
  const n = showParts ? panels : 1;
  // Všechny díly vycházejí ze stejného výřezu. Pohybuje se vždy celý pruh.
  return (
    <figure className={styles.diagram}>
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.poster} data-split={apart && showParts} data-vertical={vertical}
          data-mesh={material === "sitovina"}
          style={{ width: Math.min(1, ratio / 1.4) * 90 + "%", height: Math.min(1, 1.4 / ratio) * 90 + "%" }}>
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className={styles.strip} style={{
              "--size": n * 100 + "%", "--start": -i * 100 + "%",
              "--offset": (i - (n - 1) / 2) * 10 + "%",
            } as CSSProperties}>
              <img src="/images/rolovy-uv/hory.webp" alt="" loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
      <figcaption className={styles.caption}>
        {showParts && <button type="button" className={styles.toggle} onClick={() => setApart(!apart)}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor"
            aria-hidden="true" focusable="false">
            <circle cx="18" cy="18" r="17" />
            <g strokeWidth="1.5" transform={vertical ? undefined : "rotate(90 18 18)"}>
              <path d="M18 7v22" strokeDasharray="2 2" />
              <path d={apart ? "M7 18h8m-4-4 4 4-4 4m18-4h-8m4-4-4 4 4 4" : "M15 18H7m4-4-4 4 4 4m10-4h8m-4-4 4 4-4 4"} />
            </g>
          </svg>
          {apart ? "Spojit díly" : "Rozdělit plachtu"}
        </button>}
        <span>{panels > 16 ? "Náhled bez vyznačení spojů"
          : apart && showParts ? `Jeden díl ≈ ${stripSize(model)}` : `Celek · ${model.size}`}</span>
      </figcaption>
    </figure>
  );
}

export function UvPanels({ material, onMaterialChange }: Props) {
  const [width, setWidth] = useState("900");
  const [height, setHeight] = useState("720");
  const [quantity, setQuantity] = useState("1");
  const [edited, setEdited] = useState(false);
  const order = largeFormat(width, height, quantity, material);
  const errors = [!printDimension(width) && "Šířku", !printDimension(height) && "Výšku",
    !largeFormatCount(quantity) && "Počet kusů"];
  const invalid = errors.findIndex(Boolean);
  const selected = edited && order?.href;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  return (
    <section className="tech-section tech-frame" id="deleni" aria-labelledby="uv-deleni-title" data-pilot-sequence="reading">
      <header className="tech-heading">
        <h2 id="uv-deleni-title" data-pilot-enter="heading">Z kolika dílů bude vaše plachta?</h2>
        <p data-pilot-enter>Napříč rolí vytiskneme až 3,2 m. Když jsou obě strany delší, motiv rozdělíme na pásy a ty pak svaříme.</p>
      </header>
      <noscript><p>Plachtu 9 × 7,2 m rozdělíme nejméně na tři díly. Pro výpočet vlastních rozměrů zapněte JavaScript nebo nám <a href="/kontakt?sluzba=velkoformatovy-tisk#poptavka">pošlete zadání</a>.</p></noscript>
      <div className={`${study.layout} ${controls.calculator} ${styles.layout}`} data-pilot-controls="" data-inquiry-clearance="">
        <div className={study.fields} data-pilot-enter>
          <fieldset className={controls.options}>
            <legend>Materiál plachty</legend>
            {(["plna", "sitovina"] as const).map(key =>
              <label key={key}>
                <input type="radio" name="uv-material" value={key} checked={material === key}
                  onChange={() => { onMaterialChange(key); setEdited(true); }} />
                {rollMaterials[key]}
              </label>)}
          </fieldset>
          <div className={`${study.pair} ${controls.dimensions} ${styles.dimensions}`}>
            {([
              ["Šířka v cm", width, setWidth], ["Výška v cm", height, setHeight], ["Počet kusů", quantity, setQuantity],
            ] as const).map(([label, value, set], i) =>
              <label key={label}>{label}
                <input inputMode={i === 2 ? "numeric" : "decimal"} value={value}
                  autoComplete="off" aria-invalid={Boolean(errors[i])} aria-describedby={invalid === i ? "uv-chyba" : undefined}
                  onFocus={e => e.target.select()} onChange={e => { set(e.target.value); setEdited(true); }} />
              </label>)}
          </div>
          {invalid >= 0 && <p className={controls.error} id="uv-chyba" role="alert">
            {errors[invalid]} {invalid === 2 ? "zadejte celým číslem od 1 do 999 999." :
              "zadejte v cm od 0,1 do 99 999,9 s nejvýš jedním desetinným místem."}
          </p>}
          <div className={`${controls.samples} ${styles.samples}`} role="group" aria-label="Příklady rozměrů">
            {samples.map(([w, h, label]) => <button key={w} type="button"
              onClick={() => { setWidth(w); setHeight(h); setEdited(true); }}
              aria-pressed={printDimension(width) === Number(w) && printDimension(height) === Number(h)}>{label}</button>)}
          </div>
        </div>
        <div className={`${study.diagram} ${styles.preview}`} data-pilot-enter>
          {order ? <PanelPreview key={order.panels + "-" + order.vertical} model={order} /> :
            <div className={styles.stage}>Náhled se zobrazí po opravě zadání.</div>}
        </div>
        <div className={`${study.result} ${styles.summary}`} data-pilot-enter>
          <div aria-live="polite" aria-atomic="true">
            {order && <>
              <h3>{order.total} m²{order.count > 1 && " celkem"} · {order.panels > 1
                ? `nejméně ${order.panels} ${order.panels < 5 ? "díly" : "dílů"}${order.count > 1 ? " na kus" : ""}`
                : order.atLimit ? "na hranici šířky role" : "v jednom kuse"}</h3>
              <p>{description(order)}</p>
            </>}
          </div>
          {order ? <div className={controls.actions}>
            <RegionalLink className="btn btn--solid tech-cta" prefetch={false} href={order.href}>
              <LinkLabel>Nacenit plachtu</LinkLabel>
            </RegionalLink>
            {order.product && <RegionalLink className="arrow-link tech-link" prefetch={false} href={order.product.href}>
              <LinkLabel>{order.product.label}</LinkLabel>
            </RegionalLink>}
          </div> : <CorrectInquiry sectionId="deleni" describedBy="uv-chyba" />}
        </div>
      </div>
    </section>
  );
}
