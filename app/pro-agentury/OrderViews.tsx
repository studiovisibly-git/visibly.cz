import Image from "next/image";
import { useState, type ReactNode } from "react";
import { AgencyMap } from "@/components/AgencyMap";
import { PrintProof } from "@/components/SizeStudy";
import { agencyDimension, agencyFinishes, agencyMaterials, agencyProducts } from "@/lib/agency-order";
import type { AgencyLine } from "@/lib/agency-batch";
import { branchKey, lineArea, printGroups } from "@/lib/agency-allocation";
import { branchCity, citiesByRegion } from "@/lib/region-order";
import sheet from "@/components/SheetFields.module.css";
import { Jazz } from "./Jazz";
import { goTo } from "./useAgencyCampaign";
import s from "./AgencyPrint.module.css";

const format = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 6 });
export const number = (value: number) => format.format(value);

function Proof({ line }: { line: AgencyLine }) {
  const width = agencyDimension(line.width);
  const height = agencyDimension(line.height);
  const w = width && height ? width : 3000;
  const h = width && height ? height : 1000;
  const area = lineArea(line);
  const blue = branchCity(line.branch) === "Ostrava";
  const hem = area && line.finish === "lem-oka" ? (w + h) * 2 * Number(line.quantity) / 1000 : 0;
  return (
    <div className={s.appear}>
      <PrintProof w={w} h={h} unit="mm">
        <svg viewBox={w >= h * 2.45 ? "0 0 600 200" : "0 0 360 360"} preserveAspectRatio="xMidYMid slice" focusable="false">
          {w >= h * 2.45 ? <Jazz blue={blue} label={line.branch.trim().slice(0, 15) || "Opava"} /> :
            <g>
              <rect width="360" height="360" fill={blue ? "#41b5f1" : "#ff5524"} />
              <circle cx="180" cy="180" r="151" fill="#161615" />
              {Array.from({ length: 10 }, (_, i) => <circle key={i} cx="180" cy="180" r={67 + i * 8} fill="none" stroke="#fff4d8" opacity=".22" />)}
              <circle cx="180" cy="180" r="57" fill="#fff4d8" />
              <circle cx="180" cy="180" r="8" fill="#161615" />
              {[0,1,2,3].map(i => <path key={i} d={"M-12 " + (281+i*12) + "Q79 " + (211+i*12) + " 164 " + (236+i*12) + "T385 " + (156+i*15)} fill="none" stroke="#fff4d8" strokeWidth="7" />)}
            </g>}
        </svg>
      </PrintProof>
      <p className={s.caption}>{area ? <strong>{number(Number(line.quantity))} ks · {number(area)} m²{hem > 0 && " · " + number(hem) + " m lemu"}</strong>
        : width && height ? "Rozměr jednoho kusu" : "Ukázka motivu · zadejte vlastní rozměry"}</p>
    </div>
  );
}

