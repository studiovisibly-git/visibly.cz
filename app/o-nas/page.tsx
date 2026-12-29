import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { FinalCta, SectionHead } from "@/components/Sections";
import { ServiceOpening } from "@/components/ServiceHub";
import hub from "@/components/ServiceHub.module.css";
import { localBusinessSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import {
  ADDRESS_FULL, EMAIL, EMAIL_HREF, INQUIRY_URL, MAPS_URL, PHONE_DISPLAY, PHONE_HREF, SITE_URL,
} from "@/lib/site";
import { PrintProof } from "./PrintProof";
import { WorkshopTour } from "./WorkshopTour";
import s from "./About.module.css";

const title = "Grafické studio a tiskárna v Opavě | Visibly";
const description = "Nahlédněte do grafického studia a výroby Visibly v Opavě. Navrhujeme loga a weby, tiskneme a montujeme reklamu v Opavě, Ostravě i celém Moravskoslezském kraji.";

export const metadata = buildMetadata({ title, description, path: "/o-nas" });

export default function ONasPage() {
  return (
    <CircleMotion className={`${hub.page} ${s.about}`}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: title,
        description,
        url: `${SITE_URL}/o-nas`,
        inLanguage: "cs",
        mainEntity: localBusinessSchema,
      }} />
      <Breadcrumbs items={[{ label: "O nás", href: "/o-nas" }]} />

      <ServiceOpening
        lines={["Grafické studio ", "a tiskárna ", "v Opavě."]}
        lead="Jsme Visibly. Od stolu grafika je to u nás pár kroků k tiskárně. Navrhneme vám logo, vytvoříme web a vyrobíme reklamu od vizitky po polep auta."
        inquiry={{ label: "Probrat zakázku", href: INQUIRY_URL }}
        scrollHref="#vyroba"
        scrollLabel="Projít výrobu"
        hint={<a className={s.inline} href="#navsteva">{ADDRESS_FULL}</a>}
      >
        <PrintProof />
      </ServiceOpening>

      <section id="vyroba" className="container" aria-labelledby="prohlidka" data-inquiry-clearance="">
        <h2 className={`h2 ${s.tourTitle}`} id="prohlidka" data-pilot-enter="heading">Prohlídka opavské dílny</h2>
        <WorkshopTour />
      </section>

      <section id="principy" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Co přinést do grafického studia?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Stačí i fotka z mobilu</h3>
            <p>Otevíráte obchod? Vyfoťte nám výlohu z protějšího chodníku. Na fotce vám ukážeme, odkud půjde přečíst název a kolik skla můžeme polepit, aby bylo pořád vidět dovnitř. Pokud zatím máte jen jméno, navrhneme i logo.</p>
            <Link href="/navrh-loga-a-vizualni-identity" className="arrow-link"><LinkLabel>Logo a vizuální identita</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Máte už vlastní grafiku?</h3>
            <p>Pošlete nám soubor, který máte. Zjistíme, jak velký nápis z něj půjde vytisknout a co potřebuje grafik překreslit. Z hotového návrhu připravíme podklady pro tisk, řezání fólie i pro web.</p>
            <Link href="/tisk" className="arrow-link"><LinkLabel>Co u nás vytisknete</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={hub.caseStudy} data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid} ${s.project}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Kolik lesa se vejde na vizitku?</h2>
          <PhotoViews name="studio-ps-green" legend="Naše práce pro PS GREEN z Opavy" initial="tisk" views={[
            { id: "tisk", label: "Trička a vizitky", src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg", alt: "Světlý a tmavý potisk triček, vizitky s červeným stromkem a firemní tiskoviny" },
            { id: "auto", label: "Auto", src: "/images/realizace-ps-green-polep-optimized.jpg", alt: "Bílý pick-up PS GREEN s kontaktem na dveřích a lesem přes zadní kolo" },
            { id: "sada", label: "Celá sada", src: "/images/realizace-ps-green-optimized.jpg", alt: "Web na obrazovce notebooku, pracovní oblečení a tiskoviny před autem PS GREEN" },
          ]} project={{ label: "PS GREEN · Opava", href: "/realizace/ps-green" }} />
          <div className={hub.caseText}>
            <p data-pilot-enter>Na vizitku opavské firmy PS GREEN stačil jediný červený stromek. Na korbu pick-upu se vešel celý les. Bílé dveře jsme nechali volné pro název a telefon, aby je lidé přečetli i z druhé strany ulice.</p>
            <p data-pilot-enter>Na tmavé tričko jsme vytiskli světlý nápis, na bílé tmavý. Červený stromek zůstal na obou. Potkáte ho i na webu, který jsme pro PS GREEN vytvořili.</p>
            <div className={hub.actions} data-pilot-enter>
              <Link className="arrow-link" href="/webdesign"><LinkLabel>Jak navrhujeme weby</LinkLabel></Link>
              <Link className="arrow-link" href="/realizace"><LinkLabel>Další realizace</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="navsteva" className={`container ${hub.handover}`} data-pilot-sequence="reading" data-inquiry-clearance="">
        <SectionHead title="Zastavte se u nás v Opavě." />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>{ADDRESS_FULL}</h3>
            <p>Zavolejte předem na <a className={s.inline} href={PHONE_HREF}>{PHONE_DISPLAY}</a>. Domluvíme si čas a připravíme vzorky papírů, fólií nebo látek. Máte na vizitce přesně tu modrou, kterou chcete i na autě? Přineste ji. Odstíny porovnáme vedle sebe na denním světle.</p>
            <a href={PHONE_HREF} className="arrow-link"><LinkLabel>Domluvit konzultaci v dílně</LinkLabel></a>
            <Link href="/kontakt#studio" className="arrow-link"><LinkLabel>Kde nás najdete</LinkLabel></Link>
            <a href={MAPS_URL} className="arrow-link" target="_blank" rel="noopener noreferrer"><LinkLabel>Otevřít v mapě</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>Do Ostravy přijedeme za vámi</h3>
            <p>Výlohu zaměříme na místě. Návrh můžeme projít online a na polep se vrátíme v domluvený den. Z Opavy jezdíme na montáže po celém Moravskoslezském kraji. Tiskoviny posíláme po celém Česku.</p>
            <Link href="/polepy-ostrava" className="arrow-link"><LinkLabel>Polepy v Ostravě</LinkLabel></Link>
            <Link href="/moravskoslezsky-kraj" className="arrow-link"><LinkLabel>Kde v kraji pracujeme</LinkLabel></Link>
          </div>
        </div>
      </section>

      <FinalCta
        title="Co spolu vyrobíme?"
        text="Napište nám, co chystáte a kdy to potřebujete. Když přiložíte fotku nebo návrh, můžeme rovnou probrat materiál a cenu."
        cta={{ label: "Probrat zakázku", href: INQUIRY_URL }}
        secondary={{ label: EMAIL, href: EMAIL_HREF }}
      />
    </CircleMotion>
  );
}
