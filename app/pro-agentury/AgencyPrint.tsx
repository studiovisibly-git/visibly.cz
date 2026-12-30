"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useDateValidity } from "@/components/useDateValidity";
import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { registerProductInquiry } from "@/lib/product-inquiry";
import {
  agencyArtwork, agencyCount, agencyDate, agencyDelivery, agencyDimension, agencyFinishes,
  agencyInquiryUrl, agencyMaterials, agencyProducts, type AgencyOrder,
} from "@/lib/agency-order";
import { agencyBatch, MAX_AGENCY_BRANCH, MAX_AGENCY_LINES } from "@/lib/agency-batch";
import { agencyInquiryHref } from "@/lib/agency-draft";
import { citiesByRegion } from "@/lib/region-order";
import { branchKey, splitLine } from "@/lib/agency-allocation";
import { goTo, useAgencyCampaign } from "./useAgencyCampaign";
import { PasteTable } from "./PasteTable";
import { ItemList, Materials, number, OrderView } from "./OrderViews";
import { PrintJourney } from "./PrintJourney";
import s from "./AgencyPrint.module.css";

const preparation = {
  bannery: {
    text: "Připište měřítko PDF a způsob zavěšení. U plachty s oky nechte kolem textu a loga místo na lem. Přesný odstup vám potvrdíme podle uchycení.",
    href: "/tisk/bannery-a-plachty#uchyceni", label: "Jak banner uchytit",
  },
  folie: {
    text: "Pro výřez do tvaru přidejte samostatnou uzavřenou vektorovou křivku. U samolepek na archu uveďte, jestli počítáte jednotlivé samolepky, nebo celé archy.",
    href: "/tisk/samolepky-a-folie", label: "Možnosti výřezu",
  },
  desky: {
    text: "Do nákresu vyznačte středy montážních otvorů. U čirého plexiskla ukažte, odkud bude potisk vidět a kde má zůstat průhledný.",
    href: "/technologie/uv-tisk-na-desky#bila", label: "Bílá barva na průhledné desce",
  },
  plakaty: {
    text: "U každé verze pojmenujte PDF podle místa výlepu. Při tisku do rámu rozlišujte formát papíru a plochu, která po zaklapnutí lišt zůstane vidět.",
    href: "/tisk/plakaty", label: "Vybrat papír na plakáty",
  },
  tiskoviny: {
    text: "U skládaného letáku zadejte rozměr před složením a do zprávy připište výsledný formát. U oboustranného tisku dejte obě strany do jednoho PDF za sebou.",
    href: "/pruvodce/jak-pripravit-data-pro-tisk", label: "Spadávka a bezpečné okraje",
  },
  pos: {
    text: "Přidejte rozpis jedné sady. Stojánek, cenovky a letáky počítejte odděleně. U každé pobočky uveďte, kolik celých sad dostane.",
    href: "/tisk/pos-materialy", label: "Jak sestavit sadu",
  },
  jine: {
    text: "Stačí fotka místa a představa o velikosti. Připište, jestli bude tisk venku a z jaké vzdálenosti ho lidé uvidí.",
    href: "/tisk/velkoformatovy-tisk", label: "Velkoformátový tisk",
  },
};
const measures = [
  ["width", "Šířka v mm", "3000"],
  ["height", "Výška v mm", "1000"],
  ["quantity", "Počet kusů", "6"],
  ["motifs", "Počet motivů", "2"],
] as const;

function Choice<T extends string>({ name, label, options, value, placeholder, onChange, invalid }: {
  name: string;
  label: string;
  placeholder: string;
  invalid?: boolean;
  options: Record<T, string>;
  value: T | null;
  onChange: (selection: T | null) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select name={name} aria-invalid={invalid} aria-describedby={invalid ? "chyba-zadani" : undefined} value={value ?? ""} onChange={event => onChange(event.target.value as T || null)}>
        <option value="">{placeholder}</option>
        {(Object.keys(options) as T[]).map(id => <option key={id} value={id}>{options[id]}</option>)}
      </select>
    </label>
  );
}

function issues(order: AgencyOrder, today: string, incompleteDate: boolean) {
  const { width, height, quantity, motifs, date } = order;
  const dimensions: string[] = (["width", "height"] as const).filter(key => order[key] && !agencyDimension(order[key]));
  if (dimensions.length) {
    return { fields: dimensions, text: "Zadejte celé milimetry v rozmezí 1 až 999 999." };
  }
  if (Boolean(width) !== Boolean(height)) {
    return { fields: [width ? "height" : "width"], text: width ? "Doplňte výšku v milimetrech." : "Doplňte šířku v milimetrech." };
  }
  const counts: string[] = (["quantity", "motifs"] as const).filter(key => order[key] && !agencyCount(order[key]));
  if (counts.length) {
    return { fields: counts, text: "Počty zadávejte v celých číslech od 1 do 9 999 999." };
  }
  if (quantity && Number(motifs) > Number(quantity)) {
    return { fields: ["motifs"], text: "Motivů může být nejvýš tolik, kolik je kusů." };
  }
  if (incompleteDate || (date && (!agencyDate(date) || date < today))) {
    return { fields: ["date"], text: "Vyberte dnešní nebo budoucí datum, případně nechte termín otevřený." };
  }
  return null;
}

