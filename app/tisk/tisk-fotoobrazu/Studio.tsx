"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { photoCm, photoCount, photoFinishes, photoInquiryUrl, type PhotoFinish } from "@/lib/photo-order";
import { photoCrop, type Room } from "@/lib/photo-preview";
import { Crop, Rooms, Wall, type Picture, type Position } from "./Preview";
import s from "./Studio.module.css";

const example: Picture = { src: "/images/fotoobrazy/pobrezi.webp", px: 1536, py: 1024 };
const center = { cropX: 50, cropY: 50, zoom: 100 };
const initial = { width: "120", height: "80", count: "1", finish: "na-ramu" as PhotoFinish, ...center };
type Selection = typeof initial;

function usePhoto() {
  const [values, set] = useState(initial);
  const [room, choose] = useState<Room>("obyvak");
  const [own, replace] = useState<Picture | null>(null);
  const [mode, show] = useState<"wall" | "crop">("wall");
  const source = own ?? example;
  const width = photoCm(values.width), height = photoCm(values.height), count = photoCount(values.count);
  const preview = { width: width ?? 120, height: height ?? 80, source, position: values, finish: values.finish };
  const quality = photoCrop(source.px, source.py, preview.width, preview.height, values.zoom);
  const href = width && height && count ? photoInquiryUrl({ ...values, original: !!own, ppi: quality.ppi }) : null;
  useEffect(() => () => { if (own) URL.revokeObjectURL(own.src); }, [own]);
  const selected = values === initial ? null : href;
  useEffect(() => selected ? registerProductInquiry(selected) : undefined, [selected]);
  function edit(patch: Partial<Selection>) { set(current => ({ ...current, ...patch })); }
  function change(picture: Picture | null) {
    replace(picture);
    edit(center);
    show(picture ? "crop" : "wall");
  }
  return { values, edit, room, choose, own, change, mode, show, width, height, count, preview, quality, href };
}
const Context = createContext<ReturnType<typeof usePhoto> | null>(null);
export function PhotoProvider({ children }: { children: ReactNode }) {
  const studio = usePhoto();
  return <Context.Provider value={studio}>{children}</Context.Provider>;
}

function FinishPicker({ compare }: { compare?: { bare: boolean; hide: (bare: boolean) => void } }) {
  const { values, edit, show } = useContext(Context)!;
  function select(finish: PhotoFinish) {
    edit({ finish });
    if (compare) compare.hide(false);
    else show("wall");
  }
  return <div role="group" aria-label={compare ? "Porovnání na stěně" : "Provedení fotoobrazu"}
    className={compare ? s.compare : s.finishes}>
    {compare && <button type="button" aria-pressed={compare.bare}
      onClick={() => compare.hide(true)}>Bez obrazu</button>}
    {(["na-ramu", "do-ramu"] as const).map(finish =>
      <button key={finish} type="button" aria-pressed={!compare?.bare && values.finish === finish}
        aria-label={photoFinishes[finish]} onClick={() => select(finish)}>
        {compare ? (finish === "na-ramu" ? "Na rámu" : "Do rámu") : photoFinishes[finish]}
      </button>)}
  </div>;
}

export function PhotoHero() {
  const { preview, room, choose, count, width, height, own, edit } = useContext(Context)!;
  const [bare, hide] = useState(false);
  useEffect(() => hide(false), [room, width, height, count, own, preview.finish]);
  return <figure className={s.hero} data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
    <div className={s.wall}>
      <Wall {...preview} room={room} count={count ?? 1} bare={bare} hero />
      <FinishPicker compare={{ bare, hide }} />
    </div>
    <figcaption>
      <Rooms active={room} choose={choose} />
      <button className={s.resize} type="button" onClick={() => {
        edit(width === 80 && height === 60 ? {width:"120",height:"80"} : {width:"80",height:"60"});
        hide(false);
      }} aria-label={`Změnit velikost obrazu, nyní ${preview.width} × ${preview.height} cm`}>
        <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true">
          <path d="M3 9v8h8M3 17 17 3M9 3h8v8" />
        </svg>
        {preview.width} × {preview.height} cm
      </button>
    </figcaption>
  </figure>;
}

