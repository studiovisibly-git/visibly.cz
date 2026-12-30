import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ZnackaVyrobce, type VYROBCI } from "@/components/TechStrip";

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

type TechnologyLinkProps = { href: string; children: ReactNode };

export function TechnologyCta({ href, children }: TechnologyLinkProps) {
  if (typeof children === "string" && (href.startsWith("/kontakt?sluzba=velkoformatovy-tisk") ||
      href.startsWith("/kontakt?sluzba=rezana-grafika#") ||
      href.startsWith("/kontakt?sluzba=solventni-tisk") || href.startsWith("/kontakt?sluzba=uv-tisk-na-desky"))) {
    return <InquiryButton href={href} label={children} className="btn btn--solid tech-cta" />;
  }
  return (
    <Link className="btn btn--solid tech-cta" href={href}>
      <LinkLabel>{children}</LinkLabel>
    </Link>
  );
}

export function TechnologyLink({ href, children, arrow = "↗", enter }: TechnologyLinkProps & { arrow?: "↗" | "↓" | "→"; enter?: boolean }) {
  return (
    <Link className="arrow-link tech-link" href={href} data-pilot-enter={enter}>
      <LinkLabel arrow={arrow}>{children}</LinkLabel>
    </Link>
  );
}

export function TechnologyIndex({ items }: { items: { href: `#${string}`; label: string }[] }) {
  return (
    <nav className="tech-index" data-pilot-sequence="reading" aria-label="Na této stránce">
      {items.map(({ href, label }) => <TechnologyLink key={href} href={href} arrow="↓" enter>{label}</TechnologyLink>)}
    </nav>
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
    <section className="tech-close final" data-pilot-sequence="reading" id={id} aria-labelledby={`${id}-title`}>
      <div className="tech-frame">
        <h2 className="final__title" id={`${id}-title`} data-pilot-drift>
          <span data-pilot-line><span data-pilot-enter>{firstLine}</span></span><br />{" "}
          <span data-pilot-line><span data-pilot-enter>{secondLine}</span></span>
        </h2>
        <p data-pilot-enter>{text}</p>
        <div className="final__actions" data-pilot-enter><TechnologyCta href={href}>{label}</TechnologyCta></div>
      </div>
    </section>
  );
}
