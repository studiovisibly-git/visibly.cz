import Link from "next/link";
import type { ComponentProps } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { CircleFaq } from "./CircleFaq";
import { JsonLd } from "./JsonLd";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { SectionHead } from "./Sections";
import { ServiceGuides } from "./ServiceGuides";
import { ServiceOpening } from "./ServiceHub";
import hub from "./ServiceHub.module.css";
import { areaServed, ostravaAreaServed, serviceSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import type { LinkItem } from "@/lib/types";
import { getWork } from "@/lib/works";

type LocalPage = {
  path: string;
  name: string;
  description: string;
  offers: LinkItem[];
  area?: typeof areaServed;
  faq: { q: string; a: string }[];
};

type Opening = Omit<ComponentProps<typeof ServiceOpening>, "children"> & {
  path: string;
  crumb: string;
  project: string;
  image: string;
  alt: string;
};

export function LocalOpening({ path, crumb, project, image, alt, ...opening }: Opening) {
  const { client, location } = getWork(project);
  return (
    <>
      <Breadcrumbs items={[{ label: crumb, href: path }]} />
      <ServiceOpening {...opening}>
        <Link data-pilot-enter className={`hero__example ${hub.example}`} href={`/realizace/${project}`}>
          <div className={hub.sticker}>
            <Media media={{ label: client, variant: "circle", src: image, alt }}
              sizes="(max-width: 720px) 84vw, (max-width: 1440px) 42vw, 600px" priority />
          </div>
          <span className={`arrow-link ${hub.caption}`}><LinkLabel>{client} · {location}</LinkLabel></span>
        </Link>
      </ServiceOpening>
    </>
  );
}

export function RegionalQuestions({ path, name, description, offers, faq, title, area, guides }: LocalPage & { title: string; guides: LinkItem[] }) {
  const region = path === "/moravskoslezsky-kraj"
    ? areaServed.filter(entry => entry["@type"] !== "Country") : ostravaAreaServed;
  return (
    <>
      <section className={`container ${hub.questions}`} data-pilot-sequence="reading">
        <div>
          <SectionHead circleMotion title={title} />
          <ServiceGuides items={guides} />
        </div>
        <CircleFaq items={faq} name={path.slice(1)} inSequence />
      </section>
      <JsonLd data={{
        ...serviceSchema({ name, description, url: `${SITE_URL}${path}`, area: area ?? region }),
        hasOfferCatalog: {
          "@type": "OfferCatalog", name,
          itemListElement: offers.map(({ label, href }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: label, url: `${SITE_URL}${href.split("#")[0]}` },
          })),
        },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
    </>
  );
}
