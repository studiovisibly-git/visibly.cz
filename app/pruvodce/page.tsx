import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { EditorialList, FinalCta } from "@/components/Sections";
import { ScrollCta } from "@/components/ScrollCta";
import { allGuides, guideCategories } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";
import { INQUIRY_URL, SITE_URL } from "@/lib/site";
import { Archive } from "./Archive";
import { editorialItem } from "./editorial";
import s from "./Guide.module.css";

const title = "Průvodce tiskem a reklamou";
const description = "Připravte PDF z Canvy, spočítejte rozlišení plakátu, změřte etiketu nebo zjistěte cenu polepu auta. Vyzkoušejte kalkulačky a šablony Visibly v Opavě.";

export const metadata = buildMetadata({
  title: title + " — praktické rady | Visibly Opava",
  description,
  path: "/pruvodce",
  image: "/images/letaky/hero.webp",
});

export default function PruvodcePage() {
  const shortcuts = allGuides.flatMap(guide => guide.featured
    ? [{ ...guide.featured, cover: guide.cover, href: `/pruvodce/${guide.slug}` }] : []
  ).sort((a, b) => a.position - b.position);

  const items = guideCategories.flatMap(category => allGuides
    .filter(guide => guide.category === category)
    .map(guide => ({
      ...editorialItem(guide),
      keywords: [
        guide.metaDescription, guide.service.label, guide.searchTerms,
        ...(guide.layout ? [] : guide.body.flatMap(block => "h2" in block ? [block.h2] : [])),
      ].join(" "),
    })));

  return (
    <CircleMotion className={s.page}>
      <Breadcrumbs items={[{ label: "Průvodce", href: "/pruvodce" }]} />
      <section className={`container ${s.opening}`} aria-labelledby="nazev" data-inquiry-intro="" data-pilot-opening="" data-pilot-sequence="reading">
        <div>
          <h1 className="display-xl" data-pilot-drift="hero" id="nazev">
            <span data-pilot-line>Průvodce tiskem</span>{" "}
            <span data-pilot-line>a reklamou.<span className={s.inks} aria-hidden="true"><i /><i /><i /></span></span>
          </h1>
          <div className={s.intro}>
            <p className="hero__sub" data-pilot-enter>Na ukázkách z naší dílny v Opavě uvidíte, jak vybrat materiál, připravit data a za co se vyplatí připlatit.</p>
            <div className={s.actions} data-pilot-enter>
              <ScrollCta href="#temata">Všechny články ({items.length})</ScrollCta>
              <Link className="arrow-link" href="/nastroje"><LinkLabel>Kalkulačky a konfigurátory</LinkLabel></Link>
            </div>
          </div>
        </div>
        <div>
          <h2 className="sr-only">S čím potřebujete poradit?</h2>
          <EditorialList variant="shortcuts" items={shortcuts} />
        </div>
      </section>

      <Archive items={items} />

      <FinalCta circleMotion
        title="Potřebujete poradit?"
        text="Napište, co chcete vyrobit a kde to budete používat. Společně vybereme materiál i provedení."
        cta={{ label: "Probrat zadání", href: INQUIRY_URL }}
      />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": SITE_URL + "/pruvodce",
        url: SITE_URL + "/pruvodce", name: title, description, inLanguage: "cs",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem", position: index + 1, name: item.title, url: SITE_URL + item.href,
          })),
        },
      }} />
    </CircleMotion>
  );
}
