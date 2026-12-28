import Link from "next/link";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { SectionHead, WorkCard } from "@/components/Sections";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import hub from "@/components/ServiceHub.module.css";
import { giftInquiryUrl } from "@/lib/gift-order";
import type { GiftDetailPage, LinkItem } from "@/lib/types";
import { GiftBox } from "./GiftBox";
import { GiftPlanner } from "./GiftPlanner";
import s from "./Gift.module.css";

export function GiftDetail({ page, crumbs }: { page: GiftDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: giftInquiryUrl(null) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={<GiftBox media={page.heroMedia} />}>
      <ProductIndex items={[
        { label: "Výběr a rozpočet", href: "#vyber" },
        { label: "Logo na dárku", href: "#vzorky" },
        { label: "Realizace", href: "#realizace" },
        { label: "Cena a dodání", href: "#dodani" },
      ]} />

      <GiftPlanner />

      <section id="vzorky" className={hub.caseStudy} data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid} ${s.samples}`}>
          <h2 className="h2" data-pilot-enter="heading">Má být logo vidět až při naklonění?</h2>
          <PhotoViews name="potisk" legend="Tři možnosti potisku stejného víka" initial="lak"
            views={[
              { id: "lak", label: "Čirý lak", src: "/images/potisk-predmetu-lak.webp", alt: "Na matném modrém víku se v odrazu světla ukážou tři lesklé pruhy" },
              { id: "bila", label: "Krycí bílá", src: "/images/potisk-predmetu-bila.webp", alt: "Tři jasně bílé pruhy na tmavomodrém víku krabičky" },
              { id: "barva", label: "Plná barva", src: "/images/potisk-predmetu-barva.webp", alt: "Stejné pruhy vytištěné v barevném přechodu ze žluté do červené" },
            ]} />
          <div className={hub.caseText}>
            <p data-pilot-enter>Na matném víku můžete logo skoro schovat. Vytiskneme ho čirým lakem. Jakmile klient krabičku vezme do ruky a otočí ji proti oknu, značka se v odrazu objeví.</p>
            <p data-pilot-enter>Na stánku chcete, aby lidé poznali vaši firmu už z uličky. Na tmavý podklad proto použijeme krycí bílou. Pokud má logo zůstat barevné, vytiskneme barvy přes bílou vrstvu.</p>
            <Link href="/technologie/uv-tisk-na-predmety" className="arrow-link" data-pilot-enter><LinkLabel>Jak tiskneme bílou a lak</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section id="realizace" className={hub.caseStudy} data-inquiry-clearance="" data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Na tričku se leskne burger. Na poukazu papír kolem něj.</h2>
          <PhotoViews name="bbq" legend="Dárkový poukaz a tričko pro opavské bistro BBQ ART" initial="sada"
            project={{ label: "BBQ ART · Opava", href: "/realizace/" + page.giftProject }}
            views={[
              { id: "sada", label: "Spolu", src: "/images/realizace-bbqart-sada-optimized.jpg", alt: "Stříbrný dárkový poukaz položený vedle motivu burgeru na tmavém tričku BBQ ART" },
              { id: "poukaz", label: "Poukaz", src: "/images/realizace-bbqart-poukazka-optimized.jpg", alt: "Černé logo a přání dobré chuti na stříbrném papíru poukazu" },
              { id: "tricko", label: "Tričko", src: "/images/realizace-bbqart-textil-optimized.jpg", alt: "Potisk trička obsluhy opavského bistra ze stříbrné fólie" },
            ]} />
          <div className={hub.caseText}>
            <p data-pilot-enter>V opavském bistru BBQ ART vidí hosté stříbrné logo na tričku obsluhy. Když koupí večeři jako dárek, odnesou si stejný burger domů na poukazu.</p>
            <p data-pilot-enter>Na textil jsme znak nažehlili ze stříbrné fólie. U poukazu jsme ho vytiskli černě a kolem nechali prosvítat stříbrný papír.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry=""><InquiryButton {...quote} /></div>
          </div>
        </div>
      </section>

      <section id="do-balicku" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Co ještě přibalit?" circleMotion />
        <div className={`stagger-gallery ${s.work}`}>
          <WorkCard circleMotion href="/realizace/ps-green" eyebrow="PS GREEN · Opava" title="Tričko pro nového kolegu"
            media={{ label: "Oblečení a tiskoviny PS GREEN", src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg",
              variant: "square", alt: "Bílé a zelené tričko s potiskem PS GREEN, vizitky a firemní tiskoviny" }}
            text="Na zelené tričko jsme dali světlý nápis, na bílé tmavý. Když se tým rozroste, stačí doplnit velikosti." />
          <WorkCard circleMotion href="/realizace/reformlab" eyebrow="ReformLab · Brno" title="Poukaz na první lekci"
            media={{ label: "Dárkový poukaz ReformLab", src: "/images/realizace-reformlab-poukazy-optimized.jpg",
              variant: "square", alt: "Přední a zadní strana dárkového poukazu do studia pilates ReformLab" }}
            text="Na poukaz jsme přenesli motiv z výlohy studia. Rub jsme nechali volný pro ruční vyplnění." />
        </div>
      </section>

      <section id="dodani" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Co se vejde do rozpočtu na jeden dárek?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Od vzorku k celé sérii v Opavě</h3>
            <p>Máte 15 000 Kč bez DPH pro 50 lidí? Na každého vychází 300 Kč. Pokud každý dostane vlastní krabičku a kartičku se jménem, musí se do těch 300 Kč vejít i ony.</p>
            <p>Porovnáme s vámi cenu samotného dárku s potiskem a cenu zabalené sady. Před výrobou můžete v Opavě vidět vzorek a vzít si ho do ruky.</p>
            <Link href="/tisk/tiskoviny" className="arrow-link"><LinkLabel>Přidat přání nebo dárkový poukaz</LinkLabel></Link>
            <Link href="/reklama/reklamni-textil" className="arrow-link"><LinkLabel>Vybrat trička pro tým</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Reklamní předměty pro Ostravu a celý kraj</h3>
            <p>Veletrh v Ostravě začíná v pátek, ale stánek stavíte už ve čtvrtek? Do zadání patří čtvrtek. Podle něj ověříme sklad, naplánujeme potisk a domluvíme předání.</p>
            <p>Pro pobočky v Moravskoslezském kraji nám pošlete počty po městech. Dárky rozdělíme, krabice označíme a dopravu započítáme podle počtu adres.</p>
            <Link href="/reklama-ostrava" className="arrow-link"><LinkLabel>Další reklamní výroba pro Ostravu</LinkLabel></Link>
            <Link href="/moravskoslezsky-kraj" className="arrow-link"><LinkLabel>Jak rozdělit zakázku mezi pobočky</LinkLabel></Link>
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
