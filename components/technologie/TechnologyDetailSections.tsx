import Link from "next/link";
import { InquiryButton } from "@/components/FinalCta";
import { CircleDisclosure } from "@/components/CircleDisclosure";
import { CircleFaq, type CircleFaqItems } from "@/components/CircleFaq";
import type { TechnologyDetailContent } from "@/lib/technology-detail";
import { TechnologyLink } from "./TechnologyElements";
import styles from "./TechnologyDetail.module.css";

export function DetailHighlights({ highlight }: { highlight: NonNullable<TechnologyDetailContent["highlight"]> }) {
  return (
    <section className="tech-section tech-frame" id="moznosti" data-pilot-sequence="reading" aria-labelledby="features-title">
      <header className="tech-heading">
        <h2 id="features-title" data-pilot-enter="heading">{highlight.title}</h2>
        <p data-pilot-enter>{highlight.intro}</p>
      </header>
      <dl className={styles.features}>
        {highlight.items.map(item => (
          <div key={item.title} data-pilot-enter><dt>{item.title}</dt><dd>{item.text}</dd></div>
        ))}
      </dl>
    </section>
  );
}

export function MaterialChoices({ detail }: { detail: TechnologyDetailContent }) {
  const { uses } = detail;
  return (
    <section className="tech-section tech-frame solvent-uses" id="materialy" data-pilot-sequence="reading" aria-labelledby="material-title">
      <div className="solvent-uses__lead" id="vyrobime">
        <h2 id="material-title" data-pilot-enter="heading">{uses.title[0]}<br /> {uses.title[1]}</h2>
        <p data-pilot-enter>{uses.intro}</p>
      </div>
      <div className="solvent-use-list">
        {uses.items.map((use, index) => (
          <CircleDisclosure className="solvent-use" name="pouziti" initial={index === 0} key={use.title}
            label={<span>{use.title}</span>}>
            <div className="solvent-use__body" data-pilot-enter={index === 0 || undefined}>
              <p>{use.text}</p>
              {use.detail && <dl><dt>{use.detail.label}</dt><dd>{use.detail.value}</dd></dl>}
              <div className="solvent-services">
                {use.links.map(link => <TechnologyLink key={link.href} href={link.href}>{link.label}</TechnologyLink>)}
              </div>
            </div>
          </CircleDisclosure>
        ))}
        <p className="solvent-custom" data-pilot-enter>
          {uses.note && <>{uses.note} </>}{(detail.cta.href.startsWith("/kontakt?sluzba=solventni-tisk") ||
            detail.cta.href.startsWith("/kontakt?sluzba=rezana-grafika#"))
            ? <InquiryButton {...detail.cta} className="arrow-link tech-link" />
            : <TechnologyLink href={detail.cta.href}>{detail.cta.label}</TechnologyLink>}
        </p>
      </div>
    </section>
  );
}

export function SpecificationSheet({ detail, name }: { detail: TechnologyDetailContent; name: string }) {
  const { capacity } = detail;
  return (
    <section className="tech-section tech-frame solvent-data" id="parametry" data-pilot-sequence="reading" aria-labelledby="spec-title">
      <header className="tech-heading">
        <h2 id="spec-title" data-pilot-enter="heading">Technický list.</h2>
        <p data-pilot-enter>{name}</p>
      </header>
      <div className="solvent-data__spread">
        <figure className="solvent-stock" data-pilot-enter>
          <img className={styles.stockImage} src={capacity.image.src} alt={capacity.image.alt} width={1200} height={800} loading="lazy" decoding="async" />
          <figcaption>{capacity.image.caption}</figcaption>
        </figure>
        <div className="solvent-specs">
          <div className="solvent-capacity" data-pilot-enter>
            <h3>{capacity.label}</h3>
            <p className="solvent-capacity__value">{capacity.value} <small>{capacity.unit}</small></p>
            <p>{capacity.note}</p>
          </div>
          {detail.specs.map(spec => (
            <CircleDisclosure className="solvent-spec" name="parametr" key={spec.title}
              label={<span>{spec.title}<small>{spec.subtitle}</small></span>}>
              <div className="solvent-spec__body">
                <dl>{spec.rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
                {spec.note && <p>{spec.note}</p>}
                {spec.source && <TechnologyLink href={spec.source.href}>{spec.source.label}</TechnologyLink>}
              </div>
            </CircleDisclosure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArtworkPreparation({ preparation }: { preparation: TechnologyDetailContent["preparation"] }) {
  return (
    <section className="tech-section tech-frame tech-pair solvent-process" id="priprava" data-pilot-sequence="reading" aria-labelledby="process-title">
      <h2 id="process-title" data-pilot-enter="heading">{preparation.title}</h2>
      <div className="solvent-process__spread">
        <figure className="solvent-process__sample" data-pilot-enter>
          <img className={styles.circleImage} src={preparation.image.src} alt={preparation.image.alt} width={720} height={720} loading="lazy" decoding="async" />
          <figcaption>{preparation.image.caption}</figcaption>
        </figure>
        <dl className="solvent-process__steps">
          {preparation.steps.map(step => <div key={step.title} data-pilot-enter><dt>{step.title}</dt><dd>{step.text}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function TechnologyQuestions({ title, items, work, portfolio }: {
  title: string;
  items: CircleFaqItems;
  work?: TechnologyDetailContent["reference"];
  portfolio?: string;
}) {
  return (
    <div className={`tech-section tech-frame tech-lower${work ? "" : " tech-lower--single"}`}>
      <section className="tech-faq" id="otazky" data-pilot-sequence="reading" aria-labelledby="faq-title">
        <h2 id="faq-title" data-pilot-enter="heading">{title}</h2>
        <CircleFaq inSequence items={items} name="technologie-otazka" />
      </section>
      {work
        ? <ReferenceWork work={work} portfolio={portfolio} />
        : portfolio && <TechnologyLink href={portfolio} enter>Prohlédnout realizace</TechnologyLink>}
    </div>
  );
}

function ReferenceWork({ work, portfolio }: { work: NonNullable<TechnologyDetailContent["reference"]>; portfolio?: string }) {
  return (
    <section className="tech-work" id="realizace" data-pilot-sequence="reading" aria-label="Ukázka realizace">
      <Link className="work-card" href={work.href}>
        <span className="media media--square" data-pilot-enter data-pilot-mask>
          <img src={work.image.src} width={960} height={960} loading="lazy" decoding="async" alt={work.image.alt} />
        </span>
        <div className="work-card__meta" data-pilot-enter>
          <span className="eyebrow">{work.text}</span>
          <h2><span className="link-label">{work.title}</span> <span className="arr" aria-hidden="true">↗</span></h2>
        </div>
      </Link>
      {portfolio && <TechnologyLink href={portfolio} enter>Další realizace</TechnologyLink>}
    </section>
  );
}
