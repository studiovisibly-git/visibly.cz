"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { bannerDistances, bannerReading, type BannerDistance, type BannerWidth } from "@/lib/banner-reading";
import shared from "./Studies.module.css";
import s from "./BannerReading.module.css";

const meters = (m: number) => m.toLocaleString("cs-CZ") + " m";

function Market({ width, distance, short }: { width: BannerWidth; distance: BannerDistance; short: boolean }) {
  const id = useId();
  // Výřez 4,5 m na vzdálenost 5 m. Prostředí má stejnou hloubku jako plot.
  const scale = 5 / distance;
  return (
    <svg viewBox="-2250 -1280 4500 2560" className={s.scene} aria-hidden="true">
      <defs>
        <pattern id={id} width="2200" height="2800" patternUnits="userSpaceOnUse">
          <rect width="2200" height="2800" fill="#efc49e" />
          <path d="M420 1920V500H1480V1920Z" fill="#375454" strokeWidth="100" stroke="#fff1d2" />
          <path d="M950 500V1920M420 940H1480" stroke="#fff1d2" strokeWidth="54" />
          <path d="M240 1980H1660" stroke="#ab7754" strokeWidth="90" />
        </pattern>
        <pattern id={id + "-plot"} width="220" height="2600" patternUnits="userSpaceOnUse">
          <path d="M0 0H212V2600H0Z" fill="#637b69" />
          <path d="M0 0H18V2600H0Z" fill="#486453" />
          <path d="M212 0H220V2600H212Z" fill="#183933" />
        </pattern>
      </defs>
      <g transform={`scale(${scale})`}>
        <rect x="-9200" y="-5400" width="18400" height="6700" fill={`url(#${id})`} />
        <path d="M-9400 -900q800 -2000 2100 -500q-600 -3250 2000 -3600q2200 -400 2650 3100q400 -700 900 600V0H-9400Z" fill="#233e32" />
        <path d="M1700 0Q1200 -2200 3000 -1900Q3100 -4720 5400 -3470Q7000 -5800 9600 -3750V0Z" fill="#779044" />
        <rect x="-9200" y="-1300" width="18400" height="2600" fill={`url(#${id}-plot)`} />
        <path fill="#d0bead" d="M-9200 1300H9200V5300H-9200Z" />
        <path fill="#aa957e" d="M-9200 1300H9200L8650 1520H-9200Z" />
        <g transform={`scale(${width / 200})`}>
          <rect x="-980" y="-475" width="2000" height="1000" fill="#183933" opacity=".6" />
          <rect x="-1000" y="-500" width="2000" height="1000" fill="#1328b0" />
          <g transform="translate(-565 20) rotate(-12)">
            <path d="M0 -199C505 -366 356 308 0 310C-355 308 -465 -319 0 -199Z" fill="#ff643e" />
            <path d="M0 -162Q-205 -137 -254 -376Q-53 -377 0 -162Q63 -437 296 -378Q251 -167 0 -162Z" fill="#d0ec57" />
          </g>
          {/* Satoshi Bold má velké H vysoké 731 jednotek na 1 000 jednotek em. */}
          <g fill="#fff5ce">
            <text x="332" y={short ? 25 : -25} fontSize={(short ? 200 : 100) / .731}
              textAnchor="middle" fontWeight="700">{short ? "TRH" : "SOBOTNÍ TRH"}</text>
            <path d="M110 160H500L418 78H488L597 187L488 296H418L500 214H110Z" />
          </g>
          {[-460, 460].map(y => [-960, -480, 0, 480, 960].map(x =>
            <circle key={x + "/" + y} cx={x} cy={y} r="12" stroke="#eee" strokeWidth="8" fill="#425749" />))}
        </g>
      </g>
    </svg>
  );
}

export function BannerReading() {
  const [width, setWidth] = useState<BannerWidth>(200);
  const [distance, setDistance] = useState<BannerDistance>(5);
  const [short, setShort] = useState(false);
  const result = bannerReading(width, distance, short);

  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <fieldset className={shared.choice}>
        <legend>Rozměr plachty</legend>
        {([200, 400] as const).map(w => <label key={w}>
          <input type="radio" name="plachta" value={w} checked={width === w} onChange={() => setWidth(w)} />
          <span>{w / 100} × {w / 200} m</span>
        </label>)}
      </fieldset>
      <fieldset className={shared.choice}>
        <legend>Nápis</legend>
        {["Sobotní trh", "Trh"].map((text, i) => <label key={text}>
          <input type="radio" name="napis" value={i ? "kratky" : "dlouhy"} checked={short === !!i} onChange={() => setShort(!!i)} />
          <span>{text}</span>
        </label>)}
      </fieldset>
      <Market width={width} distance={distance} short={short} />
      <fieldset className={shared.choice}>
        <legend>Vzdálenost od plotu</legend>
        {bannerDistances.map(m => <label key={m}>
          <input type="radio" name="odstup" value={m} checked={m === distance} onChange={() => setDistance(m)} />
          <span>{meters(m)}</span>
        </label>)}
      </fieldset>
      <figcaption className={s.caption}>
        <div role="status" aria-atomic="true">
          <strong>Výška písmene H je {result.letter} cm</strong>
          <p>Jak si vyzkoušet pohled ze vzdálenosti {meters(distance)}? Na archu A4 čtěte menší nápis ze vzdálenosti {meters(result.smallTest)} nebo větší ze vzdálenosti {meters(result.largeTest)}.</p>
        </div>
        <div>Na obrazovce vidíte poměr velikostí. Čitelnost si ověřte z výtisku.</div>
        <a className="arrow-link" href="/pruvodce/pismo-na-banner.pdf" download>
          <LinkLabel arrow="↓">Stáhnout zkušební nápisy (PDF, A4)</LinkLabel>
        </a>
        <Link className="arrow-link" prefetch={false} href={result.href}>
          <LinkLabel>Zadat banner {width} × {result.height} cm</LinkLabel>
        </Link>
      </figcaption>
    </figure>
  );
}
