"use client";

import { useEffect, useRef, useState } from "react";
import { InquiryButton } from "@/components/FinalCta";
import { SectionHead } from "@/components/Sections";
import {
  identityInquiryUrl, identityScopes, identityUses, type IdentityScope, type IdentityUse,
} from "@/lib/identity-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import type { LinkItem } from "@/lib/types";
import hub from "@/components/ServiceHub.module.css";
import detail from "@/components/ServiceDetail.module.css";
import styles from "./IdentityChoice.module.css";

const scopes: { id: IdentityScope; input: string; output: string }[] = [
  {
    id: "prekresleni",
    input: "Máte jen malý obrázek, sken nebo starou vizitku. Pošlete nejlepší předlohu, kterou najdete.",
    output: "Stejné logo v křivkách pro tisk i řezání do fólie. Zvětšíte ho bez ztráty ostrosti.",
  },
  {
    id: "logo",
    input: "Napište název firmy, co děláte a koho chcete oslovit. Přidejte, kde lidé logo uvidí poprvé.",
    output: "Nové logo, jeho světlou a tmavou variantu, barvy a soubory pro tisk i web.",
  },
  {
    id: "identita",
    input: "Pošlete současné logo, pokud ho máte, a seznam věcí, které chcete sjednotit.",
    output: "K novému či stávajícímu logu dostanete manuál s barvami a písmem i dohodnuté šablony.",
  },
];
const uses = Object.keys(identityUses) as IdentityUse[];

/** Jedna ukázková křivka, znak z osmi stejných tahů a jeho použití na vizitce. */
function Mark() {
  return <g fill="currentColor">
    {Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`}
      d="M0 -7Q-34 -58 12 -66Q-10 -52 0 -7" />)}
  </g>;
}

function Sketch({ scope }: { scope: IdentityScope }) {
  return (
    <svg viewBox="-110 -110 220 220" className={styles.sketch} aria-hidden="true">
      <circle r="110" fill="var(--surface)" />
      {scope === "prekresleni" && <>
        <path d="M-50 56V28H-57V-16H-49V-32H-41V-40H-30V-48H-10V-56H34V-48H58V-40H28V-32H5V-24H-11V-16H-26V0H-34V16H-42V32Z"
          opacity=".22" fill="currentColor" />
        <path className={styles.bezier} d="M-50 56Q-81 -77 58 -42Q-28 -33 -50 56" fill="currentColor" />
        <g fill="var(--paper)" stroke="currentColor" strokeWidth="1.5" className={styles.handles}>
          <path fill="none" d="M-50 56L-81 -77L58 -42" />
          <circle cx="-81" cy="-77" r="4" fill="currentColor" />
          <path d="M-55 51h10v10h-10zM53 -47h10v10h-10z" />
        </g>
      </>}
      {scope === "logo" && <>
        <g fill="none" stroke="currentColor" strokeWidth=".75" opacity=".42">
          <circle r="67" strokeDasharray="2 4" /><path d="M0 -91V91M-91 0H91" />
        </g>
        <g className={styles.symbol}><Mark /></g>
      </>}
      {scope === "identita" && <>
        <g className={styles.paper}>
          <rect x="-72" y="-62" width="126" height="76" fill="var(--paper)" stroke="currentColor" />
          <g transform="translate(-49 -40) scale(.16)"><Mark /></g>
          <path stroke="currentColor" strokeWidth="2" d="M9 -45H42M9 -40H35M9 -35H26" />
        </g>
        <g className={styles.card}>
          <rect x="-56" y="-18" width="126" height="76" fill="currentColor" />
          <g transform="translate(7 20) scale(.35)" color="var(--paper)"><Mark /></g>
        </g>
      </>}
    </svg>
  );
}

export function IdentityChoice({ quote }: { quote: LinkItem }) {
  const firstOption = useRef<HTMLButtonElement>(null);
  const [scope, setScope] = useState<IdentityScope | null>(null);
  const [selected, setSelected] = useState<IdentityUse[]>([]);
  const href = scope || selected.length ? identityInquiryUrl(scope, selected) : null;
  const summary = [
    scope && identityScopes[scope],
    ...uses.filter(id => selected.includes(id)).map(id => identityUses[id]),
  ].filter(Boolean).join(" · ");

  useEffect(() => {
    if (href) return registerProductInquiry(href);
  }, [href]);

  return (
    <section className={`container ${hub.handover}`} id="varianty" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Co už máte v ruce?" circleMotion="reading"
        text="Zakryjte na vizitce logo. Poznali byste firmu i podle písma a barev? Právě v tom je rozdíl mezi logem a celou vizuální identitou." />
      <div className={styles.options} role="group" aria-label="Rozsah návrhu" data-pilot-sequence>
        {scopes.map(({ id, input, output }, index) => (
          <div className={styles.option} key={id} data-pilot-enter>
            <Sketch scope={id} />
            <h3>
              <button ref={index === 0 ? firstOption : undefined} type="button" aria-pressed={scope === id} aria-describedby={id + "-popis"}
                onClick={() => setScope(scope === id ? null : id)}>
                {identityScopes[id]}
                <span className={detail.check} aria-hidden="true" />
              </button>
            </h3>
            <dl id={id + "-popis"}>
              <dt>Od vás</dt><dd>{input}</dd>
              <dt>Co dostanete</dt><dd>{output}</dd>
            </dl>
          </div>
        ))}
      </div>
      <div className={styles.uses} data-pilot-enter>
        <h3 id="vyuziti">Kam logo přijde?</h3>
        <div role="group" aria-labelledby="vyuziti">
          {uses.map(id => (
            <button type="button" key={id} aria-pressed={selected.includes(id)}
              onClick={() => setSelected(prev => prev.includes(id) ? prev.filter(u => u !== id) : [...prev, id])}>
              <span aria-hidden="true">{selected.includes(id) ? "✓" : "+"}</span>{identityUses[id]}
            </button>
          ))}
        </div>
      </div>
      <div className={`${detail.selection} ${styles.submit}`} data-inline-inquiry="" data-pilot-enter>
        <p aria-live="polite" aria-atomic="true">
          {href ? <><span>Do poptávky přeneseme</span>{summary}</>
            : "Nevíte, co vybrat? Klidně výběr přeskočte. Poradíme vám."}
        </p>
        {href && <button type="button" onClick={() => {
          setScope(null);
          setSelected([]);
          firstOption.current?.focus();
        }}>Zrušit výběr</button>}
        <InquiryButton label={quote.label} href={href ?? quote.href} />
      </div>
    </section>
  );
}