function FilePicker() {
  const { own, change } = useContext(Context)!;
  const input = useRef<HTMLInputElement>(null);
  const current = useRef(0);
  const [error, fail] = useState("");
  const [busy, wait] = useState(false);
  useEffect(() => () => { current.current++; }, []);
  async function pick(file?: File) {
    if (!file) return;
    const id = ++current.current;
    fail("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 32*1024*1024) {
      fail("Pro náhled zvolte JPG, PNG nebo WebP do 32 MB. U jiného formátu pošlete odkaz na originál v poptávce.");
      return;
    }
    const url = URL.createObjectURL(file);
    wait(true);
    try {
      const photo = new Image();
      photo.src = url;
      await photo.decode();
      if (!photo.naturalWidth || !photo.naturalHeight) throw new Error();
      if (current.current !== id) { URL.revokeObjectURL(url); return; }
      change({ src: url, px: photo.naturalWidth, py: photo.naturalHeight });
    } catch {
      URL.revokeObjectURL(url);
      if (current.current === id) fail("Fotku se nepodařilo otevřít. Zkuste jiný snímek ve formátu JPG, PNG nebo WebP.");
    } finally {
      if (current.current === id) wait(false);
    }
  }
  return <div className={s.picker} data-original={!!own}>
    <input ref={input} hidden type="file" accept="image/jpeg,image/png,image/webp" aria-label="Fotka pro náhled"
      onChange={e => { void pick(e.target.files?.[0]); e.target.value = ""; }} />
    <button className={s.upload} type="button" onClick={() => input.current?.click()} disabled={busy}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 16V3m-6 6 6-6 6 6M3 15v6h18v-6"/></svg>
      {busy ? "Načítám fotku…" : own ? "Změnit fotku" : "Vybrat vlastní fotku"}
    </button>
    {own && <button className={s.remove} type="button" disabled={busy} onClick={() => { change(null); fail(""); }}>Odebrat</button>}
    {error && <p role="alert">{error}</p>}
    <p className={s.small}>{own ? `${own.px} × ${own.py} px. Fotka zůstává ve vašem zařízení.` : "JPG, PNG nebo WebP do 32 MB. Fotka zůstane ve vašem zařízení."}</p>
  </div>;
}

function Monitor() {
  const { preview, room, choose, edit, mode, show, count, width, height, own, quality, values } = useContext(Context)!;
  function move(patch: Partial<Position>) { edit(patch); }
  return <div data-pilot-enter className={s.monitor}>
    <div className={s.toggle} role="group" aria-label="Režim náhledu">
      <button type="button" aria-pressed={mode === "wall"} onClick={() => show("wall")}>Na stěně</button>
      <button type="button" aria-pressed={mode === "crop"} onClick={() => show("crop")}>Výřez</button>
      <span>{own ? "Vaše fotka" : "Ukázková fotka"}</span>
    </div>
    {!width || !height ? <div className={s.invalid}>Doplňte oba rozměry obrazu.</div> :
      mode === "crop" ? <Crop {...preview} move={move} /> : <>
        <Wall {...preview} room={room} count={count ?? 1} />
        <Rooms active={room} choose={choose} />
      </>}
    {width && height && <>
      <div className={s.zoom}>
        <label htmlFor="zoom">Přiblížení <output>{values.zoom} %</output></label>
        <input id="zoom" type="range" min="100" max="250" step="1" value={values.zoom}
          onChange={e => edit({zoom:+e.target.value})} />
        <button type="button" onClick={() => edit(center)}>Obnovit výřez</button>
      </div>
      <div className={s.quality} aria-live="polite">
        <strong>{quality.pixelsX} × {quality.pixelsY} px</strong>
        <span>{quality.ppi || "< 1"} PPI</span>
      </div>
      <p className={s.small}>{!own ? "Výpočet pro zmenšenou ukázku. Vyberte vlastní fotku a uvidíte, kolik bodů na palec (PPI) zůstane po ořezu." : <>Rozlišení po ořezu. {quality.ppi < 100
        ? "Pro víc detailů zkuste menší obraz nebo snímek s více pixely."
        : "Čím víc bodů na palec (PPI), tím jemnější detail může tisk zachytit."} Ostrost ověříme z originálu.</>}</p>
    </>}
  </div>;
}