const cities = citiesByRegion.flatMap(group => group.cities);
const cleanBranch = (name: string) => name.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, " ");
const basics = ["product", "width", "height", "quantity"] as const;
const firstInvalid = () => {
  const field = document.querySelector<HTMLElement>('#zadani [aria-invalid="true"]');
  field?.focus({ preventScroll: true });
  field?.scrollIntoView({ block: "center" });
};

export function AgencyPrint({ children, scene }: { children: ReactNode; scene: ReactNode }) {
  const job = useAgencyCampaign();
  const { active, position, draft, line, lines, multi, full, patch, common, open, paste, map } = job;
  const [today, setToday] = useState("");
  const [required, setRequired] = useState(false);
  const [split, setSplit] = useState<{ branch: string; quantity: string } | null>(null);
  const { incompleteDate, resetDate, dateProps, dateKey } = useDateValidity();
  const { product } = line;
  const help = product && preparation[product];
  const overview = position === null;
  const series = multi || !!line.branch.trim() || !!line.installation || !!draft;
  const missing = basics.filter(key => !line[key]);
  const batch = agencyBatch(lines);
  const invalid = issues(line, today, incompleteDate);
  const error = invalid || ((required || series) && missing.length ?
    { fields: missing as string[], text: "Pro rozpis vyberte výrobek a doplňte oba rozměry i počet kusů." } : null);
  const dateError = invalid?.fields.includes("date") ? invalid.text : "";
  const href = error || split || paste ? null : series ? (batch && draft ? agencyInquiryHref(draft) : null) : agencyInquiryUrl(line);
  const moved = !invalid && !missing.length && split && splitLine(line, split.branch, split.quantity);
  const preview = moved && position !== null ? [...lines.slice(0, position), ...moved, ...lines.slice(position + 1)] : lines;

  useEffect(() => {
    const date = new Date();
    setToday(new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);
  const selected = paste || split || error ? "#zadani" : active ? href || "#zadani" : null;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function checkRow() {
    if (!invalid && !missing.length) return true;
    if (!dateError) setRequired(true);
    requestAnimationFrame(firstInvalid);
    return false;
  }

  function showExample() {
    if (active || paste || incompleteDate) goTo("zadani");
    else job.loadSample("jazz");
  }

  function startPaste() {
    if (job.hasItem && !checkRow()) return;
    job.setPaste(true);
    goTo("polozky-tisku");
  }

  function beginSplit() {
    if (!checkRow()) return;
    setSplit({ branch: "", quantity: String(Math.floor(Number(line.quantity) / 2)) });
    job.setMap(true);
    goTo("rozdeleni");
  }

  function selectBranch(branch: string) {
    if (split) setSplit({ ...split, branch: cleanBranch(branch) });
    else patch({ branch: cleanBranch(branch) });
  }

  function clearOrder() {
    setRequired(false);
    resetDate();
    job.clear();
  }

  function openMap() {
    job.setMap(true);
    goTo("prehled-vyroby");
  }

  function finishEditing() {
    if (!checkRow()) return;
    setRequired(false);
    open(null);
  }

  const editor = position !== null && <div key={position} className={s.appear}>
    <Choice name="tisk" label="Druh tisku" placeholder="Vyberte výrobek" options={agencyProducts} value={product}
      invalid={required && !product} onChange={product => patch({ product, material: null, finish: null })} />
    <div className={s.grid}>
      {measures.map(([key, title, placeholder]) => {
        const bad = Boolean((required || invalid) && error?.fields.includes(key));
        return (
          <label key={key} className="field">
            <span>{title}</span>
            <input type="text" inputMode="numeric" name={key} placeholder={"např. " + placeholder} autoComplete="off"
              aria-invalid={bad} aria-describedby={bad ? "chyba-zadani" : undefined} maxLength={14}
              value={line[key]} onChange={event => patch({ [key]: event.target.value.trim() })} />
          </label>
        );
      })}
    </div>
    {product && <div className={s.variants} key={product}>
      {product !== "jine" && <Choice name="material" label="Materiál" options={agencyMaterials[product]} placeholder="Nechám si poradit"
        value={line.material} onChange={material => patch({ material })} />}
      <Choice name="dokonceni" label="Dokončení" options={agencyFinishes[product]} placeholder="Domluvíme spolu"
        value={line.finish} onChange={finish => patch({ finish })} />
    </div>}
    <div id="rozdeleni" tabIndex={-1} className={s.anchor}>
      <div className={s.topline}>
        <label htmlFor="pobocka">{split ? "Původní pobočka" : "Město nebo pobočka"}</label>
        {!split && <button type="button" className={s.text} onClick={openMap}>Vybrat na mapě</button>}
      </div>
      <div className="field">
        <input id="pobocka" list="mesta" autoComplete="off" maxLength={MAX_AGENCY_BRANCH}
          value={line.branch} placeholder="např. Ostrava-Poruba" onChange={e => patch({ branch: cleanBranch(e.target.value) })} />
      </div>
      <datalist id="mesta">
        {Array.from(new Set([...lines.map(item => item.branch.trim()).filter(Boolean), ...cities])).map(name => <option key={name} value={name} />)}
      </datalist>
      <label className={s.install}>
        <input type="checkbox" checked={!!line.installation} onChange={e => patch({ installation: e.target.checked })} />
        Nacenit také montáž
      </label>
      {split ? <div className={s.split}>
        <h4>Rozdělit {line.quantity} ks</h4>
        <div className={s.topline}>
          <label htmlFor="dalsi-pobocka">Další pobočka</label>
          <button type="button" className={s.text} onClick={openMap}>Vybrat na mapě</button>
        </div>
        <div className="field">
          <input id="dalsi-pobocka" list="mesta" autoComplete="off" maxLength={MAX_AGENCY_BRANCH} value={split.branch}
            onChange={e => selectBranch(e.target.value)} placeholder="např. Opava" />
        </div>
        <label className="field">
          <span>Kolik kusů přesunout?</span>
          <input inputMode="numeric" maxLength={14} value={split.quantity} onChange={e => setSplit({ ...split, quantity: e.target.value.trim() })} />
        </label>
        <p role="status">{invalid || missing.length ? error?.text || "Doplňte údaje o výrobku." :
          !line.branch.trim() || !split.branch.trim() ? "Zadejte obě pobočky." :
          branchKey(line.branch) === branchKey(split.branch) ? "Zvolte dvě různé pobočky." :
          Number(line.motifs) > 1 ? "Pro více motivů použijte samostatné položky." :
          moved ? moved.map(row => row.branch + " · " + row.quantity + " ks").join("  /  ") :
          "Na každé pobočce musí zůstat alespoň jeden kus."}</p>
        <div className={s.actions}>
          <button type="button" className="btn btn--solid" disabled={!moved} onClick={() => {
            if (moved) { job.split(moved); setSplit(null); }
          }}>Potvrdit rozdělení</button>
          <button type="button" onClick={() => setSplit(null)} className={s.text}>Zrušit</button>
        </div>
      </div> : !full && Number(line.quantity) > 1 && (Number(line.motifs) > 1 ?
        <p className={s.note}>Pro různé motivy na více adresách zadejte každou pobočku jako samostatnou položku.</p> :
        <button type="button" className={s.text} onClick={beginSplit}>Rozdělit kusy mezi pobočky</button>)}
    </div>
  </div>;

  const feedback = (job.message || job.undo) && <div role="status" className={s.notice}>
    {job.message}
    {job.undo && <button type="button" className={s.text} onClick={() => {
      resetDate(); setSplit(null); setRequired(false); job.restore();
    }}>{job.undo.label}</button>}
  </div>;
  const removed = job.undo?.removed;

  return (
    <>
      <PrintJourney onExample={showExample} hasOrder={active || paste || incompleteDate}>{scene}</PrintJourney>
      {children}
      <section tabIndex={-1} aria-label="Konfigurátor tisku pro agentury"
        className={["container", hub.handover, s.section].join(" ")} id="zadani" data-pilot-sequence="reading">
        <SectionHead title="Co potřebujete nacenit?" text="Zadejte jeden výrobek nebo vložte celou tabulku. Spočítáme plochu tisku podle materiálů i poboček." />
        <div data-inquiry-clearance="">
          <div className={s.tools} data-pilot-controls="">
            {!paste && !split && !full && <button type="button" className="btn" onClick={startPaste}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="2" y="3" width="16" height="14" rx="1"/><path d="M2 8h16M2 12.5h16M8 3v14" />
              </svg>
              Vložit z Excelu</button>}
            {!active && !paste && !incompleteDate && !required && <button type="button" className={s.text} onClick={() => job.loadSample("excel")}>Vyzkoušet kampaň 38 m²</button>}
            {(active || required || incompleteDate) && !paste && !split && <button type="button" className={s.text} onClick={clearOrder}>Vymazat zadání</button>}
          </div>
          <div id="polozky-tisku" tabIndex={-1} className={s.anchor}>
            {paste && <PasteTable existing={job.hasItem ? lines.length : 0} submit={rows => {
              setRequired(false); job.insert(rows);
            }} close={() => open(position)} />}
          </div>
          <div className={s.layout} hidden={paste}>
            <div className={s.controls} data-pilot-enter data-pilot-controls="">
              {removed === undefined && feedback}
              {overview ? <>
                <div className={s.rowTitle}>
                  <div><h3>Rozpis zakázky</h3>
                    {batch && <p className={s.subtotal}>{number(batch.count)} ks · {batch.areaLabel} m²</p>}
                  </div>
                  <button type="button" className={s.text} onClick={() => goTo("soucet-tisku")}>K součtu ↓</button>
                </div>
                <ItemList lines={lines} edit={i => open(i)} remove={multi ? job.remove : clearOrder}
                  removed={removed} feedback={feedback} />
              </> : <>
                {multi && <div className={s.rowTitle}>
                  <h3>Položka {position + 1} z {lines.length}</h3>
                  <button type="button" className={s.text} onClick={() => {
                    setRequired(false); setSplit(null); job.remove(position); goTo("polozky-tisku");
                  }}>Odebrat položku</button>
                </div>}
                {editor}
              </>}
              <p id="chyba-zadani" role="alert" className={s.error}>{!dateError && (required || invalid) && error?.text}</p>
              {!split && <div className={s.actions}>
                {!overview && series && <button type="button" className="btn btn--solid" onClick={finishEditing}>Zobrazit rozpis</button>}
                {!full && <button type="button" className="btn" onClick={() => {
                  if (checkRow()) { setRequired(false); job.add(false); }
                }}>+ Přidat výrobek</button>}
                {!overview && !full && job.hasItem && <button type="button" className={s.text} onClick={() => {
                  if (checkRow()) { setRequired(false); job.add(true); }
                }}>Kopírovat položku</button>}
              </div>}
              {full && <p className={s.note}>V jednom rozpisu může být nejvýše {MAX_AGENCY_LINES} položek.</p>}
            </div>

            <OrderView lines={preview} position={position} target={split?.branch ?? line.branch}
              onPick={selectBranch} showMap={map} changeView={job.setMap}
              onAdd={full || invalid ? undefined : city => job.add(false, city)} />

            <div className={s.finish} hidden={!!split}>
              <h3>Podklady a předání</h3>
              <Choice name="data" label="Tisková data" options={agencyArtwork} placeholder="Stav podkladů"
                value={line.artwork} onChange={artwork => common({ artwork })} />
              <Choice name="predani" label="Předání" options={agencyDelivery} placeholder="Kam s hotovým tiskem?"
                value={line.delivery} onChange={delivery => common({ delivery })} />
              <label className="field">
                <span>Kdy má být tisk u příjemce?</span>
                <input key={dateKey} {...dateProps} type="date" name="termin" value={line.date} min={today}
                  aria-invalid={Boolean(dateError)}
                  aria-describedby={dateError ? "chyba-terminu" : undefined}
                  onChange={e => common({ date: e.target.value })} />
              </label>
              <p id="chyba-terminu" role="alert" className={s.error}>{dateError}</p>
              <div id="soucet-tisku" tabIndex={-1} className={s.anchor} data-inline-inquiry="">
                <div className={s.total} role="status" aria-atomic="true">
                  {batch && <h3 key={batch.areaLabel}>{number(batch.count)} ks · {batch.areaLabel} m² tisku</h3>}
                  {batch && <Materials lines={lines} area={batch.area} />}
                  <p>{series && !batch ? "U každé položky potřebujeme výrobek, rozměry v mm a počet kusů." :
                    line.delivery === "klient" ? "Počítáme s neutrálním balením. Dodací list můžete přidat k podkladům." :
                    "Cenu tisku, dokončení i dopravy vám rozepíšeme v nabídce. Odkaz na podklady doplníte v dalším kroku."}</p>
                </div>
                {href ? <Link prefetch={false} className="btn btn--solid btn--lg" href={href}>Nacenit zakázku pro klienta</Link> :
                  <button type="button" className="btn btn--solid btn--lg" onClick={() => {
                    const index = lines.findIndex(row => !agencyBatch([row]));
                    if (overview && index >= 0) open(index);
                    if (!invalid) setRequired(true);
                    requestAnimationFrame(firstInvalid);
                  }}>{invalid ? "Opravit zadání" : "Doplnit položku"}</button>}
                {!overview && help && <div className={s.help}>
                  <h4>Co připsat k datům</h4>
                  <p>{help.text}</p>
                  <Link className="arrow-link" href={help.href}><LinkLabel>{help.label}</LinkLabel></Link>
                </div>}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
