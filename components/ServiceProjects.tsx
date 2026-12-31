import Link from "next/link";
import type { Work } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import { SectionHead, WorkCard } from "./Sections";
import styles from "./ServiceProjects.module.css";

export function portfolioHref(slug?: string) {
  return slug ? `/realizace?sluzba=${slug}#prace` : "/realizace";
}

export function projectByline(work: Work) {
  const illustration = work.hero.label.startsWith("Vizualizace") && !(work.previewTitle ?? work.title).startsWith("Vizualizace");
  return [illustration && "Vizualizace", work.client, work.placeLabel ?? work.location].filter(Boolean).join(" · ");
}

export function PortfolioLink({ slug }: { slug?: string }) {
  return (
    <Link href={portfolioHref(slug)} className="arrow-link" prefetch={false}>
      <LinkLabel>{slug ? "Všechny ukázky v portfoliu" : "Další realizace"}</LinkLabel>
    </Link>
  );
}

/** Na stránkách s vlastní případovou studií přidáváme jen krátkou řadu dalších zakázek. */
export function ServiceProjects({ works, slug, compact = false }: {
  works: Work[];
  slug?: string;
  compact?: boolean;
}) {
  if (!works.length) return null;
  const cards = works.map(work => (
    <WorkCard key={work.slug} circleMotion href={`/realizace/${work.slug}`}
      media={work.hero} eyebrow={projectByline(work)}
      title={work.previewTitle ?? work.title} text={compact ? undefined : work.summary} />
  ));
  if (compact) return (
    <section className={`container ${styles.strip}`} data-pilot-sequence="reading">
      <header data-pilot-enter>
        <h2>Vybrané zakázky</h2>
        <PortfolioLink slug={slug} />
      </header>
      {cards}
    </section>
  );
  return (
    <section className="section section--rule container">
      <SectionHead circleMotion="reading" eyebrow="Realizace" title="Vyrobeno pro skutečný provoz." />
      <div className="stagger-gallery" data-pilot-sequence>{cards}</div>
      <p className={styles.more} data-pilot-enter><PortfolioLink slug={slug} /></p>
    </section>
  );
}
