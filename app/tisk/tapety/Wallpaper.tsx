"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { wallpaperUrl, type Wallpaper } from "@/lib/wallpaper";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { Mural, imageSize, type Artwork, type Crop } from "./Mural";
import s from "./Wallpaper.module.css";

function sample(src: string, name: string) {
  // Jeden malý soubor pro kolečko i první snímky rozvíjení na pomalé síti.
  const preview = getImageProps({ src, width: 120, height: 80, alt: "" }).props.src;
  return { src, preview, ratio: 1.5, name };
}

const examples = {
  les: sample("/images/tapety/les.webp", "Horský les"),
  kvetiny: sample("/images/tapety/kvetiny.webp", "Květy"),
  tvary: sample("/images/tapety/tvary.webp", "Geometrie"),
};
const presets = Object.keys(examples) as (keyof typeof examples)[];
const labels = { les: "Les", kvetiny: "Květy", tvary: "Tvary" };
const center = { x: 50, y: 50, zoom: 100 };
const format = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 4 });
const percent = (v: number) => Math.round(Math.max(0, Math.min(100, v)));
const start: Wallpaper = {
  ...center, width: 400, height: 260, motif: "les", surface: "nevim", install: false,
};
type Studio = {
  art: Artwork;
  selection: Wallpaper;
  edit: (changes: Partial<Wallpaper>) => void;
  upload: (image: Artwork) => void;
  changed: boolean;
};
const Context = createContext<Studio | null>(null);

export function WallpaperProvider({ children }: { children: ReactNode }) {
  const [selection, set] = useState(start);
  const [own, setOwn] = useState<Artwork>();
  useEffect(() => () => { if (own) URL.revokeObjectURL(own.src); }, [own]);
  function edit(changes: Partial<Wallpaper>) {
    set(current => ({ ...current, ...changes }));
  }
  function upload(image: Artwork) {
    setOwn(image);
    edit({ motif: "vlastni", ...center });
  }
  const art = selection.motif === "vlastni" ? own! : examples[selection.motif];
  return <Context.Provider value={{ art, selection, edit, upload, changed: selection !== start }}>{children}</Context.Provider>;
}

function Motifs({ hero, onPick, children }: { hero?: boolean; onPick?: () => void; children?: ReactNode }) {
  const { selection, edit } = useContext(Context)!;
  return (
    <div role="group" aria-label="Motiv tapety" className={hero ? s.samples : s.swatches}>
      {presets.map(key => (
        <button type="button" key={key} aria-pressed={key === selection.motif} aria-label={hero ? examples[key].name : labels[key]}
          onClick={() => { onPick?.(); edit({ motif: key, ...center }); }}>
          <Image unoptimized src={examples[key].preview} width={120} height={80} alt="" />
          {!hero && <span>{labels[key]}</span>}
        </button>
      ))}
      {children}
    </div>
  );
}

function Replay({ onClick }: { onClick: () => void }) {
  return (
    <button className={s.replay} type="button" onClick={onClick}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M4 10a8.3 8.3 0 1 1 1.5 7M4 4v6h6" />
      </svg>
      Přehrát lepení
    </button>
  );
}

export function WallpaperHero() {
  const { art, selection } = useContext(Context)!;
  const [bare, setBare] = useState(false);
  useEffect(() => setBare(false), [art.src]);
  const [replay, setReplay] = useState(0);
  return (
    <figure className={s.hero} data-pilot-enter data-inquiry-clearance="">
      <div className={s.room}>
        <Mural art={art} room aspect={1254 / 1063} strips={4} crop={center} replay={replay} bare={bare} />
        <button className={s.compare} type="button" onClick={() => setBare(!bare)}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M9 1v16M7 3H1.5v12H7M11 3h5.5v12H11" />
          </svg>
          {bare ? "S tapetou" : "Bez tapety"}
        </button>
      </div>
      <figcaption data-pilot-controls="">
        <div>
          <span aria-live="polite">Návrh interiéru · {bare ? "Před lepením" : art.name}</span>
          <Replay onClick={() => { setBare(false); setReplay(replay + 1); }} />
        </div>
        <Motifs hero onPick={() => setBare(false)} />
      </figcaption>
      {selection.motif === "vlastni" && <a className="arrow-link" href="#navrh">Upravit vlastní motiv ↓</a>}
    </figure>
  );
}

