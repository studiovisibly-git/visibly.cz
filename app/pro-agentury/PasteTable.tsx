import { useMemo, useState } from "react";
import { agencyFinishes, agencyMaterials, agencyProducts } from "@/lib/agency-order";
import { agencyBatch, MAX_AGENCY_LINES, type AgencyLine } from "@/lib/agency-batch";
import { agencyPasteExample, parseAgencyPaste } from "@/lib/agency-import";
import s from "./AgencyPrint.module.css";

export function PasteTable({ existing, submit, close }: {
  existing: number;
  submit: (rows: AgencyLine[]) => void;
  close: () => void;
}) {
  const [text, setText] = useState("");
  const [unit, setUnit] = useState<"mm" | "cm" | "m">("mm");
  const { lines, errors } = useMemo(() => parseAgencyPaste(text, unit), [text, unit]);
  const tooMany = lines.length + existing > MAX_AGENCY_LINES;
  const batch = !tooMany && lines.length && !errors.length ? agencyBatch(lines) : null;
  const active = Boolean(text.trim());

  return (
    <div className={s.paste} id="vlozit" data-pilot-controls="">
      <div>
        <h3>Vložit z Excelu</h3>
        <p>V Excelu nebo Tabulkách Google označte buňky, zkopírujte je a vložte sem. Do jedné poptávky se vejde až {MAX_AGENCY_LINES} položek. Každý řádek představuje jeden výrobek pro jednu pobočku.</p>
        <p><strong>Výrobek · Šířka · Výška · Kusy</strong><br />Volitelně přidejte pobočku, materiál, dokončení a počet motivů. S názvy sloupců můžete pořadí změnit.</p>
        <div className={s.actions}>
          {!active && <button type="button" className={s.text} onClick={() => setText(agencyPasteExample)}>Vyzkoušet vzorová data</button>}
          <a className={s.text} href={"data:text/tab-separated-values;charset=utf-8,%EF%BB%BF" + encodeURIComponent(agencyPasteExample)}
            download="visibly-vzor-tisku.tsv">Stáhnout vzor pro Excel ↓</a>
        </div>
      </div>
      <div>
        <div className={s.topline}>
          <label htmlFor="excel-data">Zkopírované buňky</label>
          {text && <button type="button" className={s.text} onClick={() => setText("")}>Vyčistit pole</button>}
        </div>
        <textarea id="excel-data" value={text} onChange={event => setText(event.target.value)} spellCheck={false}
          placeholder={"Plachta   3000   1000   4   Ostrava\nFólie        2000   1000   6   Opava"}
          aria-invalid={active && !batch} aria-describedby="excel-vysledek" />
        <label className={s.units}>Rozměry bez uvedené jednotky
          <select value={unit} onChange={e => setUnit(e.target.value as typeof unit)}>
            <option>mm</option><option>cm</option><option>m</option>
          </select>
        </label>
        <div id="excel-vysledek" role="status" aria-atomic="true" className={s.feedback}>
          {!active ? <p>Po vložení uvidíte náhled. {existing > 0 && "Položky přidáme ke stávajícímu rozpisu."}</p> :
            tooMany ? <p>Rozpis už obsahuje {existing} z {MAX_AGENCY_LINES} položek. Vložte prosím méně řádků.</p> :
            errors.length ? <ul>{errors.map((error, i) => <li key={i}>{error}</li>)}</ul> :
            batch ? <>
              <h4>Ke kontrole · {batch.count} ks · {batch.areaLabel} m²</h4>
              <ol>{lines.map((line, i) =>
                <li key={i}><strong>{agencyProducts[line.product!]}{line.branch && " · " + line.branch}</strong>
                  <br/>{line.quantity} ks · {line.width} × {line.height} mm
                  {(line.material || line.finish || line.motifs) && <small>{[
                    line.material && agencyMaterials[line.product!][line.material],
                    line.finish && agencyFinishes[line.product!][line.finish],
                    line.motifs && "Motivy " + line.motifs,
                  ].filter(Boolean).join(" · ")}</small>}</li>)}</ol>
            </> : <p>Zkontrolujte názvy výrobků, rozměry a počty kusů.</p>}
        </div>
        <div className={s.actions}>
          <button type="button" className="btn btn--solid" disabled={!batch} onClick={() => submit(lines)}>
            {existing ? "Přidat k rozpisu" : "Vytvořit rozpis"}{batch ? " (" + lines.length + ")" : ""}
          </button>
          <button type="button" className={s.text} onClick={close}>Zrušit vložení</button>
        </div>
      </div>
    </div>
  );
}
