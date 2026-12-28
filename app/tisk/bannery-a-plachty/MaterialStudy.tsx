"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { LinkLabel } from "@/components/LinkLabel";

const surfaces = [
  { id: "plachta", title: "Plná plachta", text: "Na plot u prodejny nebo na akci. Na hladké ploše dobře vyniknou barvy, fotky i menší písmo." },
  { id: "sitovina", title: "Síťovina", text: "Na lešení a velké fasády. Otvory v síťovině (mesh) propouštějí vzduch i světlo. Motiv je průsvitnější." },
] as const;

export function MaterialStudy() {
  const [interactive, setInteractive] = useState(false);
  const [surface, setSurface] = useState<(typeof surfaces)[number]["id"]>();
  const lens = useRef<HTMLSpanElement>(null);

  useEffect(() => { setInteractive(true); }, []);

  function toggleSurface(id: (typeof surfaces)[number]["id"]) {
    if (surface === id) {
      setSurface(undefined);
      return;
    }
    setSurface(id);
    if (!window.matchMedia("(max-width: 700px)").matches || !lens.current) return;

    const { top, bottom } = lens.current.getBoundingClientRect();
    const header = document.querySelector(".header");
    const safeTop = (header?.getBoundingClientRect().bottom ?? 0) + 10;
    const bar = document.querySelector(".mobile-cta:not([inert])");
    const safeBottom = (bar?.getBoundingClientRect().top ?? window.innerHeight) - 16;
    const offset = bottom > safeBottom ? bottom - safeBottom : Math.min(0, top - safeTop);
    if (offset) {
      window.scrollBy({
        top: offset,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  return (
    <section className={`material-study container ${hub.handover}`} id="material" data-pilot-sequence="reading">
      <SectionHead circleMotion title="Plná plachta, nebo síťovina?" />
      <div className="material-spread" id="varianty">
        <figure className="sample-figure" data-pilot-enter>
          <div className="sample-stage" id="povrch" data-focus={surface}>
            <img src="/images/technologie/vzorky-povrch.webp" width={1280} height={853} loading="lazy"
              alt="Plná plachta vlevo a průhledná struktura síťoviny vpravo, se stejnou černou a žlutou kresbou" />
            <span className="sample-lens" ref={lens} aria-hidden="true">
              <img src="/images/technologie/vzorky-povrch.webp" width={1280} height={853} loading="lazy" alt="" />
            </span>
          </div>
          <figcaption>Plná plachta vlevo, síťovina vpravo</figcaption>
        </figure>

        <div className="sample-notes">
          <p className="sample-prompt" hidden={!interactive} data-pilot-enter>Přiblížit povrch</p>
          {surfaces.map(({ id, title, text }) => (
            <div className="sample-option" data-sample={id} key={id} data-pilot-controls>
              <h3 data-pilot-enter>{interactive ? (
                <button type="button" aria-label={`Přiblížit povrch – ${title}`} aria-controls="povrch" aria-pressed={surface === id} onClick={() => toggleSurface(id)}>
                  {title}<span className="lens-control" aria-hidden="true">{surface === id ? "−" : "+"}</span>
                </button>
              ) : title}</h3>
              <p data-pilot-enter>{text}</p>
            </div>
          ))}
          <Link className="arrow-link text-action" href="/pruvodce/jak-vybrat-reklamni-banner" data-pilot-enter><LinkLabel>Jak vybrat banner</LinkLabel></Link>
          <Link className="arrow-link text-action" href="/technologie/rolovy-uv-tisk" data-pilot-enter><LinkLabel>Rolový UV tisk do 3,2 m</LinkLabel></Link>
        </div>
      </div>
    </section>
  );
}
