import { LinkLabel } from "@/components/LinkLabel";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ZnackaVyrobce, type VYROBCI } from "@/components/TechStrip";
import type { Faq } from "@/lib/types";

export function TechnologyBreadcrumbs(props: { current: string; slug: string } | { current?: never; slug?: never }) {
  const overview = { label: "Technologie", href: "/technologie" };
  const items = props.current
    ? [overview, { label: props.current, href: `/technologie/${props.slug}` }]
    : [overview];
  return <Breadcrumbs items={items} variant="technology" />;
}

export function TechnologyLogo({ brand, decorative = false }: { brand: keyof typeof VYROBCI; decorative?: boolean }) {
  return <ZnackaVyrobce brand={brand} className={`tech-maker tech-maker--${brand}`} decorative={decorative} />;
}

export function TechnologyFaq({ items, name }: { items: readonly (Faq & { content?: ReactNode })[]; name: string }) {
  return (
    <div className="faq">
      {items.map(({ q, a, content }) => (
        <details className="faq__item" name={name} key={q}>
          <summary className="faq__q">
            <span data-pilot-enter>{q}</span>
            <span className="faq__icon" aria-hidden="true">+</span>
          </summary>
          {content ? <div className="faq__a-inner">{content}</div> : <p className="faq__a-inner">{a}</p>}
        </details>
      ))}
    </div>
  );
}

type TechnologyLinkProps = { href: string; children: ReactNode };

export function TechnologyCta({ href, children }: TechnologyLinkProps) {
  return (
    <Link className="btn btn--solid tech-cta" href={href}>
      <LinkLabel>{children}</LinkLabel>
    </Link>
  );
}

export function TechnologyLink({ href, children, arrow = "↗" }: TechnologyLinkProps & { arrow?: "↗" | "↓" | "→" }) {
  return (
    <Link className="arrow-link tech-link" href={href}>
      <LinkLabel arrow={arrow}>{children}</LinkLabel>
    </Link>
  );
}

type TechnologyCloseProps = {
  firstLine: string;
  secondLine: string;
  text: string;
  href: string;
  label: string;
  id?: string;
};

export function TechnologyClose({ firstLine, secondLine, text, href, label, id = "poptavka" }: TechnologyCloseProps) {
  return (
    <section className="tech-close" data-pilot-sequence id={id} aria-labelledby={`${id}-title`}>
      <div className="tech-frame">
        <h2 id={`${id}-title`} data-pilot-drift data-pilot-enter="heading">
          <span data-pilot-line>{firstLine}</span><br />{" "}<span data-pilot-line>{secondLine}</span>
        </h2>
        <p data-pilot-enter>{text}</p>
        <div className="final__actions"><TechnologyCta href={href}>{label}</TechnologyCta></div>
      </div>
    </section>
  );
}
