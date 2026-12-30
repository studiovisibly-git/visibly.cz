"use client";

import { useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import type { TechnologyDetailContent } from "@/lib/technology-detail";
import { UvPanels } from "./UvPanels";
import styles from "./UvStudy.module.css";

const stocks = ["plna", "sitovina", "backlit"] as const;
type Stock = typeof stocks[number];
type Banner = Exclude<Stock, "backlit">;

function StockPreview({ cut, compare, backlit }: {
  cut: number;
  compare: (value: number) => void;
  backlit: boolean;
}) {
  const [lit, setLit] = useState(true);
  return (
    <figure className={styles.sample} data-pilot-enter>
      <div id="povrch" className={styles.images}>
        <img src="/images/rolovy-uv/sitovina.webp" width={1536} height={1024} loading="lazy"
          alt={backlit || cut === 100 ? "" : "Průhledy v potištěné síťovině zesvětlují siluety stromů."} />
        <img src="/images/rolovy-uv/plachta.webp" width={1536} height={1024} loading="lazy"
          alt={backlit || cut === 0 ? "" : "Na plné plachtě je vidět jemná kresba větví."}
          style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }} />
        {backlit ? (
          <div className={styles.box} data-lit={lit}>
            <img src="/images/rolovy-uv/backlit.webp" width={1248} height={832}
              alt="Tentýž motiv Beskyd v hliníkovém světelném rámu." />
          </div>
        ) : (
          <>
            <span className={styles.seam} style={{ left: cut + "%" }} aria-hidden="true" />
            <span className={styles.handle} style={{ left: `clamp(22px, ${cut}%, 100% - 22px)` }} aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <path d="M12 10l-6 6 6 6m8-12 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            <input className={styles.slider} type="range" min="0" max="100" step="1"
              value={cut} onChange={event => compare(event.target.valueAsNumber)}
              aria-label="Porovnat plnou plachtu vlevo a síťovinu vpravo"
              aria-valuetext={`Plná plachta ${cut} %, síťovina ${100 - cut} %`} />
          </>
        )}
      </div>
      <figcaption className={styles.caption}>
        {backlit ? <>
          <span>Backlit · {lit ? "rozsvíceno" : "zhasnuto"}</span>
          <button type="button" onClick={() => setLit(!lit)}><span className="link-label">{lit ? "Zhasnout rám" : "Rozsvítit rám"}</span></button>
        </> : <>
          <span>{cut === 100 ? "Plná plachta" : cut === 0 ? "Síťovina mesh" : "Vlevo plachta · vpravo síťovina"}</span>
          {cut === 50 ? <span>Porovnejte tahem</span> :
            <button type="button" onClick={() => compare(50)}><span className="link-label">Porovnat vedle sebe</span></button>}
        </>}
      </figcaption>
    </figure>
  );
}

export function UvStudy({ uses }: { uses: TechnologyDetailContent["uses"] }) {
  const [material, setMaterial] = useState<Banner>("sitovina");
  const [cut, setCut] = useState(50);
  const [backlit, setBacklit] = useState(false);
  const selected = backlit ? "backlit" : cut === 100 ? "plna" : cut === 0 ? "sitovina" : null;

  function choose(stock: Stock) {
    setBacklit(stock === "backlit");
    if (stock !== "backlit") {
      setCut(stock === "plna" ? 100 : 0);
      setMaterial(stock);
    }
  }

  function compare(value: number) {
    setCut(value);
    if (value === 100 || value === 0) setMaterial(value ? "plna" : "sitovina");
  }

  function preview(stock: Stock) {
    choose(stock);
    // Při změně vzorku ponecháme na telefonu v záběru i samotnou plochu.
    const picture = document.getElementById("povrch");
    if (picture && window.matchMedia("(max-width: 767px)").matches && picture.getBoundingClientRect().top < 76) {
      picture.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  return (
    <>
      <section id="materialy" className="tech-section tech-frame" aria-labelledby="uv-stock-title" data-pilot-sequence="reading">
        <header className="tech-heading" id="moznosti">
          <h2 id="uv-stock-title" data-pilot-enter="heading">{uses.title.join(" ")}</h2>
          <p data-pilot-enter>{uses.intro}</p>
        </header>
        <div className={styles.spread} id="vyrobime" data-pilot-controls="" data-inquiry-clearance="">
          <StockPreview cut={cut} compare={compare} backlit={backlit} />
          <div className={styles.stocks}>
            <div className={styles.switches} role="group" aria-label="Zobrazit materiál">
              {stocks.map((stock, i) => <button key={stock} type="button" aria-controls="povrch"
                onClick={() => preview(stock)} aria-pressed={selected === stock}>
                {["Plachta", "Síťovina", "Backlit"][i]}
              </button>)}
            </div>
            {uses.items.map(({ title, text, links }, index) => {
              const stock = stocks[index];
              const link = links[0];
              return (
                <div key={stock} className={styles.description} data-selected={selected ? stock === selected : undefined} data-pilot-enter>
                  <h3>
                    <span>{title}</span>
                    <button type="button" onClick={() => preview(stock)} aria-pressed={selected === stock} aria-controls="povrch">
                      {title}<span aria-hidden="true" />
                    </button>
                  </h3>
                  <p>{text}</p>
                  <RegionalLink className="arrow-link tech-link" href={link.href}
                    onClick={link.href === "#deleni" ? () => choose(stock) : undefined}>
                    <LinkLabel arrow={link.href === "#deleni" ? "↓" : "↗"}>{link.label}</LinkLabel>
                  </RegionalLink>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <UvPanels material={material} onMaterialChange={choose} />
    </>
  );
}
