"use client";

import { useEffect, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import { boardMaterials, defaultBoard, readBoardConfig, type BoardConfig, type BoardMaterial } from "@/lib/board-order";
import type { TechnologyDetailContent } from "@/lib/technology-detail";
import { BoardPlanner } from "./BoardPlanner";
import uv from "./UvStudy.module.css";
import s from "./BoardStudy.module.css";

type Uses = TechnologyDetailContent["uses"];
type Sample = Pick<BoardConfig, "material" | "white">;
const boardPhoto = (id: BoardMaterial) => "/images/desky-uv/" + id + ".webp";
const ink = "/images/desky-uv/lednacek.webp";
const surfaces = ["plexi", "dibond", "pvc", "sklo", "drevo"] as const;
const small = { plexi: "Plexi", dibond: "Dibond", pvc: "PVC", sklo: "Sklo", drevo: "Dřevo" };
const printOn = { plexi: "plexisklo", dibond: "Dibond", pvc: "PVC", sklo: "sklo", drevo: "dřevo" };

function Split({ value, onChange, left, right }: {
  value: number; onChange: (cut: number) => void; left: string; right: string;
}) {
  return (
    <>
      <span className={uv.seam} style={{ left: value + "%" }} aria-hidden="true" />
      <span className={uv.handle} style={{ left: "clamp(22px, " + value + "%, 100% - 22px)" }} aria-hidden="true">
        <svg viewBox="0 0 32 32" width="44" height="44">
          <path d="M12 10l-6 6 6 6m8-12 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
      <input className={uv.slider} type="range" min="0" max="100" step="1" value={value}
        onChange={event => onChange(event.target.valueAsNumber)}
        aria-label={left + " vlevo, " + right + " vpravo"} aria-valuetext={left + " " + value + " %, " + right + " " + (100-value) + " %"} />
    </>
  );
}

function Materials({ uses, apply }: { uses: Uses; apply: (choice: Sample) => void }) {
  const [material, choose] = useState<BoardMaterial>("plexi");
  const [other, compareWith] = useState<BoardMaterial | "">("");
  const [cut, setCut] = useState(50);

  function pick(id: BoardMaterial) {
    if (other === id) compareWith(material);
    choose(id);
    setCut(50);
  }

  return (
    <section id="materialy" className="tech-section tech-frame" data-pilot-sequence="reading" aria-labelledby="sample-title">
      <header className="tech-heading" id="moznosti">
        <h2 id="sample-title" data-pilot-enter="heading">{uses.title.join(" ")}</h2>
        <p data-pilot-enter>{uses.intro}</p>
      </header>
      <div id="vyrobime" className={s.layout} data-pilot-controls="" data-inquiry-clearance="">
        <div className={s.stocks} role="group" aria-label="Vybrat povrch desky">
          {surfaces.map(id => (
            <button type="button" className={s.stock} key={id} data-surface={id} onClick={() => pick(id)}
              aria-controls="vzorek-desky" aria-pressed={material === id} data-pilot-enter>
              <span className={s.swatch}><img src={boardPhoto(id)} alt="" loading="lazy" decoding="async" /></span>
              <span className={s.long}>{boardMaterials[id]}</span>
              <span className={s.short}>{small[id]}</span>
              <span className={s.dot} aria-hidden="true" />
            </button>
          ))}
        </div>
        <figure className={s.sheet} id="vzorek-desky" data-pilot-enter>
          <div className={s.window}>
            <div className={s.scene} role="img"
              aria-label={"Potisk ledňáčka · " + boardMaterials[material] + (other ? " a " + boardMaterials[other] : "")}>
              {surfaces.map(id => (
                <img key={id} data-selected={id === material} className={s.substrate} src={boardPhoto(id)}
                  width={1536} height={1024} loading="lazy" decoding="async" alt="" />
              ))}
              {other && <img className={s.second} style={{ clipPath: "inset(0 0 0 " + cut + "%)" }}
                src={boardPhoto(other)} width={1536} height={1024} alt="" />}
              <img src={ink} className={s.bird} alt="" width={1536} height={1024} loading="lazy" decoding="async" />
            </div>
            {other && <Split value={cut} onChange={setCut} left={boardMaterials[material]} right={boardMaterials[other]} />}
          </div>
          <figcaption className={s.legend}>
            <span aria-live="polite">{other ? boardMaterials[material] + " vlevo" : boardMaterials[material] + " · náhled"}</span>
            <label>
              <select aria-label="Porovnat s druhou deskou" value={other} onChange={event => {
                compareWith(event.target.value as BoardMaterial | "");
                setCut(50);
              }}>
                <option value="">{other ? "Ukončit porovnání" : "Porovnat s…"}</option>
                {surfaces.filter(id => id !== material).map(id => (
                  <option value={id} key={id}>{boardMaterials[id]}</option>
                ))}
              </select>
              <span aria-hidden="true">{other ? boardMaterials[other] + " vpravo" : "Porovnat s…"}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </label>
          </figcaption>
        </figure>
        <div className={s.notes} aria-live="polite" data-pilot-enter>
          {uses.items.map(item => {
            const id = item.board;
            if (!id) return null;
            const more = item.links[0];
            return (
              <div key={id} data-current={id === material}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className={s.actions}>
                  <a className="arrow-link tech-link" href="#kalkulace"
                    onClick={() => apply({ material: id, white: id === "pvc" ? "ne" : "poradit" })}>
                    <LinkLabel arrow="↓">Vybrat {printOn[id]}</LinkLabel>
                  </a>
                  <RegionalLink href={more.href} className="arrow-link tech-link"><LinkLabel>{more.label}</LinkLabel></RegionalLink>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhiteInk({ apply }: { apply: (choice: Sample) => void }) {
  const [cut, setCut] = useState(50);
  const [mask, setMask] = useState(false);
  const split = cut > 0 && cut < 100;
  function showLayer(position: number) {
    setMask(false);
    setCut(position);
    const preview = document.getElementById("detail-bile");
    if (preview && preview.getBoundingClientRect().top < 80) {
      preview.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  const steps = [
    { cut: 100, title: "Bez bílé", copy: "Barvy propouštějí světlo. Na místech, kde má ledňáček bílé peří, vidíte rovnou skrz plexisklo." },
    { cut: 0, title: "S krycí bílou", copy: "Pod ledňáčka vytiskneme bílou siluetu. Oranžové peří vynikne i proti tmavé stěně a okolí zůstane čiré." },
  ];
  return (
    <section className="tech-section tech-frame" id="bila" aria-labelledby="ink-title" data-pilot-sequence="reading">
      <header className="tech-heading">
        <h2 data-pilot-enter="heading" id="ink-title">Co změní krycí bílá?</h2>
        <p data-pilot-enter>Posuňte dělicí čáru přes bílé peří pod zobákem. Na čirém plexiskle poznáte rozdíl nejlíp.</p>
      </header>
      <div className={s.white} data-pilot-controls="" data-inquiry-clearance="">
        <figure className={s.detail} data-pilot-enter>
          <div className={s.window} id="detail-bile">
            <div className={s.closeup} data-mask={mask} role="img"
              aria-label={mask ? "Samotná krycí bílá kopíruje obrys ledňáčka." : "Detail potisku plexiskla. Bílá vrstva zabrání prosvítání pozadí skrz peří."}>
              <img className={s.second} src={boardPhoto("plexi")} loading="lazy" alt="" />
              <img className={s.ink} src={ink} loading="lazy" alt="" />
              <div className={s.curtain} style={{ clipPath: "inset(0 0 0 " + cut + "%)" }}>
                <img className={s.opaque} src={ink} loading="lazy" alt="" />
              </div>
            </div>
            {!mask && <Split value={cut} onChange={setCut} left="Bez bílé" right="S krycí bílou" />}
          </div>
          <figcaption className={s.legend}>
            <span>{mask ? "Bílá vrstva na plexiskle" : split ? "Bez bílé vlevo · s bílou vpravo" : cut ? "Bez bílé" : "S krycí bílou"}</span>
            <button type="button" aria-controls="detail-bile" onClick={() => setMask(!mask)}>
              {mask ? "Vrátit barvy" : "Jen bílá vrstva"}
            </button>
          </figcaption>
        </figure>
        <div className={s.layers}>
          {steps.map(step => (
            <div key={step.cut} data-pilot-enter>
              <h3>
                <button type="button" onClick={() => showLayer(!mask && cut === step.cut ? 50 : step.cut)}
                  aria-pressed={!mask && cut === step.cut} aria-controls="detail-bile">
                  {step.title}<span aria-hidden="true" className={s.dot} />
                </button>
              </h3>
              <p>{step.copy}</p>
            </div>
          ))}
          <div className={s.actions} data-pilot-enter>
            <a href="#kalkulace" className="arrow-link tech-link" onClick={() => apply({ material: "plexi", white: !mask && cut === 100 ? "ne" : "ano" })}>
              <LinkLabel arrow="↓">Vybrat plexi {!mask && cut === 100 ? "bez bílé" : "s bílou"}</LinkLabel>
            </a>
            {(mask || !split) && <button type="button" aria-controls="detail-bile" onClick={() => showLayer(50)}>
              <span>Porovnat tahem</span>
            </button>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BoardStudy({ uses, printTitle }: { uses: Uses; printTitle?: never } | { printTitle: string; uses?: never }) {
  // Prohlížení vzorků samo nepřepíše rozpracovanou poptávku.
  const [config, setConfig] = useState<BoardConfig | null>(null);
  const [prefilled, setPrefilled] = useState(false);
  useEffect(() => {
    const incoming = readBoardConfig(new URLSearchParams(location.search));
    if (incoming) {
      setConfig(incoming);
      setPrefilled(true);
    }
  }, []);

  function change(patch: Partial<BoardConfig>) {
    setConfig(prev => ({ ...(prev ?? defaultBoard), ...patch }));
  }

  return (
    <>
      {uses && <>
        <Materials uses={uses} apply={change} />
        <WhiteInk apply={change} />
      </>}
      <BoardPlanner prefilled={prefilled} selection={config} change={change} printTitle={printTitle} />
    </>
  );
}
