"use client";

import { useEffect } from "react";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import { BoardFace } from "./BoardFace";
import { PrintProof } from "@/components/SizeStudy";
import {
  boardErrors, boardMaterials, boardOrder, defaultBoard, deliveries, suppliers,
  whiteOptions, type BoardConfig,
} from "@/lib/board-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import study from "@/components/SizeStudy.module.css";
import controls from "@/components/LargeFormat.module.css";
import styles from "./BoardPlanner.module.css";

type Model = NonNullable<ReturnType<typeof boardOrder>>;
const fields = [
  ["width", "Šířka v cm"], ["height", "Výška v cm"],
  ["thickness", "Tloušťka v mm"], ["quantity", "Počet kusů"],
] as const;

function BoardSketch({ order, config }: { order: Model; config: BoardConfig }) {
  const { w, h, mm } = order;
  return (
    <figure data-material={config.material} data-white={config.white}>
      <PrintProof w={w} h={h}>
        <BoardFace material={config.material} />
      </PrintProof>
      <figcaption className={styles.caption}>
        <span>{config.material === "poradit" ? "Nákres" : boardMaterials[config.material]} · {order.size}</span>
        {mm > 0 && <span className={styles.edge}>
          <span aria-hidden="true" style={{ height: Math.max(2, mm) + "px" }} />
          {String(mm).replace(".", ",")} mm
        </span>}
      </figcaption>
    </figure>
  );
}

function Options<T extends string>({ name, label, options, value, onChange }: {
  name: string; label: string; options: Record<T, string>; value: T; onChange: (choice: T) => void;
}) {
  return (
    <fieldset className={`${controls.options} ${styles.options}`}>
      <legend>{label}</legend>
      {(Object.keys(options) as T[]).map(key => (
        <label key={key}>
          <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} />
          {options[key]}
        </label>
      ))}
    </fieldset>
  );
}

export function BoardPlanner({ selection, change, prefilled, printTitle }: {
  printTitle?: string;
  prefilled: boolean;
  selection: BoardConfig | null;
  change: (patch: Partial<BoardConfig>) => void;
}) {
  const config = selection ?? defaultBoard;
  const order = boardOrder(config, printTitle ? "tisk" : "technologie");
  const errors = boardErrors(config);
  const invalid = fields.find(([key]) => errors[key])?.[0];
  const selected = selection && (order?.href ?? "#kalkulace");

  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  return (
    <section className="tech-section tech-frame" id="kalkulace" aria-labelledby="desky-title" data-pilot-sequence="reading">
      <header className="tech-heading">
        {printTitle ? <h1 className="h2" id="desky-title" data-pilot-enter="heading">{printTitle}</h1>
          : <h2 id="desky-title" data-pilot-enter="heading">Jak velkou desku potřebujete?</h2>}
        <p data-pilot-enter>{prefilled
          ? "Rozměry a počet kusů už máte vyplněné. Zvolte materiál a způsob předání. Pokud si nejste jistí, rádi poradíme."
          : "Zadejte rozměr jednoho kusu. Spočítáme plochu celé série a ukážeme, jak se motiv vejde do tiskové šířky 205 cm."}</p>
      </header>
      <noscript><p>Pro výpočet zapněte JavaScript nebo nám <a href="/kontakt?sluzba=uv-tisk-na-desky#poptavka">pošlete rozměry a počet kusů</a>. Materiál i tloušťku doporučíme podle místa použití.</p></noscript>
      <div className={`${study.layout} ${controls.calculator} ${styles.layout}`} data-pilot-controls="" data-inquiry-clearance="">
        <div className={styles.measure} data-pilot-enter>
          <div className={`${study.pair} ${controls.dimensions} ${styles.dimensions}`}>
            {fields.map(([name, label]) => (
              <label key={name}>{label}
                <input inputMode={name === "quantity" ? "numeric" : "decimal"} value={config[name]}
                  autoComplete="off" placeholder={name === "thickness" ? "Nevím" : undefined}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={invalid === name ? "desky-chyba" : name === "thickness" ? "desky-tloustka" : undefined}
                  onFocus={e => e.target.select()} onChange={e => change({ [name]: e.target.value })} />
              </label>
            ))}
          </div>
          {invalid && <p className={controls.error} id="desky-chyba" role="alert">{errors[invalid]}</p>}
          <p className={styles.help} id="desky-tloustka">Pokud tloušťku neznáte, nechte pole prázdné. Maximum je 45 mm.</p>
        </div>
        <div className={`${study.diagram} ${styles.preview}`} data-pilot-enter>
          {order ? <BoardSketch order={order} config={config} /> :
            <div className={styles.empty}>Náhled se zobrazí po opravě zadání.</div>}
        </div>
        <div className={`${study.fields} ${styles.choices}`} data-pilot-enter>
          <Options name="material" label="Materiál desky" options={boardMaterials}
            value={config.material} onChange={material => change({ material })} />
          <Options name="deska" label="Kdo dodá desku?" options={suppliers}
            value={config.supplier} onChange={supplier => change({ supplier })} />
          <Options name="bila" label="Krycí bílá" options={whiteOptions}
            value={config.white} onChange={white => change({ white })} />
          <Options name="predani" label="Předání" options={deliveries}
            value={config.delivery} onChange={delivery => change({ delivery })} />
        </div>
        <div className={`${study.result} ${styles.summary}`} data-pilot-enter>
          <div aria-live="polite" aria-atomic="true">
            {order && <>
              <h3>{order.count.toLocaleString("cs-CZ")} ks · {order.total} m² {order.count > 1 ? "celkem" : "tisku"}</h3>
              <p>{order.fit}</p>
              <p>{config.supplier === "vlastni" ? "U vlastní desky ověříme povrch a hmotnost. Pošlete nám předem fotku." :
                "Před výrobou ověříme povrch a hmotnost desky."} Stroj zvládne až 10 kg/m².</p>
            </>}
          </div>
          {order ? <RegionalLink href={order.href} prefetch={false} className="btn btn--solid tech-cta">
            <LinkLabel>Poptat tisk na desku</LinkLabel>
          </RegionalLink> : <CorrectInquiry sectionId="kalkulace" describedBy="desky-chyba" />}
        </div>
      </div>
    </section>
  );
}
