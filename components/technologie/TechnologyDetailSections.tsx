import Link from "next/link";
import type { TechnologyDetailContent } from "@/lib/technology-detail";
import { TechnologyLink } from "./TechnologyElements";
import styles from "./TechnologyDetail.module.css";

export function DetailHighlights({ highlight }: { highlight: NonNullable<TechnologyDetailContent["highlight"]> }) {
  return (
    <section className="tech-section tech-frame" id="moznosti" aria-labelledby="features-title" data-pilot-sequence="">
      <div className="solvent-ink-intro">
        <h2 id="features-title" data-pilot-enter="heading">{highlight.title}</h2>
        <p data-pilot-enter="">{highlight.intro}</p>
      </div>
      <dl className={styles.features} data-pilot-sequence="">
        {highlight.items.map(item => (
          <div key={item.title} data-pilot-enter=""><dt>{item.title}</dt><dd>{item.text}</dd></div>
        ))}
      </dl>
    </section>
  );
}

export function MaterialChoices({ detail }: { detail: TechnologyDetailContent }) {
  const { uses } = detail;
  return (
    <section className="tech-section tech-frame solvent-uses" id="materialy" aria-labelledby="material-title">
      <div className="solvent-uses__lead" id="vyrobime" data-pilot-sequence="">
        <h2 id="material-title" data-pilot-enter="heading">{uses.title[0]}<br /> {uses.title[1]}</h2>
        <p data-pilot-enter="">{uses.intro}</p>
      </div>
      <div className="solvent-use-list" data-pilot-sequence="">
        {uses.items.map((use, index) => (
          <details className="solvent-use" name="pouziti" open={index === 0} key={use.title}>
            <summary><span data-pilot-enter="">{use.title}</span><span className="solvent-mark" aria-hidden="true" /></summary>
            <div className="solvent-use__body">
              <p>{use.text}</p>
              {use.detail && <dl><dt>{use.detail.label}</dt><dd>{use.detail.value}</dd></dl>}
              <div className="solvent-services">
                {use.links.map(link => <Link key={link.href} href={link.href}><span className="link-label">{link.label}</span></Link>)}
              </div>
            </div>
          </details>
        ))}
        <p className="solvent-custom">
          {uses.note && <>{uses.note} </>}<TechnologyLink href={detail.cta.href}>Popsat zakázku</TechnologyLink>
        </p>
      </div>
    </section>
  );
}

export function SpecificationSheet({ detail, name }: { detail: TechnologyDetailContent; name: string }) {
  const { capacity } = detail;
  return (
    <section className="tech-section tech-frame solvent-data" id="parametry" aria-labelledby="spec-title">
      <header className="solvent-data__title" data-pilot-sequence="">
        <h2 id="spec-title" data-pilot-drift="" data-pilot-enter="heading"><span data-pilot-line="">Technický list.</span></h2>
        <p data-pilot-enter="">{name}</p>
      </header>
      <div className="solvent-data__spread">
        <figure className="solvent-stock" data-pilot-enter="">
          <img className={styles.stockImage} src={capacity.image.src} alt={capacity.image.alt} width={1200} height={800} loading="lazy" decoding="async" />
          <figcaption>{capacity.image.caption}</figcaption>
        </figure>
        <div className="solvent-specs" data-pilot-sequence="">
          <div className="solvent-capacity">
            <h3 data-pilot-enter="">{capacity.label}</h3>
            <p className="solvent-capacity__value" data-pilot-enter="">{capacity.value} <small>{capacity.unit}</small></p>
            <p data-pilot-enter="">{capacity.note}</p>
          </div>
          {detail.specs.map(spec => (
            <details className="solvent-spec" name="parametr" key={spec.title}>
              <summary><span data-pilot-enter="">{spec.title}<small>{spec.subtitle}</small></span><span className="solvent-mark" aria-hidden="true" /></summary>
              <div className="solvent-spec__body">
                <dl>{spec.rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
                {spec.note && <p>{spec.note}</p>}
                {spec.source && <TechnologyLink href={spec.source.href}>{spec.source.label}</TechnologyLink>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArtworkPreparation({ preparation }: { preparation: TechnologyDetailContent["preparation"] }) {
  return (
    <section className="tech-section tech-frame solvent-process" id="priprava" aria-labelledby="process-title">
      <div className="solvent-process__copy" data-pilot-sequence="">
        <h2 id="process-title" data-pilot-drift="" data-pilot-enter="heading">
          <span data-pilot-line="">{preparation.title[0]}</span>
          {preparation.title[1] && <> <span data-pilot-line="">{preparation.title[1]}</span></>}
        </h2>
        <dl className="solvent-process__steps">
          {preparation.steps.map(step => <div key={step.title} data-pilot-enter=""><dt>{step.title}</dt><dd>{step.text}</dd></div>)}
        </dl>
      </div>
      <figure className="solvent-process__sample" data-pilot-enter="">
        <img className={styles.circleImage} src={preparation.image.src} alt={preparation.image.alt} width={720} height={720} loading="lazy" decoding="async" />
        <figcaption>{preparation.image.caption}</figcaption>
      </figure>
    </section>
  );
}

export function ReferenceWork({ work }: { work: NonNullable<TechnologyDetailContent["reference"]> }) {
  return (
    <section className="solvent-work" data-pilot-sequence="" id="realizace" aria-label="Ukázka realizace">
      <Link className="work-card" href={work.href}>
        <span className="media media--square" data-pilot-enter="" data-pilot-mask="">
          <img src={work.image.src} width={960} height={960} loading="lazy" decoding="async" alt={work.image.alt} />
        </span>
        <div className="work-card__meta" data-pilot-enter="">
          <span className="eyebrow">{work.text}</span>
          <h2><span className="link-label">{work.title}</span> <span className="arr" aria-hidden="true">↗</span></h2>
        </div>
      </Link>
      <TechnologyLink href="/realizace">Další realizace</TechnologyLink>
    </section>
  );
}
