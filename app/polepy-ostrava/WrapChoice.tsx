"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { regionInquiryUrl } from "@/lib/region-order";
import type { VehicleScope } from "@/lib/poptavka";
import { wrapOptions } from "@/lib/vehicle-wrap";
import { VehicleProfile } from "../polepy/VehicleProfile";
import { WindowStudy } from "./WindowStudy";
import styles from "./WrapChoice.module.css";

const places = {
  vyloha: "Výloha",
  auto: "Auto",
  dodavka: "Dodávka",
  interier: "Interiér",
};
type Place = keyof typeof places;
const interior = {
  title: "Sklo, stěna, nebo pult?",
  src: "/images/realizace-andante-recepce-optimized.jpg",
  alt: "Logo hotelu na čelní straně recepčního pultu",
  credit: "Hotel Andante · Praha",
  href: "/realizace/hotel-andante",
  text: "Na sklo zasedačky dáme matný pás do výšky očí. Na recepci usadíme logo tak, aby ho host viděl už ode dveří.",
  brief: "Pošlete jeden snímek od vchodu a druhý zblízka. Přidejte rozměr a adresu. U hrubé stěny domluvíme zkoušku přilnavosti.",
};

export function WrapChoice() {
  const [place, setPlace] = useState<Place>("vyloha");
  const [scope, setScope] = useState<VehicleScope>("castecny");
  const [chosen, setChosen] = useState(false);
  useEffect(() => {
    const trigger = document.querySelector<HTMLAnchorElement>('.hero a[href="#vylohy"]');
    function showWindow() {
      setPlace("vyloha");
      requestAnimationFrame(() => document.getElementById("vylohy")?.scrollIntoView());
    }
    trigger?.addEventListener("click", showWindow);
    return () => trigger?.removeEventListener("click", showWindow);
  }, []);
  const van = place === "dodavka";
  const installation = place === "interier" ? interior : null;
  const options = wrapOptions(van);
  const current = options.find(option => option.id === scope)!;
  const href = regionInquiryUrl("polepy-ostrava", place, scope);
  useEffect(() => {
    if (chosen && place !== "vyloha") return registerProductInquiry(href);
  }, [chosen, href, place]);

  return (
    <div className={styles.guide} data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
      <div className={styles.surfaces} role="group" aria-label="Co polepit">
        {(Object.keys(places) as Place[]).map(id => (
          <button type="button" key={id} aria-pressed={place === id}
            onClick={() => { setPlace(id); setChosen(true); }}>
            {places[id]}
            <span>{id === "auto" || id === "dodavka" ? "Dílna v Opavě" : "U vás v Ostravě"}</span>
          </button>
        ))}
      </div>
      <WindowStudy active={place === "vyloha"} chosen={chosen} onChoose={() => setChosen(true)} />
      {place !== "vyloha" && <div className={styles.grid}>
        <figure className={styles.preview} key={place}>
          {installation ? (
            <Link href={installation.href}>
              <Media media={{ variant: "wide", label: installation.credit, src: installation.src, alt: installation.alt }}
                className={styles.picture} parallax={false} sizes="(max-width: 760px) 90vw, 48vw" />
              <span className="arrow-link"><LinkLabel>{installation.credit}</LinkLabel></span>
            </Link>
          ) : (
            <>
              <div className={styles.stage}>
                {options.map(item => (
                  <div key={item.id} className={styles.layer} aria-hidden={item.id !== scope}>
                    <VehicleProfile van={van} scope={item.id} />
                  </div>
                ))}
              </div>
              <figcaption>{van ? "Ford Transit" : "Škoda Octavia Combi"} · vizualizace polepu</figcaption>
            </>
          )}
        </figure>
        <div className={styles.copy}>
          {installation ? (
            <div key={place} aria-live="polite">
              <h3>{installation.title}</h3>
              <p>{installation.text}</p>
              <p>{installation.brief}</p>
            </div>
          ) : (
            <>
              <div className={styles.scopes} role="group" aria-label="Rozsah polepu">
                {options.map(option => (
                  <button type="button" key={option.id} aria-pressed={option.id === scope}
                    onClick={() => { setScope(option.id); setChosen(true); }}>
                    {option.label}
                  </button>
                ))}
              </div>
              <div aria-live="polite" aria-atomic="true">
                <dl key={place + scope}>
                  <div><dt>Za vůz bez DPH</dt><dd>{current.price}</dd></div>
                  <div><dt>Obvyklý čas v dílně</dt><dd>{current.time}</dd></div>
                </dl>
                <p>{current.text}</p>
              </div>
              <p className={styles.note}>Cena je orientační a zahrnuje nalepení. Návrh grafiky a sundání staré fólie počítáme zvlášť.</p>
            </>
          )}
          <div data-inline-inquiry="">
            <Link className="btn btn--solid" href={href}>Nacenit {place === "auto" ? "polep auta" : place === "dodavka" ? "polep dodávky" : "polep interiéru"}</Link>
          </div>
        </div>
      </div>}
    </div>
  );
}