export function OrderView({ lines, position, target, onPick, showMap, changeView, onAdd }: {
  lines: AgencyLine[]; position: number | null; target: string; onPick: (city: string) => void;
  showMap: boolean; changeView: (map: boolean) => void;
  onAdd?: (city: string) => void;
}) {
  const [focus, setFocus] = useState("");
  const destinations = printGroups(lines, "branch");
  const overview = position === null;
  const selected = overview ? focus : target;
  const city = branchCity(selected);
  const map = overview || showMap;
  const stop = destinations.filter(row => city && branchCity(row.branch) === city);
  return (
    <div className={s.summary} id="prehled-vyroby" tabIndex={-1}>
      {overview ? <h3>Rozdělení po pobočkách</h3> :
        <div className={s.switch} role="group" aria-label="Náhled položky">
          <button type="button" aria-pressed={!map} onClick={() => changeView(false)}>Formát tisku</button>
          <button type="button" aria-pressed={map} onClick={() => changeView(true)}>Mapa poboček</button>
        </div>}
      {map ? <div className={s.appear}>
        <div className={s.map}>
          <AgencyMap destinations={destinations} selected={selected} onSelect={overview ? setFocus : onPick} />
        </div>
        {overview && <label className={sheet.stock}>
          <span className="sr-only">Město na mapě poboček</span>
          <select value={city ?? ""} onChange={event => setFocus(event.target.value)}>
            <option value="">Vybrat město ze seznamu</option>
            {citiesByRegion.map(region => (
              <optgroup key={region.name} label={region.name}>
                {region.cities.map(name => <option key={name}>{name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>}
        <p className={s.caption} role="status">
          {overview ? (city ? <strong>{city} · {stop.length ?
            number(stop.reduce((n, d) => n + d.count, 0)) + " ks · " + number(stop.reduce((n, d) => n + d.area, 0)) + " m²"
            : "zatím bez zásilky"}</strong> :
            "Na mapě nebo v seznamu vyberte město pro součet zásilek.") :
            <>{target && <strong>{target} · </strong>}Klepnutím na mapu vyberete město.</>}
        </p>
        {overview && city && onAdd && <button type="button" className={s.text} onClick={() => onAdd(city)}>+ Přidat výrobek pro toto město</button>}
        {!overview && <button type="button" className={s.text + " " + s.back} onClick={() => goTo("rozdeleni")}>Zpět k položce ↑</button>}
        <dl className={s.stops}>
          {destinations.map(({ branch, count, area }) =>
            <div key={branch} data-current={Boolean(city && branchCity(branch) === city) || (branch && branchKey(branch) === branchKey(selected)) || undefined}>
              <dt>{branch || "Bez pobočky"}</dt><dd>{number(count)} ks · {number(area)} m²</dd>
            </div>)}
        </dl>
      </div> : <Proof line={lines[position]} />}
    </div>
  );
}

const samples = {
  bannery: "technologie/vzorek-oko", folie: "technologie/solvent-role-media", desky: "technologie/vzorek-sendvicove-desky",
  plakaty: "plakaty/serie", tiskoviny: "tiskoviny/vizitky", pos: "pos/regal", jine: "agentury/natisky",
};

export function ItemList({ lines, edit, remove, removed, feedback }: {
  lines: AgencyLine[]; edit: (i: number) => void; remove: (i: number) => void;
  removed?: number; feedback: ReactNode;
}) {
  const rows: (AgencyLine | null)[] = [...lines];
  if (removed !== undefined) rows.splice(removed, 0, null);
  function removeRow(i: number) {
    const before = document.getElementById("polozka-" + i)?.getBoundingClientRect().top;
    remove(i);
    requestAnimationFrame(() => {
      const notice = document.getElementById("odebrano");
      if (!notice) return;
      if (before !== undefined && before > 0) {
        window.scrollBy({ top: notice.getBoundingClientRect().top - before, behavior: "instant" });
      }
      notice.querySelector("button")?.focus({ preventScroll: true });
    });
  }
  return (
    <ol className={s.items} aria-label="Položky tisku">
      {rows.map((line, row) => {
        if (!line) return <li id="odebrano" key="undo" className={s.removed}>{feedback}</li>;
        const i = removed !== undefined && row > removed ? row - 1 : row;
        const { product, material, finish, branch, quantity, width, height } = line;
        const name = product && agencyProducts[product];
        const area = lineArea(line);
        return (
          <li key={row} style={{ animationDelay: Math.min(i, 6) * 42 + "ms" }}>
            <button id={"polozka-" + i} type="button" onClick={() => edit(i)} className={s.edit}>
              <span className="sr-only">Upravit položku {i + 1} · </span>
              {product && <Image className={s.sample} src={"/images/" + samples[product] + ".webp"} alt="" width={56} height={56} />}
              <span><span aria-hidden="true" className={s.index}>{String(i+1).padStart(2, "0")} </span><strong>{name || "Doplňte výrobek"}</strong>{branch && <span className={s.address}>{branch}</span>}
                <small>{[product && material && agencyMaterials[product][material], product && finish && agencyFinishes[product][finish], line.installation && "Montáž"].filter(Boolean).join(" · ")}</small>
                <small>{width} × {height} mm{line.motifs && " · Motivy " + line.motifs}</small>
              </span>
              <span className={s.amount}>{quantity} ks<br/>{area !== null && number(area) + " m²"}<small aria-hidden="true">Upravit</small></span>
            </button>
            <button className={s.remove} type="button" onClick={() => removeRow(i)} aria-label={"Odebrat položku " + (i + 1)}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M2 5h16M7 5V2h6v3m-9 0 1 13h10l1-13M8 8v7m4-7v7" />
              </svg>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export function Materials({ lines, area }: { lines: AgencyLine[]; area: number }) {
  return (
    <dl className={s.materials} aria-label="Plocha podle materiálu">
      {printGroups(lines, "material").map(({ branch, area: size, count }) =>
        <div key={branch}>
          <dt>{branch}</dt><dd>{number(count)} ks · {number(size)} m²</dd>
          <div className={s.meter} aria-hidden="true"><i style={{ width: size / area * 100 + "%" }} /></div>
        </div>)}
    </dl>
  );
}
