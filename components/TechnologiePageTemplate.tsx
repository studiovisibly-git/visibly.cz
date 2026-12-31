import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { VYROBCI } from "@/components/TechStrip";
import { LazyVideo } from "@/components/LazyVideo";
import { UvDelivery } from "@/components/technologie/UvDelivery";
import { BoardStudy } from "@/components/technologie/BoardStudy";
import { BoardApplications } from "@/components/technologie/BoardApplications";
import { UvStudy } from "@/components/technologie/UvStudy";
import { CircleMotion } from "@/components/CircleMotion";
import { portfolioHref, ServiceProjects } from "@/components/ServiceProjects";
import { TechnologyBreadcrumbs, TechnologyClose, TechnologyCta, TechnologyIndex, TechnologyLink, TechnologyLogo } from "@/components/technologie/TechnologyElements";
import { ArtworkPreparation, DetailHighlights, MaterialChoices, SpecificationSheet, TechnologyQuestions } from "@/components/technologie/TechnologyDetailSections";
import { SolventStudy } from "@/components/technologie/SolventStudy";
import { SolventDelivery } from "@/components/technologie/SolventDelivery";
import { SolventInks } from "@/components/technologie/SolventInks";
import { ManufacturerFilm } from "@/components/technologie/ManufacturerFilm";
import { serviceSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { PlotterStudy } from "@/components/technologie/PlotterStudy";
import { solventDetail } from "@/lib/solvent-detail";
import { getTechnologie, type Technologie } from "@/lib/technologie";
import { technologyDetails, type TechnologyDetailContent } from "@/lib/technology-detail";
import { realizaceProStroj } from "@/lib/works";
import styles from "@/components/technologie/TechnologyDetail.module.css";

function MachineOpening({ tech, detail }: { tech: Technologie; detail: TechnologyDetailContent }) {
  const { hero, heading } = detail;
  const roll = tech.slug === "rolovy-uv-tisk";
  const boards = tech.slug === "uv-tisk-na-desky";
  const solvent = tech.slug === "solventni-tisk";
  const plotter = tech.slug === "rezaci-ploter";
  const press = roll || boards || solvent;
  const brandName = tech.brand ? VYROBCI[tech.brand].name : "";
  const model = brandName && tech.name.startsWith(brandName + " ") ? tech.name.slice(brandName.length + 1) : tech.name;
  return (
    <section className="tech-frame solvent-opening" data-pilot-opening="" data-pilot-sequence="reading" aria-labelledby="solvent-title">
      <TechnologyBreadcrumbs current={tech.navLabel} slug={tech.slug} />
      <div className="solvent-opening__spread">
        <div className={press ? `solvent-opening__copy ${styles.pressIntro}` : "solvent-opening__copy"}>
          <h1 id="solvent-title" data-pilot-drift="hero" data-pilot-inline="">
            <span data-pilot-line="">{heading[0]}</span><br /> <span data-pilot-line="">{heading[1]}</span>
          </h1>
          <p data-pilot-enter>{detail.intro}</p>
          <div className="solvent-actions" data-pilot-enter>
            {plotter ? <TechnologyCta href="#moznosti">Porovnat řezy</TechnologyCta> :
              solvent ? <TechnologyCta href="#kalkulace">Ověřit rozměr</TechnologyCta> :
              <TechnologyCta href={detail.cta.href}>{detail.cta.label}</TechnologyCta>}
            <TechnologyLink href="#materialy" arrow="↓">{plotter ? "Vybrat použití" : boards ? "Porovnat desky" : "Vybrat materiál"}</TechnologyLink>
          </div>
        </div>
        <figure className="solvent-film">
          <figcaption className="solvent-machine">
            {tech.brand && <span data-pilot-enter><TechnologyLogo brand={tech.brand} /></span>}
            <span data-pilot-enter><strong>{model}</strong><small>{detail.machineCaption}</small></span>
          </figcaption>
          {press && hero.video ? (
            <div className={`overview-film ${styles.press}`} data-pilot-enter>
              <LazyVideo src={hero.video} webm={hero.webm} poster={hero.src} label={hero.alt} toggle loop={false} />
            </div>
          ) : hero.demo ? (
            <ManufacturerFilm key={hero.demo.youtubeId} photo={hero} demo={hero.demo} />
          ) : (
            <img data-pilot-enter className={styles.heroPhoto} width={960} height={540} src={hero.src} alt={hero.alt} fetchPriority="high" />
          )}
          {(hero.caption || hero.demo) && <div className={styles.photoCaption} data-pilot-enter>
            {hero.caption && <span>{hero.caption}</span>}
            {hero.demo && <TechnologyLink href={hero.demo.href}>{hero.demo.label}</TechnologyLink>}
          </div>}
        </figure>
      </div>
      <TechnologyIndex items={[
        ...(solvent ? [
          { href: "#laminace" as const, label: "Mat, nebo lesk?" },
          { href: "#kalkulace" as const, label: "Konfigurátor" },
        ] : []),
        boards ? { href: "#bila", label: "Krycí bílá" } : roll ? { href: "#deleni", label: "Dělení plachty" }
          : plotter ? { href: "#moznosti", label: "Ukázka řezu" }
          : detail.highlight ? { href: "#moznosti", label: "Možnosti stroje" } : { href: "#barvy", label: "Barvy" },
        ...(boards ? [
          { href: "#kalkulace" as const, label: "Konfigurátor" },
          { href: "#postup" as const, label: "Tisk, nebo polep?" },
        ] : []),
        ...(roll || solvent ? [{ href: "#dodani" as const, label: "Doprava a montáž" }] : []),
        { href: "#parametry", label: "Technický list" },
        { href: "#priprava", label: "Příprava dat" },
        { href: "#otazky", label: "Časté dotazy" },
      ]} />
    </section>
  );
}

function detailQuestions(tech: Technologie, detail: TechnologyDetailContent) {
  const alternatives = tech.jinak.map(({ slug, kdyz }) => {
    const target = getTechnologie(slug);
    if (!target) throw new Error(`Pro technologii ${tech.slug} chybí alternativa ${slug}.`);
    return { lead: kdyz, label: target.nazevVeVete, slug };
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
  const works = realizaceProStroj(tech.slug);
  const extra = works.filter(work => `/realizace/${work.slug}` !== detail.reference?.href);
  return (
    <CircleMotion className="tech-pilot tech-solvent">
      <MachineOpening tech={tech} detail={detail} />
      {tech.slug === "rolovy-uv-tisk" ? (
        <>
          <UvStudy uses={detail.uses} />
          <UvDelivery />
        </>
      ) : tech.slug === "uv-tisk-na-desky" ? (
        <>
          <BoardStudy uses={detail.uses} />
          <BoardApplications />
        </>
      ) : tech.slug === "solventni-tisk" ? (
        <>
          <SolventStudy />
          <MaterialChoices detail={detail} />
          <SolventInks />
          <SolventDelivery />
        </>
      ) : (
        <>
          {tech.slug === "rezaci-ploter" && <PlotterStudy />}
          {detail.highlight && <DetailHighlights highlight={detail.highlight} />}
          <MaterialChoices detail={detail} />
        </>
      )}
      <SpecificationSheet detail={detail} name={tech.name} />
      <ArtworkPreparation preparation={detail.preparation} />
      <ServiceProjects compact slug={tech.slug} works={extra} />
      <TechnologyQuestions title="Před poptávkou." items={questions} work={detail.reference}
        portfolio={extra.length ? undefined : portfolioHref(works.length ? tech.slug : undefined)} />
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
