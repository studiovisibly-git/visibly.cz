import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { TextileSelection } from "@/components/TextileSelection";
import { CircleMotion } from "@/components/CircleMotion";
import { FinalCta } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { CATALOG_PATH, getCatalog } from "@/lib/malfini";
import { getCatalogIndex } from "@/lib/malfini-index";
import { poptavkaUrl } from "@/lib/poptavka";
import { buildMetadata } from "@/lib/seo";

const supplier = "https://onlinecatalog.malfini.com/visibly.cz/cs/catalog";
const service = { label: "Potisk textilu", href: "/reklama/reklamni-textil" };
const inquiry = { label: "Poptat textil s potiskem", href: poptavkaUrl("reklamni-textil") };
export const revalidate = 43200;

export const metadata = buildMetadata({
  title: "Katalog MALFINI s cenami | Reklamní textil k potisku | Visibly",
  description: "Vyberte trička, mikiny, tašky i čepice MALFINI. Porovnejte ceny podle barev a velikostí. Textil s potiskem dodáme do Ostravy, Opavy i po celém kraji.",
  path: CATALOG_PATH,
  image: "/images/visibly-service-textil-optimized.jpg",
});

export default async function KatalogMalfiniPage() {
  const catalog = await getCatalog();
  const index = catalog && await getCatalogIndex(catalog);
  return (
    <>
      <Breadcrumbs items={[service, { label: "Katalog MALFINI", href: CATALOG_PATH }]} />
      <CircleMotion persist className="container textile-catalog__opening" sequence="reading">
        <h1 className="display-xl" data-pilot-drift="hero"><span data-pilot-line>Katalog MALFINI</span></h1>
        <div className="textile-catalog__actions" data-pilot-enter>
          <TextileSelection>
            <p>Trička, tašky i čepice v jedné poptávce. Tlačítkem plus přidáte každý model ve vybrané barvě.</p>
            <Link className="arrow-link" href={inquiry.href}><LinkLabel>Nechat si poradit</LinkLabel></Link>
          </TextileSelection>
        </div>
      </CircleMotion>
      <section className="textile-catalog__frame textile-catalog__models" id="katalog" aria-label="Výběr textilu">
        {catalog && index ? <CatalogBrowser catalog={catalog} index={index} /> : (
          <div className="textile-catalog__unavailable" role="status">
            <p>Katalog se teď nepodařilo načíst. Napište nám, jaký textil a kolik kusů potřebujete.</p>
            <Link className="btn btn--solid" href={inquiry.href}>Pomoci s výběrem textilu</Link>
            <a className="arrow-link" href={supplier} target="_blank" rel="noopener"><LinkLabel>Katalog dodavatele</LinkLabel></a>
          </div>
        )}
        <noscript><p>Pro filtrování a ceny zapněte JavaScript nebo <a href={supplier}>otevřete katalog dodavatele</a>.</p></noscript>
        <CircleMotion persist className="catalog__source">
          <p data-pilot-enter>Fotografie a údaje o textilu dodává <a href={supplier} target="_blank" rel="noopener">MALFINI® ↗</a>. Dostupnost ověříme před potvrzením zakázky.</p>
          <p data-pilot-enter>Vybíráte textil pro tým? <Link href="/pruvodce/jak-vybrat-potisk-textilu-pro-firmu">Vyberte potisk podle použití</Link> a ověřte si, <Link href="/pruvodce/jaky-format-loga-poslat-do-tiskarny">jaké logo poslat na světlá a tmavá trička</Link>.</p>
        </CircleMotion>
      </section>
      <CircleMotion persist className="textile-catalog__help">
        <FinalCta circleMotion title="Jaký textil vybrat?" text="Napište, pro koho textil chystáte a kolik kusů potřebujete. Doporučíme model i potisk a domluvíme dodání do Ostravy, Opavy nebo kamkoli v Moravskoslezském kraji." cta={inquiry} secondary={service} />
      </CircleMotion>
    </>
  );
}
