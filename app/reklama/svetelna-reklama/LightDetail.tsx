import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { lightInquiryUrl } from "@/lib/light-order";
import type { LightDetailPage, LinkItem } from "@/lib/types";
import { LightLetter } from "./LightLetter";
import { LightShow } from "./LightShow";
import { LightUsage } from "./LightUsage";

export function LightDetail({ page, crumbs }: { page: LightDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: lightInquiryUrl(null) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={<LightLetter media={page.heroMedia} />}>
      <ProductIndex items={[
        { label: "Den a noc", href: "#ukazka" },
        { label: "Montáž", href: "#montaz" },
        { label: "Spotřeba", href: "#spotreba" },
        { label: "Cena a servis", href: "#otazky" },
      ]} />

      <LightShow quote={quote} />

      <section className={`container ${hub.handover}`} id="navrh">
        <SectionHead title="Odkud vás lidé hledají?" circleMotion />
        <div className={hub.places} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Z protější zastávky</h3>
            <p>Postavte se tam, kde zákazník poprvé hledá váš vchod. Vyfoťte ho i se sousedními výlohami. Podle vzdálenosti navrhneme výšku písmen. Podle večerní fotky poznáme, s jakým světlem v ulici bude nápis sousedit.</p>
            <p>Máte v logu i drobný slogan? Nad dveřmi můžeme nechat jen název a slogan přesunout na sklo, kde si ho lidé přečtou zblízka.</p>
            <Link href="/navrh-loga-a-vizualni-identity" className="arrow-link"><LinkLabel>Návrh loga pro vaši provozovnu</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Z chodníku podél domu</h3>
            <p>Nápis na fasádě člověk z boku uvidí až u dveří. Oboustranná světelná výstrč nad chodníkem ukáže cestu z obou směrů. Při zaměření ověříme, kam ji můžeme ukotvit a jestli ji nezakryje sousední markýza.</p>
            <p>Je vchod dobře osvětlený i večer? Na místě porovnáme, jestli by stačila samotná cedule nebo prostorové logo bez podsvitu.</p>
            <div className={hub.actions}>
              <Link href="/reklama/reklamni-cedule" className="arrow-link"><LinkLabel>Reklamní cedule</LinkLabel></Link>
              <Link href="/reklama/3d-loga" className="arrow-link"><LinkLabel>3D loga a písmena</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="montaz" className={hub.caseStudy} data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Dvě světla nad jedenácti metry plachty.</h2>
          <PhotoViews name="andante" legend="Držák s rameny pro nasvícení banneru hotelu Andante v Praze"
            initial="drzak" project={{ label: "Hotel Andante · Praha", href: `/realizace/${page.lightProject}` }}
            views={[
              { id: "drzak", label: "Držák", src: "/images/realizace-andante-drzak-optimized.jpg", alt: "Dvě černá svítidla na bílém rameni držáku u fasády hotelu Andante v Praze" },
              { id: "montaz", label: "Montáž", src: "/images/realizace-andante-montaz-optimized.jpg", alt: "Lešení na úzkém chodníku před pražským hotelem během montáže" },
              { id: "ulice", label: "Z ulice", src: "/images/realizace-andante-hero-optimized.jpg", alt: "Svislý jedenáctimetrový banner s názvem hotelu Andante na fasádě nad chodníkem" },
            ]} />
          <div className={hub.caseText} data-pilot-sequence="reading">
            <p data-pilot-enter>Z ulice vidíte jméno hotelu. Z lešení je vidět, co ho po setmění osvětluje. Pro pražský hotel Andante jsme navrhli držák banneru i s rameny pro nasvícení z obou stran.</p>
            <p data-pilot-enter>Polohu určilo místo, kde jsme mohli držák ukotvit do nosné stěny. V úzké ulici jsme zajistili zábor části chodníku a celou sestavu namontovali z lešení za provozu hotelu.</p>
            <Link href="/tisk/bannery-a-plachty" className="arrow-link" data-pilot-enter><LinkLabel>Tisk a uchycení bannerů</LinkLabel></Link>
          </div>
        </div>
      </section>

      <LightUsage />

      <section className={`container ${hub.handover}`} id="vyroba">
        <SectionHead title="Od zaměření po rozsvícení" circleMotion />
        <div className={hub.places} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Výroba v Opavě</h3>
            <p>U prosvětlených písmen chceme, abyste i zblízka viděli souvislou plochu světla. V dílně proto ještě před cestou na montáž rozsvítíme LED moduly pod čelem a zkontrolujeme i úzké tahy a rohy písmen.</p>
            <p>U podsvíceného loga záleží i na stěně za ním. Na hrubé cihle se světlo rozloží jinak než na hladké omítce. Při návrhu proto vycházíme z fotky vaší fasády.</p>
          </div>
          <div data-pilot-enter>
            <h3>Montáž v Ostravě a celém kraji</h3>
            <p>Na výloze v Ostravě může být nad vchodem jen úzký pás pro nápis. U haly zase rozhoduje, kam se dostane montážní plošina. Zaměříme volné místo, prověříme podklad a domluvíme trasu přívodu i přístup ke zdroji.</p>
            <p>Zapojení řešíme s kvalifikovaným elektrikářem. Předem se domluvíme, kdo připraví přívod a jak se bude nápis spínat.</p>
            <Link href="/reklama-ostrava" className="arrow-link"><LinkLabel>Výroba reklamy pro Ostravu</LinkLabel></Link>
            <Link href="/moravskoslezsky-kraj" className="arrow-link"><LinkLabel>Montáže v Moravskoslezském kraji</LinkLabel></Link>
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