export function Planner() {
  const { values, width, height, count, edit, href, own, show } = useContext(Context)!;
  const series = count !== null && count > 1;
  return <div className={s.planner}>
    <div className={s.first} data-pilot-enter>
      <FilePicker />
      <FinishPicker />
      <p className={s.finishHint} aria-live="polite">{values.finish === "na-ramu"
        ? "Rám je skrytý pod plátnem. Fotka sahá až do krajů."
        : "Máte už rám? Změřte původní fotku uvnitř."}</p>
      <div className={s.sizes} role="group" aria-label="Vybrat formát v centimetrech">
        {[[40,30],[60,60],[80,60],[120,80]].map(([w,h]) =>
          <button type="button" key={w} aria-pressed={width===w && height===h}
            onClick={() => edit({width:String(w),height:String(h)})}>{w} × {h}</button>)}
      </div>
    </div>
    <Monitor />
    <div className={s.form} data-pilot-enter>
      <div className={s.dimensions}>
        <label>Šířka v cm<input inputMode="numeric" name="width" value={values.width} aria-invalid={!width} aria-describedby={!width ? "chyba-rozmeru" : undefined} onChange={e => edit({width:e.target.value})} /></label>
        <button type="button" aria-label="Prohodit šířku a výšku" onClick={() => edit({width:values.height, height:values.width})}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 8h17l-5-5M21 16H4l5 5"/></svg>
        </button>
        <label>Výška v cm<input inputMode="numeric" name="height" value={values.height} aria-invalid={!height} aria-describedby={!height ? "chyba-rozmeru" : undefined} onChange={e => edit({height:e.target.value})} /></label>
        <label>Počet kusů<input inputMode="numeric" name="count" value={values.count} aria-invalid={!count} aria-describedby={!count ? "chyba-poctu" : undefined} onChange={e => edit({count:e.target.value})} /></label>
      </div>
      {(!width || !height) && <p role="alert" id="chyba-rozmeru">Do náhledu zadejte celé centimetry od 10 do 200. Jiné rozměry s vámi domluvíme <Link href={photoInquiryUrl(null)}>v poptávce</Link>.</p>}
      {!count && <p role="alert" id="chyba-poctu">Zadejte počet od 1 do 9 999 kusů.</p>}
      <div className={s.toggle} role="group" aria-label="Rozsah tisku">
        <button type="button" aria-pressed={count === 1} onClick={() => edit({count:"1"})}>Jeden obraz</button>
        <button type="button" aria-pressed={series} onClick={() => { if (!series) edit({count:"2"}); show("wall"); }}>Série</button>
      </div>
      <p>{series ? "Počítáme s obrazy stejné velikosti. Do poptávky připište, kolik různých motivů chcete a kam přijdou." : "Pro fotku nad pohovkou změřte volnou plochu od opěradla. U dárku nám připište datum předání."}</p>
      {href ? <>
        <Link prefetch={false} href={href} className="btn btn--solid btn--lg">{series ? "Nacenit sérii fotoobrazů" : "Posoudit fotku pro tisk obrazu"}</Link>
        <p className={s.small}>{own ? "Do poptávky přeneseme provedení, rozměry, počet i nastavení výřezu. Odkaz na originál doplníte v dalším kroku." : "Přeneseme provedení, rozměry a počet kusů. Odkaz na fotku můžete doplnit později."}</p>
      </> : <CorrectInquiry sectionId="zadani" describedBy={!width || !height ? "chyba-rozmeru" : "chyba-poctu"} />}
    </div>
  </div>;
}

export function SeriesLink() {
  const { count, edit, choose, show } = useContext(Context)!;
  return <a className="btn btn--solid btn--lg" href="#zadani" onClick={() => {
    if (!count || count < 2) edit({count:"2"});
    choose("hotel");
    show("wall");
  }}>Vyzkoušet sérii</a>;
}
