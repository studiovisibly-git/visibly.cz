"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { posterFormats } from "@/lib/poster-order";
import {
  guideFormats, photoPixels, posterFormatHref, posterResolution, type GuideFormat,
} from "@/lib/poster-resolution";
import controls from "@/components/SizeStudy.module.css";
import shared from "./Studies.module.css";
import s from "./PosterResolution.module.css";

const number = (n: number) => n.toLocaleString("cs-CZ");
const ppiLabel = (n: number) => (n < 1 ? "Pod 1" : number(Math.round(n))) + " PPI";

function advice(ppi: number) {
  if (ppi >= 150) return "Rozlišení vychází i pro pohled zblízka. Zkontrolujte ještě ostrost původní fotky.";
  if (ppi >= 100) return "Z odstupu může snímek stačit. Pro pohled zblízka zkuste menší formát nebo větší originál.";
  return "Detaily se mohou slévat. Zkuste větší originál nebo si před tiskem ověřte část fotky ve skutečné velikosti.";
}

export function PosterResolution() {
  const id = useId();
  const [width, setWidth] = useState("3000");
  const [height, setHeight] = useState("4000");
  const [format, setFormat] = useState<GuideFormat>("A2");
  const [landscape, setLandscape] = useState(false);
  const x = photoPixels(width), y = photoPixels(height);
  const result = posterResolution(x, y, posterFormats[format], landscape);
  const longest = Math.max(x, y);
  const hasCrop = result && (result.cropWidth !== x || result.cropHeight !== y);

  function field(label: string, value: string, set: (value: string) => void) {
    const invalid = !photoPixels(value);
    return (
      <label>{label}
        <input value={value} inputMode="numeric" autoComplete="off"
          aria-invalid={invalid || undefined} aria-describedby={invalid ? id : undefined}
          onFocus={e => e.currentTarget.select()} onChange={e => set(e.currentTarget.value)} />
      </label>
    );
  }

  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <div className={s.controls}>
        <div className={controls.pair}>
          {field("Šířka v px", width, setWidth)}
          <span aria-hidden="true">×</span>
          {field("Výška v px", height, setHeight)}
        </div>
        <fieldset className={shared.choice}>
          <legend>Orientace plakátu</legend>
          {["Na výšku", "Na šířku"].map((text, i) => <label key={text}>
            <input type="radio" name={id + "-orientace"} checked={landscape === (i === 1)}
              onChange={() => setLandscape(i === 1)} />
            <span>{text}</span>
          </label>)}
        </fieldset>
        <fieldset className={`${shared.choice} ${s.formats}`} aria-label="Formát plakátu a rozlišení po ořezu">
          {guideFormats.map(name => {
            const size = posterResolution(x, y, posterFormats[name], landscape);
            return (
              <label key={name}>
                <input type="radio" name={id + "-format"} value={name} checked={format === name} onChange={() => setFormat(name)} />
                <span>{name}<small>{size ? ppiLabel(size.ppi) : "—"}</small></span>
              </label>
            );
          })}
        </fieldset>
      </div>
      <div className={s.preview} aria-hidden="true" hidden={!result}>
        {result && <div className={s.photo} style={{ width: x / longest * 100 + "%", height: y / longest * 100 + "%" }}>
          <Image src="/images/fotoobrazy/pobrezi.webp" fill sizes="(max-width: 425px) 85vw, 360px" alt="" />
          <div className={s.crop} style={{ width: result.widthRatio * 100 + "%", height: result.heightRatio * 100 + "%" }} />
        </div>}
      </div>
      <figcaption className={s.caption}>
        <div id={id} role="status" aria-atomic="true">
          {result ? <>
            <span>{format} · {number(result.w)} × {number(result.h)} mm</span>
            <strong>{ppiLabel(result.ppi)}</strong>
            <p>{advice(Math.round(result.ppi))}</p>
            <div className={s.note}>
              {hasCrop ? <>Při ořezu na střed zbude {number(result.cropWidth)} × {number(result.cropHeight)} px.
                {" "}Tmavé okraje ukázkové fotky se odříznou.</>
                : "Fotka má stejný poměr stran jako plakát. Vejde se celá."}
            </div>
          </> : "Zadejte šířku i výšku v celých pixelech od 1 do 999 999."}
        </div>
        {result && <Link className="arrow-link" href={posterFormatHref(format, landscape)} prefetch={false}>
          <LinkLabel>Vybrat papír pro plakát {format}</LinkLabel>
        </Link>}
      </figcaption>
    </figure>
  );
}
