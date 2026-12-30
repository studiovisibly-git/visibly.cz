"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { RegionalLink } from "@/components/RegionalLink";
import { LinkLabel } from "@/components/LinkLabel";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { plotterFields, plotterHref, plotterInquiry, plotterSamples, type PlotterMode } from "@/lib/plotter-order";
import study from "@/components/SizeStudy.module.css";
import s from "./PlotterStudy.module.css";

// U nápisu patří k řezu i čárka a vnitřky obou A. Tytéž křivky kreslí motiv i vedou nůž.
const letterCuts = [
  "M143 193H180V240L214 193H257L212 249L258 315H212L180 264V315H143Z",
  "M313 266H334L324 230Z",
  "M260 315L303 193H346L388 315H348L342 294H305L299 315Z",
  "M305 181L323 151H363L330 181Z",
  "M364 193H405L428 271L451 193H491L448 315H406Z",
  "M522 266H543L533 230Z",
  "M469 315L512 193H555L597 315H557L551 294H514L508 315Z",
];
const lettering = letterCuts.join(" ");
const seal = "M380 57C468 57 477 117 527 117C615 117 652 168 652 245C652 322 615 373 527 373C477 373 468 433 380 433C292 433 283 373 233 373C145 373 108 322 108 245C108 168 145 117 233 117C283 117 292 57 380 57Z";
const modes = [["obrys", "Tištěná samolepka"], ["napis", "Nápis z fólie"]] as const;
const fields = ["width", "height", "count"] as const;

