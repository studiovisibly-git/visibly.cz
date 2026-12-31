import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleFaq } from "@/components/CircleFaq";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { PhotoViews } from "@/components/PhotoViews";
import { WorkCard } from "@/components/Sections";
import Link from "next/link";
import { portfolioGroups, portfolioShots } from "@/lib/portfolio";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS_ID } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { stitky } from "@/lib/stitky";
import type { Work } from "@/lib/types";
import { works } from "@/lib/works";
import { Portfolio } from "./Portfolio";
import styles from "./portfolio.module.css";

export const metadata = buildMetadata({
  title: "Realizace — tisk, polepy a reklamní výroba | Visibly",
  description:
    "Prohlédněte si polepy aut a výloh, tisk, cedule i firemní textil podle služby a města. Vyrábíme v Opavě, montujeme po celém Moravskoslezském kraji.",
  path: "/realizace",
});

function ViewSwitch() {
  return (
    <div role="group" aria-label="Zobrazení realizací" className={styles.switch} data-pilot-enter>
      <button type="button" aria-label="Galerie" data-mode="galerie" aria-pressed="true">
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M1 1h8v8H1zM11 1h8v8h-8zM1 11h8v8H1zM11 11h8v8h-8z" />
        </svg><span>Galerie</span>
      </button>
      <button type="button" aria-label="Seznam" data-mode="seznam" aria-pressed="false">
        <svg viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M1 4h18M1 10h18M1 16h18" />
        </svg><span>Seznam</span>
      </button>
    </div>
  );
}

function workPlaces(work: Work) {
  return work.locations?.length ? work.locations : [work.location];
}

