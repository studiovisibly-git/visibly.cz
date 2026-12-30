import { useEffect, useState } from "react";
import type { BannerConfig, bannerOrder } from "@/lib/banner-order";
import s from "./Planner.module.css";

type Order = NonNullable<ReturnType<typeof bannerOrder>>;

// Pro ukázku počítáme jedno oko na každý roh. Velmi hustou řadu nesléváme v čáru.
function Eyelets({ order, spacing }: { order: Order; spacing: BannerConfig["spacing"] }) {
  if (!order.eyelets || order.eyelets > 96) return null;
  const x = Math.ceil(order.w / Number(spacing));
  const y = Math.ceil(order.h / Number(spacing));
  return (
    <div className={s.eyes}>
      {Array.from({ length: x + 1 }, (_, i) =>
        <span key={i} data-axis="x" style={{ left: `${100 * i / x}%` }}><i /><i /></span>)}
      {Array.from({ length: y - 1 }, (_, i) =>
        <span key={i} data-axis="y" style={{ top: `${100 * (i + 1) / y}%` }}><i /><i /></span>)}
    </div>
  );
}

function Festival() {
  return (
    <div className={s.festival}>
      <div className={s.type}><span>Letní</span><br /><span>kino.</span></div>
      <svg viewBox="0 0 300 300" fill="#141317">
        <defs>
          <clipPath id="movie-sun"><circle cx="150" cy="150" r="143" /></clipPath>
        </defs>
        <g clipPath="url(#movie-sun)">
          <path d="M0 0H300V151H0Z" />
          <circle cx="150" cy="148" r="79" fill="#fff5df" />
          {Array.from({ length: 10 }, (_, i) =>
            <rect key={i} x="0" y={151 + i * 15} width="300" height={4 + i} />)}
        </g>
      </svg>
    </div>
  );
}

export function BannerPreview({ config, order, file, setFile }: {
  config: BannerConfig; order: Order | null; file?: File; setFile: (value: File | undefined) => void;
}) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!file) { setUrl(""); return; }
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);

  const { place, finish, material } = config;
  const view = order && Math.max(order.w / .77, order.h / .415, { plot: 258, fasada: 500, leseni: 530 }[place]);
  const width = view && order ? 100 * order.w / view : 0;
  const height = view && order ? 150 * order.h / view : 0;
  const tiny = width < 7 || height < 9;

  return (
    <figure className={s.preview}>
      <div className={s.scene} data-place={place} aria-hidden="true">
        <img key={place} src={`/images/bannery/${place}.webp`} loading="lazy" alt="" width="1400" height="933" />
        {order && !tiny && (
          <div className={s.sheet} data-finish={finish} style={{ width: width + "%", height: height + "%" }}>
            <div className={s.surface} data-material={material}>
              {url ? <img alt="" src={url} onError={() => {
                setError("Obrázek nejde přečíst. Zkuste jiný JPG, PNG nebo WebP.");
                setFile(undefined);
              }} /> : <Festival />}
            </div>
            <Eyelets order={order} spacing={config.spacing} />
          </div>
        )}
      </div>
      <figcaption className={s.legend}>
        <span>{!config.width && !config.height ? "Náhled po zadání rozměrů" :
          !order ? "Doplňte platné rozměry a počet kusů." : tiny ? "Tento formát se v náhledu nedá dobře zobrazit." :
          `Náhled · ${order.size}`}</span>
        <label className={s.upload}>
          <input type="file" title="JPG, PNG nebo WebP do 15 MB. Obrázek zůstane ve vašem prohlížeči." accept="image/jpeg,image/png,image/webp" onChange={event => {
            const next = event.target.files?.[0];
            event.target.value = "";
            if (!next) return;
            if (!["image/jpeg", "image/png", "image/webp"].includes(next.type) || next.size > 15 * 1024 * 1024) {
              setError("Vyberte JPG, PNG nebo WebP do 15 MB.");
              return;
            }
            setError("");
            setFile(next);
          }} />
          {url ? "Změnit motiv" : "Vlastní motiv"}
        </label>
      </figcaption>
      {error && <p className={s.note} role="alert">{error}</p>}
      {url && <p className={s.note}>Obrázek zůstane jen v prohlížeči. Do poptávky přidejte odkaz na tisková data.{" "}
        <button type="button" onClick={() => { setFile(undefined); setError(""); }}>Vrátit ukázku</button></p>}
    </figure>
  );
}
