"use client";

import { readPlotter } from "@/lib/plotter-order";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { RegionalLink } from "@/components/RegionalLink";
import { useEffect, useRef, useState } from "react";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import sizes from "@/components/SizeStudy.module.css";
import { cutCount, cutInquiryUrl, cutSize, type CutOrder } from "@/lib/cut-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import type { LinkItem } from "@/lib/types";
import { CutPreview } from "./CutPreview";
import s from "./Planner.module.css";

const empty: CutOrder = { motif: null, surface: null, color: null, install: null, width: "", height: "", count: "" };
const dimensions = [
  { key: "width", label: "Šířka v cm", example: "60" },
  { key: "height", label: "Výška v cm", example: "15" },
  { key: "count", label: "Počet kusů", example: "2" },
] as const;

export function CutPlanner({ quote }: { quote: LinkItem }) {
  const [order, setOrder] = useState(empty);
  useEffect(() => {
    const plan = readPlotter(new URLSearchParams(window.location.search), "napis");
    if (plan) setOrder({ ...empty, ...plan, motif: "napis" });
  }, []);
  const preview = useRef<HTMLDivElement>(null);
  const href = cutInquiryUrl(order);

  const invalid = {
    width: order.width !== "" && !cutSize(order.width),
    height: order.height !== "" && !cutSize(order.height),
    count: order.count !== "" && !cutCount(order.count),
  };
  const error = invalid.width || invalid.height || invalid.count;
  const changed = href !== quote.href || error;

  useEffect(() => {
    if (!error && href !== quote.href) return registerProductInquiry(href);
  }, [href, quote.href, error]);

  function options<K extends "motif" | "surface" | "color" | "install">(
    key: K, legend: string, labels: Record<NonNullable<CutOrder[K]>, string>,
  ) {
    return (
      <fieldset>
        <legend>{legend}</legend>
        <div className={key === "color" ? s.swatches : s.choices}>
          {(Object.keys(labels) as NonNullable<CutOrder[K]>[]).map(id => (
            <label key={id}>
              <input type="radio" name={key} value={id} checked={order[key] === id}
                onChange={() => {
                  setOrder(current => ({ ...current, [key]: id }));
                  // Na telefonu ukažme výsledek, jen když je část náhledu mimo obraz.
                  if (key !== "install" && matchMedia("(max-width: 800px) and (min-height: 560px)").matches) {
                    preview.current?.scrollIntoView({
                      block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                    });
                  }
                }} />
              <span>{labels[id]}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <section id="cena" className={`container ${hub.handover}`} data-pilot-controls="" data-inquiry-clearance="" data-pilot-sequence="reading">
      <SectionHead circleMotion title="Kolik stojí řezaná grafika?"
        text="Jednoduchý nápis na dveře vyjde orientačně na stovky korun, velké logo na fasádu na tisíce. Rozhoduje velikost, složitost motivu, počet kusů a montáž." />
      <div className={s.planner}>
        <div className={s.start} data-pilot-enter>
          {options("motif", "Co vyřízneme?", { napis: "Nápis", logo: "Logo", symbol: "Piktogram" })}
          {options("color", "Barva fólie", { bila: "Bílá", cerna: "Černá", zlata: "Zlatá", cervena: "Červená", vlastni: "Jiná" })}
        </div>
        <div ref={preview} className={s.preview} data-pilot-enter>
          <CutPreview order={order} />
        </div>
        <div className={s.finish} data-pilot-enter>
          {options("surface", "Kam přijde polep?", { sklo: "Sklo", auto: "Auto", deska: "Deska", interier: "Interiér" })}
          <div>
            <fieldset className={`${sizes.pair} ${s.fields}`}>
              <legend className="sr-only">Rozměr celého motivu a počet kusů</legend>
              {dimensions.map(({ key, label, example }) => (
                <label key={key}>{label}
                  <input inputMode={key === "count" ? "numeric" : "decimal"} autoComplete="off"
                    value={order[key]} placeholder={example} aria-invalid={invalid[key]} aria-describedby="rozmery-rady"
                    onChange={event => {
                      const value = event.currentTarget.value;
                      setOrder(current => ({ ...current, [key]: value }));
                    }} />
                </label>
              ))}
            </fieldset>
            <p className={s.note} id="rozmery-rady" aria-live="polite">
              {error ? <>
                {invalid.width || invalid.height ? "Rozměr zadejte od 0,1 do 9 999 cm s nejvýš jedním desetinným místem. " : ""}
                {invalid.count ? "Zadejte celý počet od 1 do 999 999. " : ""}
                Pokud rozměry neznáte, nechte příslušná pole prázdná.
              </> : "Stačí i jeden rozměr celého motivu. Druhý dopočítáme podle grafiky."}
            </p>
          </div>
          <div>
            {options("install", "Montáž", { montaz: "Chci i nalepení", sam: "Nalepím si" })}
            <p className={s.note} aria-live="polite">
              {order.install === "montaz" ? "V poptávce připište město a přiložte odkaz na fotku místa."
                : "Menší motivy vám předáme na přenosové fólii s návodem. Písmena tak nalepíte najednou i se správnými rozestupy."}
            </p>
          </div>
          <div data-inline-inquiry="">
            <p className={s.transfer}>Do poptávky přeneseme jen to, co vyberete a vyplníte.</p>
            <div className={s.actions}>
              {error ? <CorrectInquiry sectionId="cena" describedBy="rozmery-rady" />
                : <RegionalLink className="btn btn--solid btn--lg" href={href} prefetch={false}>{quote.label}</RegionalLink>}
              {changed && <button type="button" onClick={() => setOrder(empty)}>Zrušit výběr</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
