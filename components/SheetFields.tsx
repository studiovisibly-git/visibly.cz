import type { ReactNode } from "react";
import shared from "./SizeStudy.module.css";
import styles from "./SheetFields.module.css";

type Values = { width: string; height: string; pieces: string; compare: string };

/** Vstupy pro zakázky na jednotlivých listech. Formát se vždy týká rozloženého archu. */
export function SheetFields<Paper extends string>({
  values, update, w, h, count, other, formats, legend, status, paper, papers, onSelect, children,
}: {
  values: Values;
  update: (fields: Partial<Values>) => void;
  w: number;
  h: number;
  count: number;
  other: number;
  formats: Record<string, readonly [number, number]>;
  legend: string;
  status: string;
  paper?: Paper;
  papers: Record<Paper, string>;
  onSelect: (paper?: Paper) => void;
  children?: ReactNode;
}) {
  const { width, height, compare } = values;
  const invalid = { width: !w, height: !h, pieces: !count, compare: !!compare && (!other || count === other) };

  function field(key: keyof typeof values, title: string) {
    return (
      <label>{title}
        <input value={values[key]} inputMode="numeric" autoComplete="off"
          placeholder={key === "compare" ? "Volitelně" : undefined}
          aria-invalid={invalid[key] || undefined} aria-describedby={invalid[key] ? status : undefined}
          onFocus={e => e.currentTarget.select()} onChange={e => update({ [key]: e.target.value })} />
      </label>
    );
  }

  return (
    <div className={styles.fields}>
      <fieldset className={styles.presets}>
        <legend className="sr-only">{legend}</legend>
        {Object.entries(formats).map(([name, [a, b]]) => (
          <label key={name}>
            <input type="radio" name="format" className="sr-only" value={name}
              checked={w === a && h === b || w === b && h === a}
              onChange={() => update({ width: String(w > h ? b : a), height: String(w > h ? a : b) })} />
            <span>{name === "50 × 70" ? "50 × 70 cm" : name}</span>
          </label>
        ))}
      </fieldset>
      <div className={`${shared.pair} ${styles.dimensions}`}>
        {field("width", "Šířka v mm")}
        <button type="button" className={styles.rotate} aria-label="Prohodit šířku a výšku" title="Otočit list"
          onClick={() => update({ width: height, height: width })}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 8h17l-5-5M21 16H4l5 5" />
          </svg>
        </button>
        {field("height", "Výška v mm")}
      </div>
      {children}
      <label className={styles.stock}>Papír
        <select value={paper ?? ""} onChange={e => onSelect((e.target.value || undefined) as Paper | undefined)}>
          <option value="">Nechám si poradit</option>
          {Object.keys(papers).map(id => <option value={id} key={id}>{papers[id as Paper]}</option>)}
        </select>
      </label>
      <div className={`${shared.pair} ${styles.quantities}`}>
        {field("pieces", "Počet kusů")}
        {field("compare", "Druhý počet")}
      </div>
    </div>
  );
}
