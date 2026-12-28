import Image from "next/image";
import { useState } from "react";
import { filmLabels, type Film } from "@/lib/storefront";
import styles from "./storefront-preview.module.css";

function CafeSign() {
  return (
    <svg viewBox="0 0 360 236" fill="currentColor" className={styles.sign}>
      <g transform="translate(180 85)">
        {Array.from({ length: 19 }, (_, i) =>
          <path key={i} d="M-1 -39 L-2 -73 H2 L1 -39 Z" transform={`rotate(${(i - 9) * 9.5})`} />)}
        <path d="M-32 0a32 32 0 0 1 64 0ZM-74 5H74V8H-74ZM-56 13H56V16H-56ZM-32 21H32V24H-32Z" />
      </g>
      <g textAnchor="middle">
        <text x="177" y="188" fontFamily="Georgia, serif" fontSize="95" fontWeight="500" letterSpacing="-5">Ráno</text>
        <text x="183" y="225" fontSize="15" fontWeight="700" letterSpacing="6">KAVÁRNA</text>
      </g>
    </svg>
  );
}

function PrintedFilm() {
  return (
    <svg className={styles.print} viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="480" fill="#ffb63c" />
      <circle cx="300" cy="214" r="209" fill="#ffe5ab" />
      <path fill="#f35a2c" d="M0 25C92 83 133 232 165 287S390 354 462 161Q505 52 600 46V480H0Z" />
      <path fill="#aa2b20" d="M0 154C164 204 117 360 350 341S475 304 600 159V480H0Z" />
      <path fill="#562030" d="M0 217C99 273 192 394 351 372T600 267V480H0Z" />
      <path fill="#271c2f" d="M0 392Q123 276 290 357T600 394V480H0Z" />
      <ellipse cx="288" cy="449" rx="150" ry="9" fill="#ec6c3a" />
      <path d="M379 366C489 341 421 425 365 411" fill="none" stroke="#fff1d2" strokeWidth="13" />
      <path fill="#fff1d2" d="M177 344Q184 433 263 446H307Q387 434 393 344Z" />
      <ellipse cx="285" cy="344" rx="108" ry="13" fill="#fff1d2" />
      <ellipse cx="285" cy="346" rx="97" ry="8" fill="#49242c" />
      <path d="M264 328C225 306 298 299 270 272Q304 289 264 328M293 333C269 317 323 295 310 282Q340 299 293 333" fill="#fff1d2" />
    </svg>
  );
}

function LightingIcon({ night }: { night: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      {night ? <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" /> :
        <><circle cx="12" cy="12" r="4.3" /><path d="M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6.2 6.2M17.8 17.8L20 20M4 20L6.2 17.8M17.8 6.2L20 4" /></>}
    </svg>
  );
}

/** Stejná výloha pro všechny fólie. Změna osvětlení ani porovnání nemění poptávku. */
export function StorefrontPreview({ film, bare, onCompare }: {
  film: Film | null;
  bare: boolean;
  onCompare: () => void;
}) {
  const [night, setNight] = useState(false);
  const sample = bare ? "Bez polepu" : film ? filmLabels[film] : "Řezané logo a mléčný pruh";
  return (
    <figure className={styles.preview} data-pilot-enter>
      <div className={styles.scene} data-night={night || undefined} aria-hidden="true">
        <div className={styles.shop}>
          <div className={styles.room}>
            <Image src="/images/realizace-andante-kavarna-optimized.jpg" width={1254} height={1254}
              sizes="(max-width: 800px) 100vw, 58vw" alt="" />
          </div>
          <div className={styles.glass}>
            {!bare && <div key={film} className={styles.vinyl} data-film={film ?? "mix"}>
              {(film === "tistena" || film === "perforovana") && <PrintedFilm />}
              <CafeSign />
            </div>}
          </div>
          <div className={styles.door}>
            {!bare && <div className={styles.hours}>Otevřeno<span>PO — PÁ</span>7.00 – 18.00<span>SO — NE</span>8.00 – 16.00</div>}
          </div>
        </div>
      </div>
      <figcaption className={styles.controls}>
        <span className="sr-only" aria-live="polite">Model výlohy kavárny · {sample} · {night ? "večer" : "ve dne"}</span>
        <div role="group" aria-label="Osvětlení výlohy">
          <button type="button" aria-pressed={!night} onClick={() => setNight(false)}><LightingIcon night={false} />Den</button>
          <button type="button" aria-pressed={night} onClick={() => setNight(true)}><LightingIcon night />Večer</button>
        </div>
        <button type="button" onClick={onCompare}>{bare ? "Ukázat polep" : "Bez polepu"}</button>
      </figcaption>
    </figure>
  );
}
