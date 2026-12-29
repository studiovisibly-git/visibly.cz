"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { labelMeasure, type LabelMeasurement } from "@/lib/label-measure";
import shared from "./Studies.module.css";
import s from "./LabelMeasure.module.css";

const example: LabelMeasurement = { basis: "obvod", around: "220", gap: "4", height: "55" };
const mm = (value: number) => String(value).replace(".", ",");

function Jar({ tapered, width, height, circumference }: {
  tapered: boolean; width: number; height: number; circumference: number;
}) {
  const id = useId();
  // Vlevo pohled na spoj zezadu, vpravo skutečný poměr stran rozvinuté etikety.
  const scale = Math.min(300 / width, 164 / height);
  const w = width * scale, h = height * scale;
  const half = tapered ? 69 : Math.min(80, 95 * Math.PI * height / circumference);
  const seam = tapered ? 12 : Math.round(950 * Math.sin(Math.PI * Math.min(.5, 1 - width / circumference))) / 10;
  const top = 175 - half, bottom = 175 + half;
  const base = tapered ? 69 : 95;
  return (
    <svg className={s.stage} viewBox="0 0 700 330" role="img"
      aria-label={tapered ? "Na zužující se sklenici se dole překrývají konce obdélníku. Vpravo je příklad etikety do oblouku."
        : "Zadní strana sklenice se spojem etikety. Vpravo je rozvinutá etiketa v poměru zadaných rozměrů."}>
      <defs>
        <linearGradient id={id + "glass"}>
          <stop stopColor="#592b0e" /><stop offset=".04" stopColor="#d5740a" />
          <stop offset=".11" stopColor="#ffe087" /><stop offset=".16" stopColor="#f8a01c" />
          <stop offset=".29" stopColor="#db6901" /><stop offset=".62" stopColor="#ac4103" />
          <stop offset=".9" stopColor="#5a2303" /><stop offset=".96" stopColor="#d7740b" /><stop offset="1" stopColor="#482600" />
        </linearGradient>
        <linearGradient id={id + "lid"}>
          <stop stopColor="#0d0e18" /><stop offset=".17" stopColor="#42414c" />
          <stop offset=".26" stopColor="#242433" /><stop offset=".85" stopColor="#080915" />
          <stop offset=".95" stopColor="#37343a" /><stop offset="1" stopColor="#0d0e18" />
        </linearGradient>
        <linearGradient id={id + "gold"}>
          <stop stopColor="#c08205" /><stop offset=".21" stopColor="#ffd832" />
          <stop offset=".52" stopColor="#ffdc46" /><stop offset=".92" stopColor="#e9a516" /><stop offset="1" stopColor="#915508" />
        </linearGradient>
        <g id={id + "flower"}>
          {Array.from({ length: 10 }, (_, i) =>
            <ellipse key={i} cy="-23" rx="8" ry="19" fill="#fffbed" transform={`rotate(${i * 36})`} />)}
          <circle r="13" fill="#241942" /><circle r="7" fill="#ff643c" />
        </g>
        <clipPath id={id + "wrap"}>
          <path d={`M-95 92 H95 L${base} 260 H${-base} Z`} />
        </clipPath>
        <clipPath id={id + "band"}>
          <path d={`M-95 ${top} Q0 ${top + 9} 95 ${top} V${bottom} Q0 ${bottom + 9} -95 ${bottom} Z`} />
        </clipPath>
      </defs>
      <g transform="translate(155)">
        <ellipse cx="9" cy="287" rx={base + 17} ry="11" fill="#391500" opacity=".22" style={{ filter: "blur(5px)" }} />
        <path d={`M-79 54 V66 Q-95 74 -95 92 L${-base} 260 Q${-base} 284 ${12-base} 286
          Q0 296 ${base-12} 286 Q${base} 284 ${base} 260 L95 92 Q95 74 79 66 V54 Z`}
          fill={`url(#${id}glass)`} stroke="#725024" strokeWidth="2" />
        <path d={`M${-base+4} 271 Q0 283 ${base-4} 271`} fill="none" stroke="#432003" strokeWidth="6" opacity=".66" />
        <path d={`M-77 78 Q-88 84 -87 96 L${8-base} 263 M${13-base} 278 Q0 288 ${base-18} 278`}
          fill="none" stroke="#fff9cd" strokeWidth="4" strokeLinecap="round" opacity=".72" />
        <rect x="-86" y="33" width="172" height="31" rx="7" fill={`url(#${id}lid)`} />
        <ellipse cy="34" rx="82" ry="4" fill="#353443" />
        <path d="M-83 58 Q0 62 83 58" stroke="#64626d" fill="none" strokeWidth="2" />
        <g clipPath={`url(#${id}wrap)`}>
          <g clipPath={`url(#${id}band)`}>
            <path d={`M-95 90 H${-seam} L${tapered ? 11 : -seam} 260 H-95 Z M95 90 H${seam} V260 H95 Z`} fill={`url(#${id}gold)`} />
            {seam < 45 && [-1, 1].map(side =>
              <use key={side} href={`#${id}flower`} transform={`translate(${side * 72} ${175 + side * 22}) scale(.57 1.12)`} />)}
            {tapered && <path d="M12 105 L-15 250 L7 235 L25 251 Z" fill="#fff0a5" stroke="#c4860b" strokeWidth="2" />}
          </g>
        </g>
      </g>
      <g transform="translate(485 163)" className={s.sheet}>
        {tapered
          ? <path d="M-162 -88 Q0 6 162 -88 L126 12 Q0 95 -126 12 Z" fill="#ffda38" />
          : <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#ffda38" />}
        <g transform={`translate(0 ${tapered ? 1 : 0}) scale(${tapered ? .75 : Math.min(w/300, h/86)})`}>
          <use href={`#${id}flower`} transform="translate(-104 -4) scale(.8)" />
          <use href={`#${id}flower`} transform="translate(104 4) scale(.8)" />
          <text y="20" textAnchor="middle" fill="#241942" fontSize="57" letterSpacing="-3">med</text>
        </g>
      </g>
      {!tapered && <g transform="translate(485 163)" fill="#211e1a" textAnchor="middle" fontSize="22">
        <path d={`M${-w/2} ${-h/2-14} v-12 H${w/2} v12 M${-w/2-14} ${-h/2} h-12 V${h/2} h12`}
          fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text y={-h/2-37}>{mm(width)} mm</text>
        <text transform={`translate(${-w/2-37} 0) rotate(-90)`}>{mm(height)} mm</text>
      </g>}
    </svg>
  );
}

export function LabelMeasure() {
  const id = useId();
  const [tapered, setTapered] = useState(false);
  const [values, setValues] = useState(example);
  const [diameter, setDiameter] = useState("70");
  const measured = labelMeasure({ ...values, around: values.basis === "prumer" ? diameter : values.around });
  const result = measured.error === undefined ? measured : null;
  const sample = tapered ? labelMeasure(example) : result;

  function field(key: "around" | "gap" | "height", title: string) {
    const isDiameter = key === "around" && values.basis === "prumer";
    return (
      <label>{title}
        <input value={isDiameter ? diameter : values[key]} inputMode="decimal" autoComplete="off"
          aria-invalid={measured.field === key || undefined} aria-describedby={measured.field === key ? id : undefined}
          onFocus={e => e.currentTarget.select()}
          onChange={e => isDiameter ? setDiameter(e.target.value) : setValues({ ...values, [key]: e.target.value })} />
      </label>
    );
  }

  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <fieldset className={shared.choice}>
        <legend>Stěna sklenice</legend>
        <label><input type="radio" name={id + "shape"} checked={!tapered} onChange={() => setTapered(false)} /><span>Rovná</span></label>
        <label><input type="radio" name={id + "shape"} checked={tapered} onChange={() => setTapered(true)} /><span>Zužující se</span></label>
      </fieldset>
      {sample?.width ? <Jar tapered={tapered} width={sample.width} height={sample.height} circumference={sample.circumference} />
        : <div className={s.empty}>Doplňte rozměry pro náhled.</div>}
      {!tapered && <div className={s.controls}>
        <fieldset className={shared.choice}>
          <legend>Co jste změřili?</legend>
          <label><input type="radio" name={id + "base"} checked={values.basis === "obvod"}
            onChange={() => setValues({ ...values, basis: "obvod" })} /><span>Obvod</span></label>
          <label><input type="radio" name={id + "base"} checked={values.basis === "prumer"}
            onChange={() => setValues({ ...values, basis: "prumer" })} /><span>Průměr</span></label>
        </fieldset>
        <div className={s.fields}>
          {field("around", values.basis === "prumer" ? "Průměr v mm" : "Obvod v mm")}
          {field("gap", "Mezera v mm")}
          {field("height", "Výška etikety v mm")}
        </div>
      </div>}
      <figcaption>
        <div id={id} role="status" aria-atomic="true">
          {tapered
            ? <>Na užším konci se obdélník překrývá nebo krčí. Změřte obvod u horní i dolní hrany etikety a pošlete nám oba rozměry s fotkou. Podle tvaru můžeme navrhnout výřez do oblouku.</>
            : result ? <>
              <strong>Etiketa {mm(result.width)} × {mm(result.height)} mm</strong>
              {values.basis === "prumer" && <>Obvod jsme zaokrouhlili dolů na {mm(result.circumference)} mm. </>}
              Mezi konci etikety počítáme s mezerou {values.gap.replace(".", ",")} mm. Ověřte papírovým proužkem, že se celá výška vejde na rovnou část skla.
            </> : measured.error}
        </div>
        {tapered ? <Link className="arrow-link" href="/tisk/samolepky-a-folie?vyrez=pripravit#serie" prefetch={false}><LinkLabel>Zadat etiketu s přípravou obrysu</LinkLabel></Link>
          : result && <Link className="arrow-link" prefetch={false} href={result.href}><LinkLabel>Přenést rozměr do výběru samolepek</LinkLabel></Link>}
        <a className="arrow-link" href="/pruvodce/merici-pas-na-etikety.pdf" download>
          <LinkLabel arrow="↓">Stáhnout měřicí pás do 260 mm (PDF)</LinkLabel>
        </a>
      </figcaption>
    </figure>
  );
}
