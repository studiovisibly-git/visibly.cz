import Link from "next/link";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { SectionHead } from "@/components/Sections";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import hub from "@/components/ServiceHub.module.css";
import type { LinkItem, WayfindingDetailPage } from "@/lib/types";
import { wayfindingInquiryUrl } from "@/lib/wayfinding-order";
import { Building } from "./Building";
import { Journey } from "./Journey";
import { Materials } from "./Materials";
import { SignCollection } from "./SignCollection";
import { WayPlanner } from "./WayPlanner";

export function WayfindingDetail({ page, crumbs }: { page: WayfindingDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: wayfindingInquiryUrl(null) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={<Building />}>
      <ProductIndex items={[
        { label: "Trasa", href: "#trasa" },
        { label: "Prvky", href: "#prvky" },
        { label: "Materiály", href: "#materialy" },
        { label: "Zadání", href: "#zadani" },
      ]} />

      <Journey />
      <SignCollection />

      <section id="realizace" className={hub.caseStudy} data-pilot-sequence="reading" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Ke 102 doprava. Ke 103 rovně.</h2>
          <PhotoViews name="riben" legend="Značení apartmánového domu Riben House v Praze" initial="cedulky" views={[
            { id: "cedulky", label: "Směrovka", src: page.heroMedia.src, alt: page.heroMedia.alt },
            { id: "ulice", label: "Ulice", src: "/images/realizace-ribenhouse-hero-optimized.jpg", alt: "Zelený banner Riben House kolmo k fasádě domu" },
            { id: "vstup", label: "Vchod", src: "/images/realizace-ribenhouse-vstup-optimized.jpg", alt: "Název a monogramy z řezané fólie nad vstupem do apartmánů" },
            { id: "hala", label: "Hala", src: "/images/realizace-ribenhouse-3d-logo-optimized.jpg", alt: "Prostorové logo Riben House na stěně vstupní haly" },
          ]} />
          <div className={hub.caseText}>
            <p data-pilot-enter>V pražském Riben House se hosté často ubytují sami. Dům poznají už z ulice podle zeleného banneru. Stejný monogram je vítá na skle nad vchodem i na stěně v hale.</p>
            <p data-pilot-enter>V chodbě už host hledá jen číslo svého apartmánu. Ze stříbrného dibondu jsme vyfrézovali cedulky se zaoblenými rohy. Dvě čísla a dvě šipky jsme vytiskli přímo na desku UV tiskem.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry="">
              <InquiryButton {...quote} />
              <Link className="arrow-link" href={`/realizace/${page.wayfindingProject}`}><LinkLabel>Celá zakázka Riben House</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <Materials />

      <section id="montaz" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Od půdorysu po montáž" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Kde se cesta dělí?</h3>
            <p>Do půdorysu zakreslíme trasu od parkoviště nebo recepce. Projdeme ji s vámi a vyznačíme místa, kde se člověk rozhoduje. Směrovku musí vidět ještě před odbočkou, i když jsou dveře otevřené.</p>
            <p>Podle vzdálenosti zvolíme velikost písma a na místě ověříme kontrast. U proskleného vstupu zkontrolujeme, jestli se v tabuli neodráží okno.</p>
            <Link className="arrow-link" href="/reklama/venkovni-reklama"><LinkLabel>Jak označit vjezd a fasádu</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Které údaje nechat výměnné?</h3>
            <p>Před výrobou společně projdeme seznam místností, názvy oddělení a směry šipek. Ve škole může zůstat číslo učebny celé roky. Rozvrh vedle něj musí jít vyměnit během chvíle.</p>
            <p>Cedulky vyrobíme v Opavě, roztřídíme je podle podlaží a na místě je osadíme podle povrchu stěn a dveří. Nakonec si projdeme trasu oběma směry.</p>
            <Link className="arrow-link" href="/reklama/interierova-reklama"><LinkLabel>Logo a grafika v interiéru</LinkLabel></Link>
          </div>
        </div>
      </section>
      <WayPlanner />
    </ServiceDetail>
  );
}
