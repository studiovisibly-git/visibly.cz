import { useEffect, useState } from "react";
import type { BannerConfig, bannerOrder } from "@/lib/banner-order";
import { BannerScene, dimensions } from "./BannerScene";
import s from "./Planner.module.css";

type Order = NonNullable<ReturnType<typeof bannerOrder>>;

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

  const { tiny } = dimensions(order, config.place);
  return (
    <figure className={s.preview}>
      <BannerScene config={config} order={order}>
        {url ? <img alt="" src={url} onError={() => {
          setError("Obrázek nejde přečíst. Zkuste jiný JPG, PNG nebo WebP.");
          setFile(undefined);
        }} /> : null}
      </BannerScene>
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
