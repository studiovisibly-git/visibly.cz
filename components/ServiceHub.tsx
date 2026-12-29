import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { LinkItem } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import { InquiryButton } from "./FinalCta";
import { ParallaxHeading } from "./ParallaxHeading";
import { ScrollCta } from "./ScrollCta";
import { ServicePreviewList } from "./ServicePreviewList";
import styles from "./ServiceHub.module.css";

type OpeningProps = {
  eyebrow?: string;
  lines: string[];
  lead: ReactNode;
  inquiry: LinkItem;
  scrollLabel: string;
  scrollHref?: string;
  hint: ReactNode;
  children: ReactNode;
};

/** Stejná typografie a pořadí akcí na hlavních stránkách služeb. */
export function ServiceOpening({ eyebrow, lines, lead, inquiry, scrollLabel, scrollHref = "#rozcestnik", hint, children }: OpeningProps) {
  return (
    <section className={`container hero hero--service ${styles.opening}`} data-lines={lines.length} data-pilot-opening="">
      <div className="hero__copy" data-pilot-sequence="reading">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <ParallaxHeading text={lines.join("")} lines={lines} className="display-xl" fromTop stagger />
        <p className={`hero__sub ${styles.lead}`} data-pilot-enter>{lead}</p>
        <div className="hero__actions" data-pilot-enter>
          <InquiryButton {...inquiry} />
          <ScrollCta href={scrollHref}>{scrollLabel}</ScrollCta>
        </div>
        <p className={`hero__hint ${styles.hint}`} data-pilot-enter>{hint}</p>
      </div>
      {children}
    </section>
  );
}

type GuideProps = ComponentProps<typeof ServicePreviewList> & {
  title: string;
  advice: ReactNode;
  inquiry: LinkItem;
  secondary?: LinkItem;
  shortcuts?: LinkItem[];
};

export function ServiceGuide({ title, items, detailLabel, advice, inquiry, secondary, shortcuts }: GuideProps) {
  return (
    <section className={`container ${styles.guide}`} id="rozcestnik" aria-labelledby="vyber">
      <h2 className="h2" id="vyber" data-pilot-enter="heading">{title}</h2>
      <ServicePreviewList items={items} detailLabel={detailLabel} />
      {shortcuts && (
        <nav className={styles.shortcuts} aria-label="Další výrobky" data-pilot-enter>
          {shortcuts.map(({ label, href }) => (
            <Link key={href} href={href} className="arrow-link"><LinkLabel>{label}</LinkLabel></Link>
          ))}
        </nav>
      )}
      <div className={styles.advice} data-pilot-sequence="reading">
        <p data-pilot-enter>{advice}</p>
        <div className={styles.actions} data-pilot-enter data-inline-inquiry="">
          <Link className="btn btn--solid" href={inquiry.href}>{inquiry.label}</Link>
          {secondary && <Link className="arrow-link" href={secondary.href}><LinkLabel>{secondary.label}</LinkLabel></Link>}
        </div>
      </div>
    </section>
  );
}
