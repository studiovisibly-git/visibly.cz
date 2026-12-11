import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { ParallaxHeading } from "@/components/ParallaxHeading";
import { getBrandIndex, getCatalog } from "@/lib/malfini";
import { poptavkaUrl } from "@/lib/poptavka";
import { buildMetadata } from "@/lib/seo";

const CATALOG_DIRECT = "https://onlinecatalog.malfini.com/visibly.cz/cs/catalog";
const inquiry = poptavkaUrl("reklamni-textil");
export const revalidate = 43200;

export const metadata = buildMetadata({
  title: "Katalog MALFINI — textil k potisku | Visibly Opava",
  description: "Vyberte tričko, polokošili, mikinu nebo pracovní oděv MALFINI. Model a barvu přenesete do poptávky. Visibly v Opavě připraví cenu textilu s potiskem.",
  path: "/reklama/reklamni-textil/katalog-malfini",
});

export default async function KatalogMalfiniPage() {
  const catalog = await getCatalog();
  const brandIndex = catalog ? await getBrandIndex(catalog) : {};
  return (
    <>
      <section className="textile-catalog__frame textile-catalog__opening">
        <Breadcrumbs items={[
          { label: "Potisk textilu", href: "/reklama/reklamni-textil" },
          { label: "Katalog MALFINI", href: "/reklama/reklamni-textil/katalog-malfini" },
        ]} />
        <ParallaxHeading text="Vyberte model. A jeho barvu." lines={["Vyberte model.", "A jeho barvu."]} fromTop className="textile-catalog__title" />
        <div className="textile-catalog__opening-foot">
          <p>Trička, polokošile, mikiny a pracovní oděvy. U modelu vyberte barvu a přejděte k nacenění s potiskem.</p>
          <div className="textile-catalog__actions">
            <a className="btn btn--solid" href="#katalog">Vybrat model a barvu <span aria-hidden="true">↓</span></a>
            <Link className="arrow-link" href={inquiry}>Pomoci s výběrem textilu <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="textile-catalog__frame textile-catalog__models" id="katalog" aria-labelledby="models-title">
        <h2 id="models-title" className="textile-catalog__section-title" data-reveal>Textil pro vaše logo.</h2>
        <p className="textile-catalog__intro">Prohledejte katalog podle názvu či kódu nebo vyberte typ oblečení, značku a barvu.</p>
        {catalog ? <CatalogBrowser catalog={catalog} brandIndex={brandIndex} /> : (
          <div className="textile-catalog__unavailable" role="status">
            <p>Katalog se teď nepodařilo načíst. Popište nám oděv, barvu a počet kusů, s výběrem vám pomůžeme.</p>
            <Link className="btn btn--solid" href={inquiry}>Pomoci s výběrem textilu <span aria-hidden="true">↗</span></Link>
            <a className="arrow-link" href={CATALOG_DIRECT} target="_blank" rel="noopener">Otevřít katalog dodavatele <span aria-hidden="true">↗</span></a>
          </div>
        )}
        <noscript><p>Pro filtrování na této stránce zapněte JavaScript nebo <a href={CATALOG_DIRECT}>otevřete celý katalog dodavatele</a>.</p></noscript>
        <p className="catalog__source">Produktová data a fotografie: <strong>MALFINI®.</strong> <a href={CATALOG_DIRECT} target="_blank" rel="noopener">Prohlédnout katalog dodavatele ↗</a></p>
      </section>
      <section className="textile-catalog__frame textile-catalog__help">
        <h2 className="textile-catalog__section-title" data-reveal>S výběrem<br /> vám pomůžeme.</h2>
        <div>
          <p>Napište, kdo bude oblečení nosit, při jaké práci a kolik kusů potřebujete.</p>
          <Link className="btn btn--solid" href={inquiry}>Pomoci s výběrem textilu <span aria-hidden="true">↗</span></Link>
          <Link className="arrow-link textile-catalog__back" href="/reklama/reklamni-textil">Zpět na potisk textilu <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
