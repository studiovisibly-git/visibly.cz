"use client";

import { useId } from "react";
import styles from "./RegionMap.module.css";

// Schéma rozvozu. Zjednodušený obrys Natural Earth, Admin 1 (1:10m, public domain).
// https://www.naturalearthdata.com/downloads/10m-cultural-vectors/
// Poloha měst podle https://github.com/33bcdd/souradnice-mest a souřadnic v
// anglických heslech Karviná, Havířov a Frýdek-Místek na Wikipedii. Přepočet
// do stejné sítě, Český Těšín je posunutý o 4 body dovnitř obrysu.
const outline = `M212 9 218 11 226 21 221 39 230 55 227 63 207 76 181 81 179 90 194 108 199 110 208 108 225 114 221 120
  235 147 258 171 269 174 281 170 290 162 318 158 319 151 317 147 310 147 309 137 318 139 336 151 334 160 338 164
  358 168 372 179 383 182 387 185 392 198 398 203 403 202 411 194 409 193 422 191 457 208 464 208 476 200 481 203
  483 225 491 229 483 239 483 252 496 281 499 295 505 302 519 304 533 317 547 313 551 317 566 374 565 392 553 392
  534 406 525 407 506 399 493 404 480 402 473 406 467 425 457 431 443 447 437 451 428 449 427 455 424 455 419 451
  413 429 404 421 396 405 391 403 367 404 353 395 305 400 298 396 294 385 279 384 270 375 261 373 258 359 247 348
  235 341 224 320 210 323 208 319 209 298 200 290 191 285 180 289 172 288 161 281 150 287 135 286 130 284 106 258
  91 263 63 248 60 239 42 236 40 232 41 213 52 196 52 192 43 184 41 173 63 141 59 122 67 97 96 79
  105 67 113 69 119 67 124 57 119 29 131 45 144 33 159 31 186 36 199 30Z`;

type Point = [x: number, y: number, destination: string];
const points: Record<string, Point> = {
  Opava: [275, 187, "po Opavě"],
  Ostrava: [389, 244, "do Ostravy"],
  Hlučín: [367, 208, "do Hlučína"],
  Kravaře: [309, 191, "do Kravař"],
  Vítkov: [230, 266, "do Vítkova"],
  Karviná: [475, 228, "do Karviné"],
  Bohumín: [418, 204, "do Bohumína"],
  Havířov: [438, 262, "do Havířova"],
  Orlová: [439, 221, "do Orlové"],
  "Český Těšín": [497, 279, "do Českého Těšína"],
  "Frýdek-Místek": [417, 307, "do Frýdku-Místku"],
  Třinec: [515, 312, "do Třince"],
  "Frýdlant nad Ostravicí": [419, 353, "do Frýdlantu nad Ostravicí"],
  "Nový Jičín": [312, 352, "do Nového Jičína"],
  Kopřivnice: [353, 350, "do Kopřivnice"],
  Bílovec: [313, 275, "do Bílovce"],
  Studénka: [332, 291, "do Studénky"],
  Odry: [256, 320, "do Oder"],
  Fulnek: [278, 296, "do Fulneku"],
  Bruntál: [142, 165, "do Bruntálu"],
  Krnov: [216, 116, "do Krnova"],
  Rýmařov: [83, 191, "do Rýmařova"],
};

// Jmenovky mají vlastní kotvu, aby zůstaly oddělené i na úzkém displeji.
const pins = Object.entries({
  Bruntál: [88, 116],
  Krnov: [200, 46],
  Opava: [304, 96],
  Ostrava: [422, 125],
  Karviná: [548, 155],
  "Nový Jičín": [204, 410],
  "Frýdek-Místek": [496, 410],
});
const minorCities = Object.entries(points).filter(([city]) => !pins.some(([name]) => city === name));
const [originX, originY] = points.Opava;

function route([x, y]: Point) {
  const dx = x - originX;
  const dy = y - originY;
  const bend = dx < 0 || dy > dx ? 0.3 : -0.3;
  return `M${originX} ${originY} q${dx / 2 - bend * dy} ${dy / 2 + bend * dx} ${dx} ${dy}`;
}

export function destinationFor(city: string) {
  return points[city][2];
}

type Props = {
  selected: string | null;
  onSelect: (city: string) => void;
  shipments?: ReadonlyMap<string, string>;
  preview?: string;
};

export function RegionMap({ selected, onSelect, shipments, preview }: Props) {
  const patternId = useId();
  const current = selected ?? preview;
  const stops = new Set(shipments?.keys());
  if (current) {
    // Aktivní cesta se vykreslí jako poslední, aby ji sousední trasy nepřekryly.
    stops.delete(current);
    stops.add(current);
  }
  const marker = (name: string, label?: number[]) => {
    const [x, y] = points[name];
    const summary = shipments?.get(name);
    // Klávesnicí lze projít všechny zásilky. Další místa nabízí i pole pod mapou.
    return (
      <button type="button" key={name}
        className={label ? styles.pin : styles.dot}
        style={{ left: `${x / 610 * 100}%`, top: `${y / 465 * 100}%` }}
        data-origin={name === "Opava" || undefined}
        data-stop={Boolean(summary) || undefined}
        tabIndex={label || summary ? undefined : -1}
        title={summary && `${name} · ${summary}`}
        aria-description={summary}
        aria-pressed={name === selected} onClick={() => onSelect(name)}>
        <span style={label ? {
          left: `calc(50% + ${(label[0] - x) / 610 * 100}cqw)`,
          top: `calc(50% + ${(label[1] - y) / 610 * 100}cqw)`,
        } : { translate: `-${x / 610 * 100}% -100%` }}>{name}</span>
      </button>
    );
  };

  return (
    <div className={styles.map} role="group" aria-label="Rychlý výběr města na mapě" data-series={shipments ? "" : undefined}>
      <svg viewBox="0 0 610 465" fill="none" stroke="currentColor" aria-hidden="true">
        <defs>
          <pattern id={patternId} patternUnits="userSpaceOnUse" width="6" height="6">
            <circle cx="3" cy="3" r="1.25" fill="currentColor" opacity=".27" stroke="none" />
          </pattern>
        </defs>
        <path d={outline} fill="var(--surface)" stroke="var(--line)" />
        <path d={outline} fill={`url(#${patternId})`} stroke="none" />
        {pins.map(([name, [lx, ly]]) => {
          const [cx, cy] = points[name];
          return (
            <g key={name}>
              <line x1={cx} y1={cy} x2={lx} y2={ly} className={styles.leader} />
              {preview && name !== "Opava" && name !== current && <path d={route(points[name])} className={styles.route} />}
            </g>
          );
        })}
        {Object.entries(points).map(([name, [cx, cy]]) => (
          <circle key={name} cx={cx} cy={cy} r="3.6" fill="currentColor" stroke="none" opacity=".65" />
        ))}
        {[...stops].map(name => {
          const [x, y] = points[name];
          const focus = name === current;
          return (
            <g key={focus ? (selected ?? "ukazka") : "stop-" + name} className={styles.selected} data-active={focus}>
              {name !== "Opava" && (
                <>
                  <path d={route(points[name])} pathLength="1" className={styles.road} />
                  <path d={route(points[name])} pathLength="1" className={styles.parcel} />
                </>
              )}
              <circle cx={x} cy={y} r={focus ? 20 : 15} />
              <circle cx={x} cy={y} r={focus ? 10 : 7} fill="currentColor" />
            </g>
          );
        })}
      </svg>
      {minorCities.map(([name]) => marker(name))}
      {pins.map(([name, label]) => marker(name, label))}
    </div>
  );
}
