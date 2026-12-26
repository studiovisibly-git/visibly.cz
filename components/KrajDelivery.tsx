"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { citiesByRegion, regionInquiryUrl } from "@/lib/region-order";
import { ADDRESS_STREET, INQUIRY_URL } from "@/lib/site";
import { LinkLabel } from "./LinkLabel";
import sheet from "./SheetFields.module.css";
import styles from "./KrajDelivery.module.css";

// Schéma, ne silniční mapa. Polohy jsou mírně posunuté kvůli popiskům na telefonu.
// Orientace podle https://github.com/33bcdd/souradnice-mest
type Point = [x: number, y: number, destination: string, curve?: number];
const points: Record<string, Point> = {
  Opava: [280, 155, "po Opavě"],
  Ostrava: [405, 215, "do Ostravy"],
  Hlučín: [389, 171, "do Hlučína"],
  Kravaře: [336, 156, "do Kravař"],
  Vítkov: [215, 241, "do Vítkova"],
  Karviná: [531, 202, "do Karviné"],
  Bohumín: [443, 155, "do Bohumína"],
  Havířov: [496, 247, "do Havířova"],
  Orlová: [483, 185, "do Orlové"],
  "Český Těšín": [558, 265, "do Českého Těšína"],
  "Frýdek-Místek": [487, 313, "do Frýdku-Místku", -0.49],
  Třinec: [575, 310, "do Třince"],
  "Frýdlant nad Ostravicí": [435, 411, "do Frýdlantu nad Ostravicí", 0.3],
  "Nový Jičín": [302, 354, "do Nového Jičína"],
  Kopřivnice: [370, 349, "do Kopřivnice"],
  Bílovec: [319, 250, "do Bílovce"],
  Studénka: [350, 301, "do Studénky"],
  Odry: [242, 316, "do Oder"],
  Fulnek: [279, 288, "do Fulneku"],
  Bruntál: [113, 127, "do Bruntálu"],
  Krnov: [200, 46, "do Krnova"],
  Rýmařov: [49, 164, "do Rýmařova"],
};

const mainCities = citiesByRegion.map(region => region.cities[0]);
const [originX, originY] = points.Opava;

function route([x, y, , curve]: Point) {
  const dx = x - originX;
  const dy = y - originY;
  // Jižní trasy vedou po obou stranách ostravského popisku.
  const bend = curve ?? (dx < 0 || dy > dx ? 0.26 : -0.26);
  return `M${originX} ${originY} q${dx / 2 - bend * dy} ${dy / 2 + bend * dx} ${dx} ${dy}`;
}

export function KrajDelivery() {
  const [choice, setChoice] = useState<string | null>(null);
  const city = choice ?? "Ostrava";
  const point = points[city];
  const [x, y, destination] = point;
  const href = regionInquiryUrl("moravskoslezsky-kraj", city);

  useEffect(() => {
    if (choice) return registerProductInquiry(href);
  }, [choice, href]);

  return (
    <div className={styles.delivery} data-pilot-controls="" data-inquiry-clearance="">
      <div className={styles.map} role="group" aria-label="Rychlý výběr města na mapě" data-pilot-enter>
        <svg viewBox="0 0 620 460" fill="none" stroke="currentColor" aria-hidden="true">
          <defs>
            <radialGradient id="kraj-guides" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1"
              gradientTransform="translate(310 230) scale(310 230)">
              <stop offset=".6" stopColor="var(--line)" />
              <stop offset="1" stopColor="var(--line)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g className={styles.guides} stroke="url(#kraj-guides)">
            {[64, 124, 184, 244, 304, 364].map(r => (
              <circle key={r} cx={originX} cy={originY} r={r} />
            ))}
          </g>
          {mainCities.map(name => name !== "Opava" && (
            <path key={name} d={route(points[name])} className={styles.route} />
          ))}
          {Object.entries(points).map(([name, [cx, cy]]) => !mainCities.includes(name) && (
            <circle key={name} cx={cx} cy={cy} r="3.5" fill="currentColor" opacity=".45" stroke="none" />
          ))}
          <g key={city} className={styles.selected}>
            {city !== "Opava" && <path pathLength="1" d={route(point)} />}
            <circle cx={x} cy={y} r="23" />
            <circle cx={x} cy={y} r="10" fill="currentColor" />
          </g>
        </svg>
        {mainCities.map(name => {
          const [cx, cy] = points[name];
          return (
            <button type="button" key={name} className={styles.pin}
              style={{ left: `${cx / 620 * 100}%`, top: `${cy / 460 * 100}%` }}
              data-above={cy < 210 || undefined} data-origin={name === "Opava" || undefined}
              aria-pressed={name === city} onClick={() => setChoice(name)}>
              <span>{name}</span>
            </button>
          );
        })}
      </div>
      <div className={styles.details} data-pilot-enter>
        <label className={sheet.stock}>
          Město dodání nebo montáže
          <select value={city} onChange={event => setChoice(event.target.value)}>
            {citiesByRegion.map(region => (
              <optgroup key={region.name} label={region.name}>
                {region.cities.map(name => <option key={name} value={name}>{name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <div aria-live="polite" aria-atomic="true">
          <h3>Doručení {destination.replace(" ", " ")}</h3>
          <p>{city === "Opava"
            ? `Tiskoviny vám doručíme po městě nebo si je po domluvě vyzvednete v dílně na adrese ${ADDRESS_STREET}.`
            : "Tiskoviny pošleme na vaši adresu. Máte víc poboček? Připište ke každé počet kusů a zabalíme je zvlášť."}</p>
        </div>
        <h3>Montáž u vás</h3>
        <p>K fotce výlohy nebo fasády přidejte adresu a přibližné rozměry. Cenu výjezdu uvidíte v nabídce.</p>
        <div className={styles.actions}>
          <Link className="btn btn--solid btn--lg" href={href} prefetch={false}>Poptat dopravu nebo montáž</Link>
          <Link className="arrow-link" href={INQUIRY_URL}><LinkLabel>Jiná obec? Napište nám kam.</LinkLabel></Link>
        </div>
      </div>
    </div>
  );
}
