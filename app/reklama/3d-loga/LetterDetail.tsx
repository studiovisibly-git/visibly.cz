import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { InquiryButton } from "@/components/FinalCta";
import { Media } from "@/components/Media";
import { PhotoViews } from "@/components/PhotoViews";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import detail from "@/components/ServiceDetail.module.css";
import { letterInquiryUrl } from "@/lib/letter-order";
import type { LetterDetailPage, LinkItem } from "@/lib/types";
import { LetterPlanner } from "./LetterPlanner";
import s from "./Letter.module.css";

export function LetterDetail({ page, crumbs }: { page: LetterDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: letterInquiryUrl(null) };
  const project = "/realizace/" + page.letterProject;
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={
      <figure className={detail.installation} data-pilot-enter>
        <Media media={page.heroMedia} priority parallax={false} sizes="(max-width: 800px) 94vw, 46vw" />
        <figcaption className={s.caption}>
          <Link className="arrow-link" href={project}><LinkLabel>{page.heroMedia.label}</LinkLabel></Link>
          <a className="arrow-link" href="#montaz"><LinkLabel arrow="↓">Jak jsme písmena osadili</LinkLabel></a>
        </figcaption>
      </figure>
    }>
      <ProductIndex items={[
        { label: "3D model", href: "#model" },
        { label: "Rozměry", href: "#zadani" },
        { label: "Realizace", href: "#andante" },
        { label: "Cena 3D loga", href: "#cena" },
      ]} />

      <LetterPlanner />

      <section id="andante" className={hub.caseStudy} data-inquiry-clearance="" data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Jeden podpis. Dvě různé stěny.</h2>
          <PhotoViews name="andante" legend="Dvě prostorová loga hotelu Andante v Praze"
            initial="stena" project={{ label: "Hotel Andante · Praha", href: "/realizace/hotel-andante" }}
            views={[
              { id: "stena", label: "V hale", src: "/images/realizace-andante-logo-optimized.jpg", alt: "Zlatavý podpis hotelu Andante s hvězdami na hladké světlé stěně v hale" },
              { id: "lamely", label: "V kavárně", src: "/images/realizace-andante-kavarna-optimized.jpg", alt: "Prostorové logo Andante na svislých dřevěných lamelách nad stolky v kavárně" },
            ]} />
          <div className={hub.caseText}>
            <p data-pilot-enter>V hale pražského hotelu Andante se i nejtenčí tah podpisu dobře čte na hladké stěně. O pár kroků dál v kavárně za ním běží jedna tmavá spára za druhou.</p>
            <p data-pilot-enter>Pro druhý nápis jsme proto změnili odstín i hloubku písmen. Podívejte se, jak se na lamelách oddělí jemná linka pod podpisem.</p>
            <Link href="/reklama/interierova-reklama" className="arrow-link" data-pilot-enter><LinkLabel>Další možnosti v interiéru</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover}`} id="provedeni" data-pilot-sequence="reading">
        <SectionHead title="Co uvidíte z chodníku a co od pultu?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>3D logo na recepci</h3>
            <p>Za pultem bývá logo ve výšce očí. Zblízka tak vidíte i každou hranu. U matného nápisu z PVC zůstane v popředí barva značky. Na lesklém plexiskle se při chůzi po hale posouvá odraz oken.</p>
            <p>Pokud za recepcí visí lamely, změříme jejich rozteč. Už v návrhu pohlídáme, aby tečka nad „i“ nevyšla přímo do mezery.</p>
            <Link href="/navrh-loga-a-vizualni-identity" className="arrow-link"><LinkLabel>Potřebuji navrhnout i značku</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Plastická písmena na fasádu</h3>
            <p>Nad vchodem se na nápis díváte zespodu. Když přicházíte podél domu, vidíte hlavně boky písmen. Podle tohoto pohledu volíme jejich hloubku i mezery, aby znaky nesplynuly.</p>
            <p>U větších nápisů můžeme boky vytvarovat z hliníku. Pro večerní provoz s vámi porovnáme, jestli má svítit čelo, nebo stěna za nápisem.</p>
            <Link href="/reklama/svetelna-reklama" className="arrow-link"><LinkLabel>Porovnat světelné nápisy ve dne a v noci</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section id="montaz" className={hub.caseStudy} data-inquiry-clearance="" data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid} ${s.mount}`}>
          <h2 className="h2" data-pilot-enter="heading">Jak srovnat deset písmen pod jeden znak?</h2>
          <figure data-pilot-enter>
            <Media media={{ label: "Montáž RIBEN HOUSE", variant: "square",
              src: "/images/realizace-ribenhouse-montaz-optimized.jpg",
              alt: "Montážník se žlutou vodováhou osazuje zelená písmena podle vodicí pásky pod monogramem RH" }} />
            <figcaption className={s.caption}>
              <Link href={project} className="arrow-link"><LinkLabel>Montáž RIBEN HOUSE · Praha</LinkLabel></Link>
            </figcaption>
          </figure>
          <div className={hub.caseText}>
            <p data-pilot-enter>V hale RIBEN HOUSE jsme pod kulatý monogram osazovali každé písmeno zvlášť. Vodováhou jsme vyznačili vodicí linku a podle ní srovnali oba řádky.</p>
            <p data-pilot-enter>U vašeho loga připravíme podle podkladu šablonu pro lepení nebo vrtání. Pokud mají písmena svítit, ještě před montáží určíme, kudy vést kabely a kde zůstane přístup ke zdroji.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry=""><InquiryButton {...quote} /></div>
          </div>
        </div>
      </section>

      <section id="cena" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Kolik stojí výroba 3D loga?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Výroba v Opavě</h3>
            <p>U menšího interiérového loga začíná cena v jednotkách tisíc korun bez DPH. U prosvětlených písmen na fasádu počítejte orientačně s desítkami tisíc korun bez DPH.</p>
            <p>Na metru šířky může být jeden velký znak i dvacet samostatných písmen. Každé zvlášť vyrobíme, dokončíme hrany a připravíme uchycení. Proto nám vedle rozměru pošlete i logo.</p>
            <Link href="/reklama/reklamni-cedule" className="arrow-link"><LinkLabel>Porovnat s potiskem jedné desky</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Montáž v Ostravě a po celém kraji</h3>
            <p>Na recepci v Ostravě potřebujeme vědět, kdy se dostaneme za pult. U nápisu nad vjezdem do haly nás zajímá výška a místo pro plošinu. Přidejte prosím i širší fotku okolí.</p>
            <p>Po zaměření oddělíme v nabídce výrobu, případné osvětlení, dopravu a montáž. Z Opavy jezdíme po celém Moravskoslezském kraji.</p>
            <Link href="/reklama-ostrava" className="arrow-link"><LinkLabel>Označení provozoven v Ostravě</LinkLabel></Link>
            <Link href="/moravskoslezsky-kraj" className="arrow-link"><LinkLabel>Montáže v Moravskoslezském kraji</LinkLabel></Link>
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
