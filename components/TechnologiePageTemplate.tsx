import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { VYROBCI } from "@/components/TechStrip";
import { CircleMotion } from "@/components/CircleMotion";
import { CircleFaq } from "@/components/CircleFaq";
import { TechnologyBreadcrumbs, TechnologyClose, TechnologyCta, TechnologyLink, TechnologyLogo } from "@/components/technologie/TechnologyElements";
import { ArtworkPreparation, DetailHighlights, MaterialChoices, ReferenceWork, SpecificationSheet } from "@/components/technologie/TechnologyDetailSections";
import { SolventInks } from "@/components/technologie/SolventInks";
import { ManufacturerFilm } from "@/components/technologie/ManufacturerFilm";
import { serviceSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { solventDetail } from "@/lib/solvent-detail";
import { getTechnologie, type Technologie } from "@/lib/technologie";
import { technologyDetails, type TechnologyDetailContent } from "@/lib/technology-detail";
import styles from "@/components/technologie/TechnologyDetail.module.css";

function MachineOpening({ tech, detail }: { tech: Technologie; detail: TechnologyDetailContent }) {
  const { hero, heading } = detail;
  const brandName = tech.brand ? VYROBCI[tech.brand].name : "";
  const model = brandName && tech.name.startsWith(brandName + " ") ? tech.name.slice(brandName.length + 1) : tech.name;
  return (
    <section className="tech-frame solvent-opening" data-pilot-sequence="" aria-labelledby="solvent-title">
      <TechnologyBreadcrumbs current={tech.navLabel} slug={tech.slug} />
      <div className="solvent-opening__spread">
        <div className="solvent-opening__copy">
          <h1 id="solvent-title" data-pilot-drift="hero" data-pilot-inline="">
            <span data-pilot-line="">{heading[0]}</span><br /> <span data-pilot-line="">{heading[1]}</span>
          </h1>
          <p data-pilot-enter="">{detail.intro}</p>
          <div className="solvent-actions">
            <TechnologyCta href={detail.cta.href}>{detail.cta.label}</TechnologyCta>
            <TechnologyLink href="#materialy" arrow="↓">Vybrat materiál</TechnologyLink>
          </div>
        </div>
        <figure className="solvent-film">
          <figcaption className="solvent-machine" data-pilot-enter="">
            {tech.brand && <TechnologyLogo brand={tech.brand} />}
            <span><strong>{model}</strong><small>{detail.machineCaption}</small></span>
          </figcaption>
          {hero.video ? (
            <video width={960} height={540} controls playsInline preload="metadata" poster={hero.src} aria-label={hero.alt}>
              <source src={hero.video} type="video/webm" />
              {tech.slug === "solventni-tisk" && <source src="/video/epson-tisk-mini.mp4" type="video/mp4" />}
              <a href={hero.video}>Zhlédnout záběr z výroby</a>
            </video>
          ) : hero.demo ? (
            <ManufacturerFilm key={hero.demo.youtubeId} photo={hero} demo={hero.demo} />
          ) : (
            <img className={styles.heroPhoto} width={960} height={540} src={hero.src} alt={hero.alt} fetchPriority="high" />
          )}
          {(hero.caption || hero.demo) && <div className={styles.photoCaption}>
            {hero.caption && <span>{hero.caption}</span>}
            {hero.demo && <TechnologyLink href={hero.demo.href}>{hero.demo.label}</TechnologyLink>}
          </div>}
        </figure>
      </div>
      <nav className="solvent-index" aria-label="Na této stránce">
        {detail.highlight
          ? <TechnologyLink href="#moznosti" arrow="↓">Možnosti stroje</TechnologyLink>
          : <TechnologyLink href="#barvy" arrow="↓">Barvy</TechnologyLink>}
        <TechnologyLink href="#materialy" arrow="↓">Materiály a využití</TechnologyLink>
        <TechnologyLink href="#parametry" arrow="↓">Technický list</TechnologyLink>
        <TechnologyLink href="#priprava" arrow="↓">Příprava dat</TechnologyLink>
      </nav>
    </section>
  );
}

const solventAlternatives = [
  { lead: "Na Dibond, sklo nebo plexi použijeme", label: "UV tisk na desky", slug: "uv-tisk-na-desky" },
  { lead: "Pro plachtu z role široké až 3,2 m zvolíme", label: "rolový UV tisk", slug: "rolovy-uv-tisk" },
  { lead: "Písmena z fólie nebo obrys samolepky vyřeže", label: "řezací ploter", slug: "rezaci-ploter" },
];

function detailQuestions(tech: Technologie, detail: TechnologyDetailContent) {
  const alternatives = tech.slug === "solventni-tisk" ? solventAlternatives : tech.jinak.flatMap(choice => {
    const target = getTechnologie(choice.slug);
    return target ? [{ lead: choice.kdyz, label: target.navLabel, slug: target.slug }] : [];
  });
  const questions = detail.faq.map(({ q, a, link }) => ({
    q, a: link ? `${a} ${link.label}.` : a,
    content: link ? <>{a} <Link href={link.href}>{link.label}</Link>.</> : undefined,
  }));
  return [...questions, {
    q: "Kdy zvolit jinou technologii?",
    a: alternatives.map(choice => `${choice.lead} ${choice.label}.`).join(" "),
    content: (
      <>
        <ul className="solvent-alt-list">
          {alternatives.map(choice => (
            <li key={choice.slug}>{choice.lead} <Link href={`/technologie/${choice.slug}`}>{choice.label}</Link>.</li>
          ))}
        </ul>
        <TechnologyLink href="/technologie">Všechny technologie</TechnologyLink>
      </>
    ),
  }];
}

export function TechnologiePageTemplate({ tech }: { tech: Technologie }) {
  const detail = tech.slug === "solventni-tisk" ? solventDetail : technologyDetails[tech.slug];
  const questions = detailQuestions(tech, detail);
  return (
    <CircleMotion className="tech-pilot tech-solvent">
      <MachineOpening tech={tech} detail={detail} />
      {detail.highlight ? <DetailHighlights highlight={detail.highlight} /> : <SolventInks />}
      <MaterialChoices detail={detail} />
      <SpecificationSheet detail={detail} name={tech.name} />
      <ArtworkPreparation preparation={detail.preparation} />
      <div className={`tech-section tech-frame solvent-lower ${detail.reference ? "" : styles.faqAlone}`}>
        <section className="tech-faq solvent-faq" id="otazky" data-pilot-sequence="" aria-labelledby="faq-title">
          <h2 id="faq-title" data-pilot-enter="heading">Před poptávkou.</h2>
          <CircleFaq items={questions} name="technologie-otazka" />
        </section>
        {detail.reference
          ? <ReferenceWork work={detail.reference} />
          : <TechnologyLink href="/realizace">Prohlédnout realizace</TechnologyLink>}
      </div>
      <TechnologyClose firstLine={detail.close.title[0]} secondLine={detail.close.title[1]}
        text={detail.close.text} href={detail.cta.href} label={detail.cta.label} />
      <JsonLd data={serviceSchema({
        name: `${tech.navLabel} — ${tech.name}`, description: tech.metaDescription, url: `${SITE_URL}/technologie/${tech.slug}`,
      })} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: questions.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }} />
    </CircleMotion>
  );
}
