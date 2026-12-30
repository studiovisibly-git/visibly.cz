"use client";

import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { LinkLabel } from "./LinkLabel";
import { ParallaxHeading } from "./ParallaxHeading";
import { useProductInquiry } from "@/lib/product-inquiry";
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
  circleMotion = true,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  cta: LinkItem;
  secondary?: LinkItem;
  circleMotion?: boolean;
}) {
  return (
    <section className="final section--rule" data-pilot-sequence={circleMotion ? "reading" : undefined}>
      <div className="container">
        {eyebrow && (
          <span className="eyebrow" data-pilot-enter={circleMotion || undefined}>
            {eyebrow}
          </span>
        )}
        <ParallaxHeading as="h2" text={title} className="final__title" revealLines={circleMotion} />
        {text && <p data-pilot-enter={circleMotion || undefined}>{text}</p>}
        <div className="final__actions" data-pilot-enter={circleMotion || undefined}>
          <InquiryButton {...cta} />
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

/** Změnit lze jen odkaz na právě upravovanou službu. */
export function InquiryButton({ href, label, className = "btn btn--solid btn--lg" }: LinkItem & { className?: string }) {
  const selected = useProductInquiry();
  const format = href.startsWith("/kontakt?sluzba=velkoformatovy-tisk#");
  const cut = href.startsWith("/kontakt?sluzba=rezana-grafika#");
  if ((selected === "#zadani" && href === "/kontakt?sluzba=pro-agentury#poptavka") ||
      (selected === "#moznosti" && cut) ||
      (selected === "#rozmer" && format) ||
      (selected === "#cena" && href.startsWith("/kontakt?sluzba=bannery-a-plachty#")) ||
      (selected === "#kalkulace" && (href.startsWith("/kontakt?sluzba=solventni-tisk#") ||
        href.startsWith("/kontakt?sluzba=uv-tisk-na-desky#")))) {
    return <a href={selected} className={className}>Doplnit zadání</a>;
  }
  if (format && selected?.startsWith("/kontakt?sluzba=uv-tisk-na-desky&")) {
    return <RegionalLink href={selected} className={className}>Poptat tisk na desku</RegionalLink>;
  }
  if (cut && selected?.startsWith("/kontakt?sluzba=samolepky-a-folie&")) {
    return <RegionalLink href={selected} className={className}>Nacenit samolepky</RegionalLink>;
  }
  const sameService = href.startsWith("/kontakt?sluzba=") && selected?.startsWith(href.split("#")[0] + "&");
  const sameRegion = href === "/kontakt#poptavka" && selected?.startsWith("/kontakt?misto=");
  const target = selected && (sameService || sameRegion) ? selected : href;
  return <RegionalLink href={target} className={className}>{label}</RegionalLink>;
}
