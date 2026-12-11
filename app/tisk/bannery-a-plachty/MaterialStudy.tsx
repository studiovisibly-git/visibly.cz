"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";

const surfaces = [
  { id: "plachta", title: "Plná plachta", text: "Souvislá plocha pro syté barvy a drobné detaily. Na plot nebo pevné oplocení." },
  { id: "sitovina", title: "Síťovina", text: "Drobnými otvory prochází vzduch. Pro velké plochy na lešení nebo fasádě." },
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
    const safeBottom = window.innerHeight - 22;
    const offset = bottom > safeBottom ? bottom - safeBottom : Math.min(0, top - safeTop);
    if (offset) {
      window.scrollBy({
        top: offset,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  return (
    <section className="material-study content-frame product-section" id="material" aria-labelledby="material-title" data-pilot-sequence>
      <h2 id="material-title" data-pilot-drift data-pilot-enter="heading"><span data-pilot-line>Plachta, nebo síťovina?</span></h2>
      <div className="material-spread">
        <figure className="sample-figure" data-pilot-enter>
          <div className="sample-stage" id="povrch" data-focus={surface}>
            <img src="/images/technologie/vzorky-povrch.webp" width={1280} height={853} loading="lazy"
              alt="Plná plachta vlevo a průhledná struktura síťoviny vpravo, se stejnou černou a žlutou kresbou" />
            <span className="sample-lens" ref={lens} aria-hidden="true" />
          </div>
          <figcaption>Ilustrační vzorky povrchů vytvořené pomocí AI.</figcaption>
        </figure>

        <div className="sample-notes">
          {interactive && <p className="sample-prompt">Přiblížit povrch</p>}
          {surfaces.map(({ id, title, text }) => (
            <div className="sample-option" data-sample={id} key={id} data-pilot-controls>
              <h3>{interactive ? (
                <button type="button" aria-controls="povrch" aria-pressed={surface === id} onClick={() => toggleSurface(id)}>
                  {title}<span className="lens-control" aria-hidden="true">{surface === id ? "−" : "+"}</span>
                </button>
              ) : title}</h3>
              <p data-pilot-enter>{text}</p>
            </div>
          ))}
          <Link className="arrow-link text-action" href="/pruvodce/jak-vybrat-reklamni-banner"><LinkLabel>Jak vybrat banner</LinkLabel></Link>
        </div>
      </div>
    </section>
  );
}
