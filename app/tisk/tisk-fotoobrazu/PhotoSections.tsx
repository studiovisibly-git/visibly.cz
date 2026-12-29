import Image from "next/image";
import Link from "next/link";
import { ProductIndex } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import { LinkLabel } from "@/components/LinkLabel";
import { InquiryButton } from "@/components/FinalCta";
import hub from "@/components/ServiceHub.module.css";
import type { LinkItem } from "@/lib/types";
import { Planner, SeriesLink } from "./Studio";
import s from "./Studio.module.css";

export function PhotoSections({ quote }: { quote: LinkItem }) {
  return <>
    <ProductIndex items={[
      { label: "Formát a výřez", href: "#zadani" },
      { label: "Série pro hotel", href: "#andante" },
      { label: "Předání fotky", href: "#predani" },
      { label: "Cena a dotazy", href: "#otazky" },
    ]} />
    <section id="zadani" className={`container ${hub.handover}`} data-inquiry-clearance="" data-pilot-controls="" data-pilot-sequence="reading">
      <SectionHead title="Co se vejde do obrazu?" circleMotion />
      <Planner />
    </section>
    <section id="andante" className={hub.caseStudy} data-pilot-sequence="reading">
      <div className={`container ${hub.caseGrid}`}>
        <h2 className="h2" data-pilot-enter="heading">Dva nad postel. Desítky do hotelu.</h2>
        <figure className={s.hotel} data-pilot-enter>
          <Link href="/realizace/hotel-andante" data-pilot-mask>
            <Image src="/images/realizace-andante-fotoobrazy-optimized.jpg" width={1200} height={1200}
              sizes="(max-width: 800px) 94vw, 46vw" alt="Dva svislé fotoobrazy nad zeleným čelem postele v pokoji hotelu Andante v Praze" />
          </Link>
          <figcaption>Hotel Andante · Praha</figcaption>
        </figure>
        <div className={hub.caseText}>
          <p data-pilot-enter>V pokoji pražského hotelu Andante visí vedle sebe dva různé motivy. Na jednom se opakuje teplý odstín dřeva, na druhém tmavá zeleň čela postele. Do pokojů jsme vytiskli desítky obrazů.</p>
          <p data-pilot-enter>Zařizujete víc místností? Napište, kolik obrazů patří do každé z nich. Pro společný náhled stačí jedna fotka, ostatní motivy nám můžete poslat ve složce.</p>
          <div className={hub.actions} data-pilot-enter>
            <SeriesLink />
            <Link href="/realizace/hotel-andante" className="arrow-link"><LinkLabel>Celá realizace</LinkLabel></Link>
          </div>
        </div>
      </div>
    </section>
    <section id="predani" className={`container ${hub.handover}`} data-pilot-sequence="reading">
      <SectionHead title="Z telefonu rovnou do tisku" circleMotion />
      <ol className={s.steps}>
        <li data-pilot-enter><h3>Vyberte originál</h3><p>V galerii najděte původní fotku. Při sdílení zvolte plnou velikost. U kopie stažené z chatu se často ztratí jemné detaily.</p></li>
        <li data-pilot-enter><h3>Pošlete nám odkaz</h3><p>Do poptávky vložte odkaz na originál v cloudu nebo úschovně a povolte stažení. Fotku můžete přiložit i k odpovědi na potvrzovací e-mail.</p></li>
        <li data-pilot-enter><h3>Domluvíme předání</h3><p>Zkontrolujeme ostrost a společně doladíme výřez i provedení. V Opavě obraz vytiskneme, zabalíme a připravíme k vyzvednutí nebo doručení.</p></li>
      </ol>
      <div className={hub.actions} data-pilot-enter>
        <InquiryButton {...quote} />
        <Link href="/technologie/solventni-tisk" className="arrow-link"><LinkLabel>Jak tiskneme na Epsonu</LinkLabel></Link>
      </div>
    </section>
  </>;
}
