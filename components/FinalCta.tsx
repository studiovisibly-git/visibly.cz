"use client";

import Link from "next/link";
import { LinkLabel } from "./LinkLabel";
import { ParallaxHeading } from "./ParallaxHeading";
import type { LinkItem } from "@/lib/types";

/**
 * Závěrečné CTA — jednotné na celém webu.
 * Nadpis používá stejný cik-cak parallax jako H1 nadpisy, jen vycentrovaný.
 */
export function FinalCta({
  eyebrow,
  title,
  text,
  cta,
  secondary,
  circleMotion = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  cta: LinkItem;
  secondary?: LinkItem;
  circleMotion?: boolean;
}) {
  const enter = circleMotion ? { "data-pilot-enter": true } : { "data-reveal": true };
  return (
    <section className="final section--rule" data-pilot-sequence={circleMotion ? "reading" : undefined}>
      <div className="container">
        {eyebrow && (
          <span className="eyebrow" {...enter}>
            {eyebrow}
          </span>
        )}
        <ParallaxHeading as="h2" text={title} className="final__title" revealLines={circleMotion} />
        {text && <p {...enter}>{text}</p>}
        <div className="final__actions" {...enter}>
          <Link href={cta.href} className="btn btn--solid btn--lg">
            {cta.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className="arrow-link">
              <LinkLabel>{secondary.label}</LinkLabel>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
