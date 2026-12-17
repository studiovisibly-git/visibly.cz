import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { CircleFaq } from "./CircleFaq";
import { CircleMotion } from "./CircleMotion";
import { JsonLd } from "./JsonLd";
import { LazyVideo } from "./LazyVideo";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { InquiryButton } from "./FinalCta";
import { ScrollCta } from "./ScrollCta";
import { FinalCta, SectionHead } from "./Sections";
import { serviceSchema } from "@/lib/schema";
import { EMAIL, EMAIL_HREF, SITE_URL } from "@/lib/site";
import type { LinkItem, PrintDetailPage } from "@/lib/types";
import hub from "./ServiceHub.module.css";
import styles from "./ServiceDetail.module.css";

type DetailProps = {
  page: PrintDetailPage;
  crumbs: LinkItem[];
  quote: LinkItem;
  children: ReactNode;
};

/** Společný rám detailu. Mezi úvod a otázky patří výběr, praktická ukázka a zakázky. */
export function ServiceDetail({ page, crumbs, quote, children }: DetailProps) {
  const film = page.heroMedia;
  const mark = page.heightMark;
  const lines = page.h1.split("\n");
  return (
    <CircleMotion className={`${hub.page} ${styles.detail}`} fullViewport>
      <Breadcrumbs items={crumbs} />
      <section className={`container product-opening ${styles.opening} ${mark ? styles.measured : ""}`} id="uvod" aria-labelledby="nazev">
        <div className={styles.spread}>
          <h1 className="display-xl" id="nazev" data-pilot-drift="hero">
            {lines.map((line, i) => <span data-pilot-line key={line}>{i ? " " : ""}{line}</span>)}
          </h1>
          <div className={styles.copy} data-pilot-sequence="reading">
            <p className="hero__sub" data-pilot-enter>{page.intro}</p>
            <div className="hero__actions" data-pilot-enter>
              <InquiryButton {...quote} />
              <ScrollCta href={page.scroll.href}>{page.scroll.label}</ScrollCta>
            </div>
            {page.hint && <p className={styles.hint} data-pilot-enter>{page.hint}</p>}
          </div>
        </div>
        {mark ? (
          <figure className={styles.installation} data-pilot-enter>
            <div className={styles.measuredPhoto}>
              <Media media={film} priority parallax={false} sizes="(max-width: 800px) 92vw, 44vw" />
              <span className={styles.measure} aria-hidden="true"><span>{mark.value}</span></span>
            </div>
            <figcaption>
              <Link className="arrow-link" href={mark.href}><LinkLabel arrow="↓">{film.label}</LinkLabel></Link>
            </figcaption>
          </figure>
        ) : (
          <div className={styles.film} data-pilot-enter>
            {film.src?.endsWith(".mp4")
              ? <LazyVideo src={film.src} webm={film.webm} poster={film.poster} label={film.alt} toggle />
              : <Media media={film} priority sizes="100vw" />}
          </div>
        )}
      </section>

      {children}

      <section id="otazky" className={`container ${hub.questions}`} data-pilot-sequence="reading">
        <div className={styles.guides}>
          <SectionHead circleMotion title={page.faqTitle} />
          {page.guides.map(item => (
            <Link key={item.href} href={item.href} className="arrow-link" data-pilot-enter>
              <LinkLabel>{item.label}</LinkLabel>
            </Link>
          ))}
        </div>
        <CircleFaq inSequence name={`${page.slug}-faq`} items={page.faq} />
      </section>
      <FinalCta circleMotion title={page.finalTitle} text={page.finalText} cta={quote}
        secondary={{ label: EMAIL, href: EMAIL_HREF }} />
      <JsonLd data={serviceSchema({
        name: page.navLabel, description: page.metaDescription, url: `${SITE_URL}/${page.hub}/${page.slug}`,
      })} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: page.faq.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
    </CircleMotion>
  );
}

export function ProductChoices({ title, items, extra }: {
  title: string;
  items: (LinkItem & { src: string; alt: string; note: string })[];
  extra?: LinkItem;
}) {
  return (
    <section id="varianty" className={`container ${hub.handover}`}>
      <SectionHead circleMotion title={title} />
      <div className={styles.choices} data-pilot-sequence>
        {items.map(({ label, href, src, alt, note }) => (
          <Link key={href} href={href} className={styles.choice} data-pilot-enter="circle" prefetch={false}>
            <Media media={{ label, src, alt, variant: "circle" }} sizes="(max-width: 760px) 42vw, 22vw" />
            <h3><LinkLabel>{label}</LinkLabel></h3>
            <p>{note}</p>
          </Link>
        ))}
      </div>
      {extra && <div className={styles.extra} data-pilot-enter>
        <Link className="arrow-link" href={extra.href}><LinkLabel>{extra.label}</LinkLabel></Link>
      </div>}
    </section>
  );
}