function CutSample({ mode }: { mode: PlotterMode }) {
  const contour = mode === "obrys";
  const path = contour ? seal : lettering;
  const line = useRef<SVGGElement>(null);
  const blade = useRef<SVGGElement>(null);
  const cuts = useRef<{ curve: SVGPathElement; length: number }[]>([]);
  const [progress, setProgress] = useState(100);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const position = useRef(100);
  const started = useRef(false);

  function seek(value: number) {
    started.current = true;
    position.current = value;
    setProgress(value);
  }

  useEffect(() => {
    const svg = line.current?.ownerSVGElement;
    if (!svg) return;
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (reduced.matches) {
        setPlaying(false);
        seek(100);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      const shown = entry.isIntersecting && entry.intersectionRatio >= .4;
      setVisible(shown);
      if (shown && !started.current && !reduced.matches) {
        seek(0);
        setPlaying(true);
      }
    }, { threshold: .4 });
    observer.observe(svg);
    reduced.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", stop);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    let frame: number;
    let last: number | undefined;
    function tick(time: number) {
      const elapsed = last == null ? 0 : Math.min(time - last, 60);
      last = time;
      seek(Math.min(100, position.current + elapsed / (contour ? 38 : 56)));
      if (position.current < 100) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, contour]);

  useLayoutEffect(() => {
    if (!line.current || !blade.current || progress === 100) return;
    if (!cuts.current.length) {
      cuts.current = Array.from(line.current.querySelectorAll<SVGPathElement>("path:first-child"), curve => ({
        curve, length: curve.getTotalLength(),
      }));
    }
    // SVG začíná čárkování znovu u každé uzavřené křivky. Z celkové dráhy
    // proto každému tahu přidělíme jen jeho díl a nůž vedeme po aktivním tahu.
    let remaining = cuts.current.reduce((sum, cut) => sum + cut.length, 0) * progress / 100;
    for (const { curve, length } of cuts.current) {
      const covered = Math.min(1, Math.max(0, remaining / length));
      curve.parentElement?.setAttribute("stroke-dashoffset", String(100 * (1 - covered)));
      if (remaining >= 0 && remaining < length) {
        const { x, y } = curve.getPointAtLength(remaining);
        blade.current.setAttribute("transform", "translate(" + x + " " + y + ")");
      }
      remaining -= length;
    }
  }, [progress]);

  const finished = progress === 100;
  const action = playing ? "Pozastavit řez" : finished ? "Přehrát řez" : "Pokračovat v řezu";
  return (
    <figure className={s.figure}>
      <svg viewBox="0 0 760 490" role="img" aria-label={contour
        ? "Nůž kopíruje jedinou uzavřenou křivku kolem tištěné etikety KÁVA."
        : "Nůž vykreslí jednotlivá písmena nápisu KÁVA včetně čárky a otvorů v písmenech A."}>
        <defs>
          <linearGradient id="plotter-liner" x2=".8" y2="1">
            <stop stopColor="#f4f1eb" /><stop offset=".42" stopColor="#fffefa" /><stop offset="1" stopColor="#e9e6de" />
          </linearGradient>
          <linearGradient id="plotter-steel">
            <stop stopColor="#454548" /><stop offset=".3" stopColor="white" /><stop offset=".8" stopColor="#535252" /><stop offset="1" stopColor="#b6b7b7" />
          </linearGradient>
          <linearGradient id="plotter-foil" x2=".4" y2="1">
            <stop stopColor="#ff6732" /><stop offset="1" stopColor="#e33b0e" />
          </linearGradient>
        </defs>
        <rect x="36" y="24" width="688" height="442" fill="url(#plotter-liner)" className={s.liner} />
        {contour ? (
          <>
            <path d="M66 79V54H91M669 54H694V79M66 411V436H91M669 436H694V411" fill="none" stroke="#242222" strokeWidth="4" />
            <path d={seal} fill="#fffdf4" className={finished ? s.peeled : undefined} />
            <g transform="translate(380 245) scale(.93 .91) translate(-380 -245)">
              <path d={seal} fill="#282236" />
              <path d={seal} fill="none" stroke="#ff6732" strokeWidth="4" transform="translate(380 245) scale(.96 .94) translate(-380 -245)" />
            </g>
            <g fill="#eeb447">
              <path d="M213 161H285M466 161H547M230 338H530" stroke="#eeb447" strokeWidth="3" />
              <path d="M382 116Q345 105 316 132Q360 141 382 116M382 116Q390 82 432 107Q408 128 382 116" />
              <path d="M374 119Q414 126 435 157" stroke="#eeb447" strokeWidth="4" fill="none" />
              <path d="M380 347Q391 369 418 368Q394 374 380 391Q366 374 342 368Q369 369 380 347" />
            </g>
            <circle cx="388" cy="147" r="20" fill="#ff6732" />
            <circle cx="427" cy="158" r="18" fill="#ff6732" stroke="#282236" strokeWidth="5" />
            <path d="M377 145Q378 139 384 137M419 158Q419 153 424 151" stroke="#ffeab9" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d={lettering} transform="translate(380 242) scale(.91) translate(-370 -242)" fillRule="evenodd" fill="#fff2d6" />
          </>
        ) : (
          <g transform="translate(10 12)">
            <rect x="71" y="93" width="598" height="280" fill="url(#plotter-foil)" opacity={Math.min(1, (100 - progress) / 14)} />
            <path d={lettering} fillRule="evenodd" fill="url(#plotter-foil)" className={finished ? s.letters : undefined} />
          </g>
        )}
        <g transform={contour ? undefined : "translate(10 12)"} fill="none">
          <path d={path} stroke="#29253b" strokeOpacity=".22" strokeDasharray="5 6" strokeWidth="2" opacity={finished ? 0 : 1} />
          <g strokeLinejoin="round" opacity={finished ? 0 : 1}>
            <g ref={line} strokeDasharray="100">
              {(contour ? [seal] : letterCuts).map(cut => (
                <g key={cut}>
                  <path d={cut} pathLength="100" stroke="#242133" strokeWidth="6" />
                  <path d={cut} pathLength="100" stroke="#fcff6f" strokeWidth="3" />
                </g>
              ))}
            </g>
            <g ref={blade}>
              <circle r="9" stroke="#242133" strokeWidth="3" fill="#fcff6f" />
              <path d="M-6 -23H6L0 0H-5Z" fill="#222" />
              <path d="M-12 -40H12V-21L6 -16H-6L-12 -21Z" fill="url(#plotter-steel)" stroke="#333" />
              <rect x="-16" y="-55" width="32" height="21" rx="4" fill="#1e1e21" />
              <rect x="-16" y="-50" width="32" height="3" fill="#fcff6f" />
            </g>
          </g>
        </g>
      </svg>
      <figcaption className={s.playback}>
        <button type="button" aria-label={action} title={action} onClick={() => {
          if (finished) seek(0);
          setPlaying(!playing);
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M4 3H8V17H4ZM12 3H16V17H12Z" : "M5 2L18 10L5 18Z"} />
          </svg>
        </button>
        <input type="range" min="0" max="100" value={Math.round(progress)} aria-label="Průběh řezu"
          aria-valuetext={Math.round(progress) + " %"} onChange={event => {
            setPlaying(false);
            seek(Number(event.target.value));
          }} />
        <span aria-hidden="true">{Math.round(progress)} %</span>
      </figcaption>
    </figure>
  );
}

export function PlotterStudy() {
  const [mode, setMode] = useState<PlotterMode>("obrys");
  const [edited, setEdited] = useState(false);
  const [orders, setOrders] = useState(plotterSamples);
  const contour = mode === "obrys";
  const unit = contour ? "mm" : "cm";
  const order = orders[mode];
  const values = plotterFields(mode, order);
  const href = plotterHref(mode, order);
  const inquiry = edited && plotterInquiry(mode, order);
  useEffect(() => {
    if (inquiry) return registerProductInquiry(inquiry);
  }, [inquiry]);
  return (
    <section className="tech-frame tech-section" id="moznosti" data-pilot-sequence="reading" aria-labelledby="plotter-title">
      <header className="tech-heading">
        <h2 id="plotter-title" data-pilot-enter="heading">Po obrysu, nebo po písmenech?</h2>
        <p data-pilot-enter>Jedna kavárna, dvě zakázky. Přepněte mezi etiketou na sáček a nápisem na výlohu. Posuvníkem si projděte celou dráhu nože.</p>
      </header>
      <noscript><p>Pro ukázku řezu zapněte JavaScript. Rozměry a počet kusů můžete poslat i přímo k nacenění.</p>
        <a className="arrow-link" href="/kontakt?sluzba=samolepky-a-folie#poptavka">Poptat samolepky</a>{" · "}
        <a className="arrow-link" href="/kontakt?sluzba=rezana-grafika#poptavka">Poptat nápis z fólie</a>
      </noscript>
      <div className={s.layout} data-pilot-controls="" data-inquiry-clearance="">
        <div className={s.modes} role="group" aria-label="Způsob řezu" data-pilot-enter>
          {modes.map(([id, label]) => (
            <button type="button" key={id} aria-pressed={mode === id} onClick={() => { setMode(id); setEdited(true); }}>{label}</button>
          ))}
        </div>
        <div data-pilot-enter className={s.sample}><CutSample key={mode} mode={mode} /></div>
        <div className={s.settings} data-pilot-enter>
          <div aria-live="polite">
            <h3>{contour ? "Jeden řez kolem tisku" : "Každé písmeno zvlášť"}</h3>
            <p>{contour
              ? "Motiv vytiskneme na bílou fólii. Plotr načte značky v rozích a ořízne každou etiketu podle křivky. Z archu ji sloupnete vcelku."
              : "Plotr řeže přímo do barevné fólie. Přebytek vybereme i zevnitř obou A. Díky přenosové fólii nalepíte celý nápis najednou."}</p>
          </div>
          <div className={study.pair + " " + s.inputs}>
            {fields.map(key => (
              <label key={key}>
                {key === "count" ? "Počet kusů" : (key === "width" ? "Šířka v " : "Výška v ") + unit}
                <input inputMode={key === "count" ? "numeric" : "decimal"} value={order[key]}
                  autoComplete="off" onFocus={event => event.currentTarget.select()}
                  aria-invalid={!values[key]} aria-describedby={!values[key] ? "plotter-error" : undefined}
                  onChange={event => {
                    setOrders({ ...orders, [mode]: { ...order, [key]: event.target.value } });
                    setEdited(true);
                  }} />
              </label>
            ))}
          </div>
          {href ? (
            <>
              <p className={s.note}>{contour
                ? "V dalším kroku můžete rozepsat počty podle motivů."
                : "V dalším kroku vyberete povrch, barvu fólie a způsob lepení."}</p>
              <RegionalLink href={href} className="btn btn--solid tech-cta" prefetch={false}>
                <LinkLabel>{contour ? "Nastavit sérii samolepek" : "Vybrat fólii pro nápis"}</LinkLabel>
              </RegionalLink>
            </>
          ) : (
            <>
              <p className={s.note} id="plotter-error" role="alert">
                {(!values.width || !values.height) && "Rozměry zadejte od 0,1 do " + (contour ? "9 999,9" : "9 999") + " " + unit + " s nejvýše jedním desetinným místem. "}
                {!values.count && "Počet kusů musí být celé číslo od 1 do 999 999."}
              </p>
              <CorrectInquiry sectionId="moznosti" describedBy="plotter-error" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
