import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { ScrollCta } from "@/components/ScrollCta";
import { WorkCard } from "@/components/Sections";
import { BUSINESS_ID } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { stitek, stitky } from "@/lib/stitky";
import type { MediaSpec, Work } from "@/lib/types";
import { projectOffer } from "@/lib/workInquiries";
import { getWork, works } from "@/lib/works";
import { ProjectGallery } from "./ProjectGallery";
import styles from "./project.module.css";

type Chapter = Work["sections"][number];

function Picture({ media, round = false }: { media: MediaSpec; round?: boolean }) {
  return (
    <figure data-pilot-enter={round ? "circle" : true} className={round ? styles.round : undefined}>
      <a href={media.src} data-picture="" aria-haspopup="dialog" aria-label={`Zvětšit snímek – ${media.label}`}>
        <Media media={{ ...media, variant: round ? "circle" : "square" }} parallax={false} />
        <span className={styles.plus} aria-hidden="true" />
      </a>
      <figcaption>{media.label}</figcaption>
    </figure>
  );
}

function Story({ work, section, order }: { work: Work; section: Chapter; order: number }) {
  const { media, second, action, link } = section;
  const service = link && stitek(link);
  const primary = action && projectOffer(work.slug, action === "alternative" ? action : "primary");
  const extra = action === "both" && projectOffer(work.slug, "alternative");
  const pair = media && second;
  const layout = pair ? styles.pair : !media ? styles.reading : styles.split;
  const heading = `kapitola-${order + 1}`;
  return (
    <section className={`${styles.story} ${layout}`} aria-labelledby={heading} data-pilot-sequence="reading">
      <div className={styles.copy}>
        <h2 className="h2" id={heading} data-pilot-enter="heading">{section.heading}</h2>
        <p data-pilot-enter>{section.text}</p>
        {service && <Link className="arrow-link" data-pilot-enter href={service.href}>
          <LinkLabel>{section.linkLabel ?? service.label}</LinkLabel>
        </Link>}
      </div>
      {media && (
        <div className={styles.photos} data-compare={section.compare} data-pilot-sequence="">
          <Picture media={media} round={!pair && order % 2 === 0 && !action} />
          {second && <Picture media={second} />}
        </div>
      )}
      {primary && (
        <div className={styles.inline} data-inline-inquiry="">
          <p data-pilot-enter>{primary.hint}</p>
          <div className={styles.actions}>
            <Link href={primary.href} className="btn">{primary.label}</Link>
            {extra && <Link className="arrow-link" href={extra.href}><LinkLabel>{extra.label}</LinkLabel></Link>}
          </div>
        </div>
      )}
    </section>
  );
}

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return buildMetadata({
    title: work.metaTitle,
    description: work.metaDescription,
    path: `/realizace/${work.slug}`,
    /* Do náhledu při sdílení patří fotka zakázky, ne firemní vizuál. */
    image: (work.cover ?? work.hero).src,
  });
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const primary = projectOffer(work.slug);
  if (!primary) throw new Error(`Chybí poptávka k realizaci ${work.slug}`);
  const alternative = projectOffer(work.slug, "alternative");
  const sluzby = stitky(work.stitky);
  const cover = work.cover ?? work.hero;
  const photos = [cover, ...work.sections.flatMap(s => [s.media, s.second])];
  const pictures = photos.flatMap(p => p?.src ? [{ src: p.src, alt: p.alt ?? p.label, label: p.label }] : []);
  const focus = work.focus;
  const detail = pictures[focus?.photo ?? 1];
  const crop = focus && {
    "--zoom": focus.zoom, "--x": `${focus.x}%`, "--y": `${focus.y}%`,
  } as CSSProperties;
  const h1 = work.headline.join(" ");

  return (
    <CircleMotion className={styles.project}>
      <Breadcrumbs items={[
        { label: "Realizace", href: "/realizace" },
        { label: primary.name, href: `/realizace/${slug}` },
      ]} />
      <ProjectGallery key={slug} pictures={pictures}>
        <article className="container">
          <div className={styles.opening}>
            <div className={styles.intro}>
              <h1 className="display-l" data-pilot-drift="hero" aria-label={h1}>
                {work.headline.map(line => <span data-pilot-line key={line}>{line}{" "}</span>)}
              </h1>
              <p className="hero__sub" data-pilot-enter>{work.intro}</p>
              <div className={styles.actions} data-inquiry-intro="">
                <Link className="btn btn--solid btn--lg" href={primary.href}>{primary.label}</Link>
                <ScrollCta href="#pribeh">Jak to vzniklo</ScrollCta>
              </div>
            </div>
            <div className={styles.cover} data-pilot-sequence="">
              <a data-picture="" href={cover.src} aria-haspopup="dialog" data-pilot-enter
                aria-label={`Otevřít galerii – ${cover.label}`}>
                <Media priority media={{ ...cover, variant: "square" }} sizes="(max-width: 760px) 90vw, 46vw" parallax={false} />
                <span className={styles.plus} aria-hidden="true" />
              </a>
              {detail && <a className={styles.lens} style={crop} data-picture="" href={detail.src} data-pilot-enter="circle"
                aria-haspopup="dialog" aria-label={`Zvětšit detail – ${detail.label}`}>
                <Media priority media={{ ...detail, variant: "circle" }} sizes="(max-width: 760px) 26vw, 14vw" />
              </a>}
              <a className="arrow-link" data-picture="" href={cover.src} aria-haspopup="dialog">
                <LinkLabel>Galerie ({pictures.length})</LinkLabel>
              </a>
            </div>
          </div>
          <dl id="pribeh" className={styles.facts} data-pilot-sequence="reading">
            <div data-pilot-enter>
              <dt>Služby</dt>
              <dd>{sluzby.map(s => <Link key={s.slug} href={s.href}>{s.label}</Link>)}</dd>
            </div>
            <div data-pilot-enter>
              <dt>Klient</dt>
              <dd>{work.clientUrl ? <a href={work.clientUrl} className="arrow-link"><LinkLabel>{primary.name}</LinkLabel></a> : primary.name}</dd>
            </div>
            <div data-pilot-enter><dt>Místo a rok</dt><dd>{work.location} · {work.rok}</dd></div>
          </dl>
          {work.sections.map((s, i) => <Story section={s} order={i} work={work} key={s.heading} />)}
        </article>
      </ProjectGallery>
      <section className={styles.related} aria-labelledby="dalsi" data-pilot-sequence="reading">
        <div className={styles.more}>
          <h2 id="dalsi" className="h2" data-pilot-enter="heading">Další realizace</h2>
          <Link href="/realizace" className="arrow-link" data-pilot-enter><LinkLabel>Všechny realizace</LinkLabel></Link>
        </div>
        <div className={styles.cards}>
          {work.related.map(getWork).map(other => (
            <WorkCard key={other.slug} href={`/realizace/${other.slug}`} circleMotion
              eyebrow={`${other.client} · ${other.location}`} title={other.previewTitle ?? other.title} media={other.hero} />
          ))}
        </div>
      </section>
      <FinalCta title={work.closing} text={primary.hint} circleMotion cta={primary} secondary={alternative} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${SITE_URL}/realizace/${work.slug}#realizace`,
          name: `${primary.name} – ${work.headline.join(" ")}`,
          headline: work.headline.join(" "),
          description: work.metaDescription,
          url: `${SITE_URL}/realizace/${work.slug}`,
          image: pictures.map(p => `${SITE_URL}${p.src}`),
          inLanguage: "cs-CZ",
          creator: { "@id": BUSINESS_ID },
          provider: { "@id": BUSINESS_ID },
          locationCreated: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: work.location,
              addressCountry: "CZ",
            },
          },
          /* „2025–26" není platné datum, proto interval v temporalCoverage;
             dateCreated dostane jen zakázka s jedním rokem. */
          ...(/^\d{4}$/.test(work.rok)
            ? { dateCreated: work.rok, temporalCoverage: work.rok }
            : { temporalCoverage: work.rok.replace(/^(\d{2})(\d{2})[–-](\d{2})$/, "$1$2/$1$3") }),
          keywords: sluzby.map((s) => s.label).join(", "),
          about: sluzby.map((s) => ({
            "@type": "Service",
            name: s.label,
            url: `${SITE_URL}${s.href}`,
            provider: { "@id": BUSINESS_ID },
          })),
          mentions: {
            "@type": "Organization",
            name: work.client,
            ...(work.clientUrl && { url: work.clientUrl }),
          },
        }}
      />
    </CircleMotion>
  );
}
