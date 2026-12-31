import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { FinalCta } from "@/components/Sections";
import { buildMetadata } from "@/lib/seo";
import { INQUIRY_URL, SITE_URL } from "@/lib/site";
import guide from "../pruvodce/Guide.module.css";
import { Directory } from "./Directory";
import { groups } from "./tools";

const path = "/nastroje";
const title = "Kalkulačky a konfigurátory";
const description = "Spočítejte plochu polepu, rozměry etikety i spotřebu světelné reklamy. Nastavte si banner nebo 3D logo a zkontrolujte rozlišení a spadávku před tiskem.";

export const metadata = buildMetadata({
  title: title + " pro tisk a reklamu | Visibly",
  description,
  path,
  image: "/images/plakaty/serie.webp",
});

export default function ToolsPage() {
  const items = groups.flatMap(group => group.items);
  return (
    <CircleMotion className={guide.page}>
      <Breadcrumbs items={[{ label: "Průvodce", href: "/pruvodce" }, { label: title, href: path }]} />
      <Directory />
      <FinalCta circleMotion
        title="Potřebujete poradit?"
        text="Napište nám, co chcete vyrobit. Pomůžeme vám s rozměry, materiálem i přípravou podkladů."
        cta={{ label: "Probrat zadání", href: INQUIRY_URL }}
      />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": SITE_URL + path,
        url: SITE_URL + path,
        name: title,
        description,
        inLanguage: "cs",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map(({ title, href }, i) => ({
            "@type": "ListItem", position: i + 1, name: title, url: SITE_URL + href,
          })),
        },
      }} />
    </CircleMotion>
  );
}
