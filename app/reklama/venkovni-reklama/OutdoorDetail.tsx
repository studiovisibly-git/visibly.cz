import Link from "next/link";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { Directory, SectionHead } from "@/components/Sections";
import { PrintPair, ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import hub from "@/components/ServiceHub.module.css";
import { exteriorInquiryUrl } from "@/lib/exterior-order";
import type { LinkItem, OutdoorDetailPage } from "@/lib/types";
import s from "./OutdoorDetail.module.css";
import { Branding } from "./Branding";
import { Picker } from "./Picker";
import { Shopfront } from "./Shopfront";
import { Yard } from "./Yard";

export function OutdoorDetail({ page, crumbs }: { page: OutdoorDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: exteriorInquiryUrl(null) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={<Shopfront><Branding /></Shopfront>}>
      <ProductIndex items={[
        { label: "Výběr", href: "#vyber" },
        { label: "Realizace", href: "#realizace" },
        { label: "Montáž", href: "#montaz" },
        { label: "Možnosti", href: "#varianty" },
      ]} />

      <Picker><Yard /></Picker>

      <section id="realizace" className={hub.caseStudy} data-pilot-sequence="reading" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Podle kotouče až k provozovně</h2>
          <figure className={hub.gallery} data-pilot-enter>
            <Media media={page.heroMedia} />
            <figcaption className={s.caption}>
              <Link className="arrow-link" href={`/realizace/${page.outdoorProject}`}><LinkLabel>{page.heroMedia.label}</LinkLabel></Link>
            </figcaption>
          </figure>
          <div className={hub.caseText}>
            <p data-pilot-enter>Pro Řezání betonu v Opavě jsme navrhli znak, který řidič cestou potká dvakrát. Poprvé na banneru podél příjezdu, podruhé na černé ceduli u firmy.</p>
            <p data-pilot-enter>Červenobílý kotouč spojuje obě místa. Velikost písmen na ceduli jsme volili podle toho, jak daleko od budovy řidič hledá odbočku.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry="">
              <InquiryButton {...quote} />
            </div>
          </div>
        </div>
      </section>

      <PrintPair id="ulice" title="Jak host najde vchod z úzké ulice?" linkPhotos square items={[
        {
          src: "/images/realizace-ribenhouse-hero-optimized.jpg",
          alt: "Zelený banner Riben House vyložený kolmo do pražské ulice",
          title: "Kolmo k fasádě",
          text: "Při chůzi podél domů vidíte nápisy nad výlohami zešikma. Proto jsme pro pražský Riben House vyvěsili zelený banner kolmo ke zdi.",
          link: { label: "Celá zakázka Riben House", href: "/realizace/ribenhouse" },
        },
        {
          src: "/images/realizace-ribenhouse-vstup-optimized.jpg",
          alt: "Název Riben House mezi dvěma monogramy ve skle nad vstupem",
          title: "Přímo nad dveřmi",
          text: "Zblízka host pozná správné dveře podle názvu a dvou monogramů. Oba motivy jsme nalepili na sklo uvnitř kamenného portálu.",
          link: { label: "Řezaná grafika na sklo", href: "/polepy/rezana-grafika" },
        },
      ]} />

      <section className={`container ${hub.handover}`} id="montaz" data-pilot-sequence="reading">
        <SectionHead title="Co potřebujeme pro nacenění a montáž?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Dvě fotky a jeden rozměr</h3>
            <p>Vyfoťte provozovnu z protějšího chodníku nebo od odbočky. Druhý snímek pořiďte zblízka, ať vidíme povrch a případné překážky. Připište šířku výlohy nebo vzdálenost mezi sloupky plotu.</p>
            <p>Do fotky zakreslíme návrh. Po odsouhlasení rozměrů připravíme v Opavě grafiku, výrobu a uchycení.</p>
            <Link className="arrow-link" href="/reklama/svetelna-reklama"><LinkLabel>Když má být nápis vidět i večer</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Zaměření na místě</h3>
            <p>U fasády ověříme výšku, zateplení a prostor pro montážní techniku. U vjezdu si projdeme příjezd z obou směrů. Zaparkovaná dodávka může z jedné strany zakrýt celou šipku.</p>
            <p>Venkovní reklamu montujeme v Opavě, Ostravě a po celém Moravskoslezském kraji. Termín přizpůsobíme provozu u vás.</p>
            <Link className="arrow-link" href="/reklama-ostrava"><LinkLabel>Reklamní výroba pro Ostravu</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section id="varianty" className={`container ${hub.handover}`}>
        <SectionHead title="Co chcete venku zařídit?" />
        <Directory items={[
          { title: "Označit budovu", text: "Na fasádu nebo ke dveřím vyberte desku podle povrchu a velikosti nápisu.", href: "/reklama/reklamni-cedule", cta: "Reklamní cedule" },
          { title: "Navést zákazníky", text: "Propojte příjezd k firmě se směrovkami k parkování, recepci a výdeji zboží.", href: "/reklama/orientacni-systemy", cta: "Orientační systémy" },
          { title: "Upozornit na akci", text: "Pro sezónní kampaň zvolte banner na plot. Spočítejte si plochu a vyberte způsob uchycení.", href: "/tisk/bannery-a-plachty", cta: "Bannery a plachty" },
          { title: "Pronajmout plochu", text: "V Opavě pronajímáme plochy na Těšínské naproti zimnímu stadionu. Ověříme vám termín a cenu.", href: "/reklamni-plochy-opava", cta: "Reklamní plochy v Opavě" },
        ]} />
      </section>
    </ServiceDetail>
  );
}