function Filters() {
  const groups = portfolioGroups(works);
  const places = [...new Set(works.flatMap(workPlaces))].sort((a, b) => a.localeCompare(b, "cs"));
  return (
    <div className={styles.filters} data-filters="">
      <div className={styles.bar} data-pilot-enter>
        <div className={styles.tabs} role="group" aria-label="Obor">
          <button type="button" data-filter="" aria-pressed="true">Vše<sup>{works.length}</sup></button>
          {groups.map(g => (
            <button type="button" key={g.slug} data-filter={g.slug} data-tags={g.services.map(s => s.slug).join(" ")} aria-pressed="false">
              {g.label}<sup>{g.count}</sup>
            </button>
          ))}
          <span className={styles.line} data-underline="" aria-hidden="true" />
        </div>
        <button type="button" className={styles.toggle} aria-expanded="false" aria-controls="sluzby" data-toggle="">
          <span>Služba a město</span><span>Filtry</span>
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M1 10h18M10 1v18" />
          </svg>
        </button>
      </div>
      <div id="sluzby" className={styles.panel} inert>
        <div>
          <div className={styles.categories}>
            {groups.map(g => (
              <div role="group" aria-label={g.label} key={g.slug}>
                <strong>{g.label}</strong>
                {g.services.map(s => (
                  <button type="button" key={s.slug} data-service={s.slug} data-href={s.href} aria-pressed="false">
                    <span className="link-label">{s.label}</span><sup>{s.count}</sup>
                  </button>
                ))}
              </div>
            ))}
            <div role="group" aria-label="Město">
              <strong>Město</strong>
              {places.map(place => (
                <button type="button" key={place} data-place={place} aria-pressed="false">
                  <span className="link-label">{place}</span><sup>{works.filter(w => workPlaces(w).includes(place)).length}</sup>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.selection}>
        <button type="button" hidden data-clear-place=""><span /> <span aria-hidden="true">×</span></button>
        <div hidden data-selection="">
          <button type="button" data-clear=""><span /> <span aria-hidden="true">×</span></button>
          <a data-service-link="" className="arrow-link"><LinkLabel>O službě</LinkLabel></a>
        </div>
      </div>
      <p className="sr-only" role="status" data-status="" aria-atomic="true" />
    </div>
  );
}

function LocalStory() {
  const bbq = works.find(w => w.slug === "bbq-art")!;
  const views = [
    { id: "polep", label: "Polep" },
    { id: "poukazka", label: "Poukaz" },
    { id: "textil", label: "Tričko" },
  ].map(view => {
    const src = `/images/realizace-bbqart-${view.id}-optimized.jpg`;
    const photo = bbq.sections.find(s => s.media?.src === src)?.media;
    return { ...view, src, alt: photo?.alt ?? view.label };
  });
  return (
    <section className={styles.story} id="stribro" aria-labelledby="pribeh" data-pilot-drift="">
      <PhotoViews name="stribro" legend="Porovnat materiály pro BBQ ART" views={views} initial="polep"
        project={{ href: "/realizace/bbq-art", label: "BBQ ART · Opava" }} />
      <div className={styles.storyCopy} data-pilot-sequence="reading">
        <h2 className="h2" id="pribeh">
          <span data-pilot-enter>Stejný lesk </span>
          <span data-pilot-enter>na plechu, papíře </span>
          <span data-pilot-enter>i na tričku.</span>
        </h2>
        <div className={styles.notes} data-pilot-enter aria-live="polite">
          <div>
            <p>V karoserii food trucku se zrcadlí celá ulice. Logo opavského bistra BBQ ART jsme vytiskli na stříbrnou fólii a přidali bílý obrys. Zůstává čitelné i v odlescích.</p>
            <Link className="arrow-link" href="/polepy/polepy-aut"><LinkLabel>Polepy aut</LinkLabel></Link>
          </div>
          <div>
            <p>Kousek food trucku si hosté odnesou domů. Dárkové poukazy jsme vytiskli na stříbrný papír. Nepotištěná místa se lesknou jako karoserie.</p>
            <Link className="arrow-link" href="/tisk/tiskoviny"><LinkLabel>Firemní tiskoviny</LinkLabel></Link>
          </div>
          <div>
            <p>Na černá trička obsluhy jsme zažehlili stříbrné logo. Pro další členy týmu máme uloženou grafiku i postup, aby nová série ladila s tou první.</p>
            <Link className="arrow-link" href="/reklama/reklamni-textil"><LinkLabel>Potisk textilu</LinkLabel></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Delivery() {
  return (
    <section className={styles.delivery} aria-labelledby="montaze" id="predani">
      <div data-pilot-sequence="reading">
        <h2 className="h2" id="montaze" data-pilot-enter="heading">Kdy přijedeme za vámi?</h2>
        <p data-pilot-enter>Vyrábíme v Opavě. Na montáže vyjíždíme po celém <Link href="/moravskoslezsky-kraj">Moravskoslezském kraji</Link>.</p>
      </div>
      <div data-pilot-sequence="reading">
        <CircleFaq name="predani-zakazky" inSequence items={[
          {
            q: "Kde mi polepíte auto nebo dodávku?",
            a: "V kryté dílně v Opavě.",
            content: <p>Auto přistavíte do kryté dílny v Opavě. Fólii lepíme v čistém prostředí při stálé teplotě. Pošlete nám model vozu a fotky z obou boků i zezadu. Navrhneme rozsah polepu a řekneme vám, na jak dlouho auto potřebujeme. <Link href="/polepy-ostrava">Polepy pro firmy z Ostravy</Link></p>,
          },
          {
            q: "Zaměříte u nás výlohu nebo fasádu?",
            a: "Ano, podle fotky a adresy domluvíme zaměření a montáž.",
            content: <p>Ano. Pošlete adresu, přibližné rozměry a fotku celé provozovny včetně přístupu z ulice. Podle ní domluvíme zaměření, způsob uchycení i montáž. <Link href="/reklama-ostrava">Výroba a montáž reklamy v Ostravě</Link></p>,
          },
          {
            q: "Můžu objednat tisk i bez cesty do Opavy?",
            a: "Ano, tiskoviny posíláme po celé ČR.",
            content: <p>Náhled schválíte na dálku. Tiskoviny posíláme po celé ČR. U velkých formátů nám napište i místo dodání, ať můžeme do nabídky započítat dopravu. <Link href="/tiskarna-ostrava">Tisk pro Ostravu</Link></p>,
          },
        ]} />
      </div>
    </section>
  );
}

export default function RealizacePage() {
  return (
    <CircleMotion className={styles.portfolio}>
      <Breadcrumbs items={[{ label: "Realizace", href: "/realizace" }]} />
      <Portfolio after={<><LocalStory /><Delivery /></>}>
        <div className={styles.opening} data-pilot-opening="">
          <div className={styles.title} data-pilot-drift="hero">
            <h1 className="display-xl" data-pilot-line>Realizace</h1>
            <div className={styles.samples} data-pilot-line data-pilot-sequence="" aria-hidden="true">
              {["bbqart-samolepky", "andante-logo", "ribenhouse-3d-logo"].map(key => (
                <div data-pilot-enter="circle" key={key}>
                  <Media media={{ variant: "circle", label: "", src: `/images/realizace-${key}-optimized.jpg` }} sizes="96px" />
                </div>
              ))}
            </div>
          </div>
          <div className="hero__actions"><ViewSwitch /></div>
        </div>

        <div id="prace" className={styles.anchor} />
        <Filters />
        <section className={styles.gallery} aria-label="Zakázky" data-gallery="">
          {works.map((work, i) => {
            const shots = portfolioShots(work);
            const first = shots[0];
            return (
              <WorkCard
                key={work.slug}
                href={`/realizace/${work.slug}`}
                media={{ src: first.src, variant: "square", label: first.alt }}
                eyebrow={work.client}
                title={first.title}
                portfolio={{
                  location: work.placeLabel ?? work.location,
                  locations: workPlaces(work),
                  tags: [...work.stitky, ...(work.technologies ?? [])],
                  shots, priority: i < 2,
                }}
              />
            );
          })}
        </section>
        <div className={styles.end} data-end="" data-pilot-enter>
          <button className="btn" type="button" data-more="" hidden>Další realizace</button>
          <a className="arrow-link" href="#prace">Zpět k filtrům <span aria-hidden="true">↑</span></a>
        </div>
      </Portfolio>

      {/* Seznam realizací pro vyhledávače — každá položka odkazuje na svoji
          případovku, která má vlastní CreativeWork s městem a službami. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Realizace Visibly",
          itemListOrder: "https://schema.org/ItemListUnordered",
          numberOfItems: works.length,
          itemListElement: works.map((work, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/realizace/${work.slug}`,
            item: {
              "@type": "CreativeWork",
              "@id": `${SITE_URL}/realizace/${work.slug}#realizace`,
              name: work.title,
              description: work.summary,
              url: `${SITE_URL}/realizace/${work.slug}`,
              ...(work.hero.src && { image: `${SITE_URL}${work.hero.src}` }),
              creator: { "@id": BUSINESS_ID },
              locationCreated: {
                "@type": "Place",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: work.location,
                  addressCountry: "CZ",
                },
              },
              temporalCoverage: work.rok.replace(/^(\d{2})(\d{2})[–-](\d{2})$/, "$1$2/$1$3"),
              keywords: stitky(work.stitky)
                .map((s) => s.label)
                .join(", "),
            },
          })),
        }}
      />
    </CircleMotion>
  );
}