function LocalImage() {
  const [error, setError] = useState("");
  const { selection, upload } = useContext(Context)!;
  const file = useRef<HTMLInputElement>(null);
  const pending = useRef(0);
  useEffect(() => () => { pending.current++; }, []);
  async function read(image: File) {
    const id = ++pending.current;
    setError("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(image.type) || image.size > 20 * 1024 * 1024) {
      setError("Vyberte fotku JPG, PNG nebo WebP do 20 MB.");
      return;
    }
    const src = URL.createObjectURL(image);
    const photo = new window.Image();
    photo.src = src;
    try {
      await photo.decode();
      if (id !== pending.current) { URL.revokeObjectURL(src); return; }
      upload({ src, ratio: photo.naturalWidth / photo.naturalHeight, name: "Vlastní motiv" });
    } catch {
      URL.revokeObjectURL(src);
      if (id === pending.current) setError("Obrázek se nepodařilo otevřít. Zkuste jiný JPG, PNG nebo WebP.");
    }
  }
  return (
    <>
      <Motifs onPick={() => { pending.current++; setError(""); }}>
        <button type="button" onClick={() => file.current?.click()} aria-pressed={selection.motif === "vlastni"}>
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M20 30h20M30 20v20" strokeWidth="1.6" />
          </svg>
          <span>Vlastní</span>
        </button>
      </Motifs>
      <input hidden ref={file} type="file" aria-label="Vybrat vlastní motiv" accept="image/jpeg,image/png,image/webp"
        onChange={e => { const selected = e.target.files?.[0]; if (selected) void read(selected); e.target.value = ""; }} />
      {error && <p className={s.error} role="alert">{error}</p>}
      <p className={s.note}>{selection.motif === "vlastni"
        ? "Fotka zůstává u vás. Do poptávky přidejte odkaz na originál."
        : "Vlastní fotku (JPG, PNG, WebP do 20 MB) uvidíte jen vy."}</p>
    </>
  );
}

function LayoutPreview({ count }: { count: number }) {
  const { art, selection, edit } = useContext(Context)!;
  const { width, height, zoom, x, y } = selection;
  const aspect = width / height;
  const size = imageSize(aspect, art.ratio, zoom);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const [seams, setSeams] = useState(true);
  const [replay, setReplay] = useState(0);
  const showNumbers = count <= 8 && aspect > count * .12 && aspect < 6;
  function pan(dx: number, dy: number) {
    const patch: Partial<Crop> = {};
    if (size.width > 1.001) patch.x = percent(x + dx);
    if (size.height > 1.001) patch.y = percent(y + dy);
    edit(patch);
  }
  return (
    <div className={s.preview}>
      <div className={s.drawing}>
        <div className={s.bounds}>
          <div className={s.sheet} style={{ width: Math.min(1, aspect / 1.5) * 100 + "%", aspectRatio: aspect }}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x, y, left: e.clientX, top: e.clientY };
            }}
            onLostPointerCapture={() => { drag.current = null; }}
            onPointerMove={e => {
              if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const { width, height } = e.currentTarget.getBoundingClientRect();
              const base = drag.current;
              edit({
                x: size.width > 1.001 ? percent(base.x - 100 * (e.clientX - base.left) / (width * (size.width - 1))) : x,
                y: size.height > 1.001 ? percent(base.y - 100 * (e.clientY - base.top) / (height * (size.height - 1))) : y,
              });
            }}>
            <Mural art={art} crop={selection} aspect={aspect} strips={count} replay={replay} />
            <div className={s.strips} aria-hidden="true" data-seams={seams}>
              {Array.from({ length: count }, (_, i) => <div key={i}>{showNumbers && <span>{i + 1}</span>}</div>)}
            </div>
            <span className={s.across}>{width} cm</span>
            <span className={s.up}>{height} cm</span>
          </div>
        </div>
      </div>
      <div className={s.tools}>
        <label><input type="checkbox" checked={seams} onChange={() => setSeams(!seams)} />Ukázat pruhy</label>
        <Replay onClick={() => setReplay(replay + 1)} />
      </div>
      <div className={s.zoom}>
        <label htmlFor="priblizeni">Přiblížení</label>
        <input type="range" id="priblizeni" min="100" max="200" value={zoom} aria-valuetext={zoom + " %"}
          onChange={event => edit({ zoom: Number(event.target.value) })} />
        <output htmlFor="priblizeni">{zoom} %</output>
      </div>
      <div className={s.pan}>
        <div role="group" aria-label="Posunout motiv">
          {([["doleva", 5, 0], ["doprava", -5, 0], ["nahoru", 0, 5], ["dolů", 0, -5]] as const).map(([label, dx, dy], i) =>
            <button type="button" key={label} aria-label={"Posunout " + label}
              disabled={dx ? size.width <= 1.001 || percent(x + dx) === x : size.height <= 1.001 || percent(y + dy) === y}
              onClick={() => pan(dx, dy)}>
              <svg width="21" height="21" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"
                style={{ transform: "rotate(" + [180, 0, -90, 90][i] + "deg)" }}>
                <path d="M3 11h16m-7-7 7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
        <button type="button" onClick={() => edit(center)}>Obnovit výřez</button>
      </div>
      <p className={s.note}>Po přiblížení posuňte motiv tahem nebo šipkami. Pruhy v náhledu mají nejvýš 100 cm. Skutečné spoje a přesahy navrhneme podle materiálu.</p>
    </div>
  );
}

const dimensions = [
  ["width", "sirka", "Šířka", 2000], ["height", "vyska", "Výška", 600],
] as const;

export function WallpaperPlanner() {
  const { selection, edit, changed } = useContext(Context)!;
  const [values, setValues] = useState({ width: String(start.width), height: String(start.height) });
  // Přímý odkaz na náhled může otevřít vstup dřív, než React připojí
  // události. První číslici smí jít zadat až ve chvíli, kdy se uloží.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const { width, height, surface, install } = selection;
  const count = Math.ceil(width / 100);
  const valid = (value: string, max: number) => /^\d+$/.test(value) && Number(value) >= 30 && Number(value) <= max;
  const invalid = dimensions.find(([key, , , max]) => !valid(values[key], max));
  const href = invalid ? "" : wallpaperUrl(selection);
  useEffect(() => {
    if (changed && href) return registerProductInquiry(href);
  }, [href, changed]);

  return (
    <div className={s.planner} inert={!ready} data-pilot-controls="" data-inquiry-clearance="">
      <div className={s.inputs} data-pilot-enter>
        <div className={s.pair}>
          {dimensions.map(([key, id, label, max]) =>
            <label key={id} htmlFor={id}>{label} stěny
              <span>
                <input type="text" inputMode="numeric" disabled={!ready} id={id} value={values[key]} maxLength={5}
                  aria-invalid={!valid(values[key], max)} aria-describedby={invalid?.[0] === key ? "chyba-rozmeru" : undefined}
                  onChange={e => {
                    const value = e.target.value;
                    setValues(v => ({ ...v, [key]: value }));
                    if (valid(value, max)) edit({ [key]: Number(value) });
                  }} />
                cm
              </span>
            </label>
          )}
        </div>
        {invalid && <p id="chyba-rozmeru" className={s.error} role="alert">{invalid[2]} pro náhled je 30 až {invalid[3]} cm. Zadejte celé číslo.</p>}
        <LocalImage />
      </div>
      <div className={s.paper} data-pilot-enter><LayoutPreview count={count} /></div>
      <div className={s.order} data-pilot-enter>
        <fieldset>
          <legend>Povrch stěny</legend>
          <div className={s.surface}>
            {([["hladka", "Hladká"], ["hruba", "Hrubá"], ["nevim", "Nevím"]] as const).map(([value, name]) =>
              <button key={value} type="button" aria-pressed={surface === value} onClick={() => edit({ surface: value })}>{name}</button>
            )}
          </div>
        </fieldset>
        <label><input type="checkbox" id="lepeni" checked={install} onChange={() => edit({ install: !install })} />Chci i nalepení</label>
        <p className={s.result} aria-live="polite" aria-atomic="true">
          {invalid ? "Opravte rozměry stěny" : `${format.format(width * height / 10000)} m² · ${count} ${count === 1 ? "pruh" : count < 5 ? "pruhy" : "pruhů"} v náhledu`}
        </p>
        <p className={s.note}>{invalid ? "Zobrazený výřez odpovídá posledním platným rozměrům." :
          "Do poptávky přeneseme rozměry, motiv, výřez a povrch. " + (install ? "Doplňte ještě město montáže." : "Přidejte fotku stěny.")}</p>
        {invalid ? <a className="arrow-link" href={"#" + invalid[1]}>Opravit rozměr ↑</a> :
          <Link className="btn btn--solid btn--lg" prefetch={false} href={href}>Nacenit tapetu na mou stěnu</Link>}
      </div>
    </div>
  );
}
