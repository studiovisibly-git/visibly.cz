import Link from "next/link";
import { CircleMotion } from "@/components/CircleMotion";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { LocalOpening, RegionalQuestions } from "@/components/RegionalPage";
import { FinalCta, SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import { VehicleViews } from "../polepy/VehicleViews";
import { WrapChoice } from "./WrapChoice";

const path = "/polepy-ostrava";
const description = "Polepy aut pro Ostravu od 3 000 Kč bez DPH za logo a kontakt. Porovnejte cenu a čas v dílně u auta i dodávky. Výlohy a interiéry polepíme přímo v Ostravě.";
const image = "/images/realizace-bbqart-polep-optimized.jpg";
const inquiry = { label: "Nacenit polep pro Ostravu", href: poptavkaUrl("polepy-ostrava") };
const offers = [
  { label: "Polepy aut", href: "/polepy/polepy-aut#varianty" },
  { label: "Polepy dodávek", href: "/polepy/polepy-dodavek#varianty" },
  { label: "Polepy výloh", href: "/polepy/polepy-vyloh#varianty" },
  { label: "Interiérové polepy", href: "/polepy/interierove-polepy" },
];

export const metadata = buildMetadata({
  title: "Polepy Ostrava – auta, dodávky a výlohy | Visibly",
  description, path, image,
});

const faq = [
  {
    q: "Kolik stojí polep auta pro firmu z Ostravy?",
    a: "Logo a kontakt na jeden vůz vyjdou od 3 000 Kč včetně nalepení. Na částečný polep osobního auta počítejte orientačně s 10 000 až 25 000 Kč. Ceny jsou bez DPH. U dodávky cenu ovlivní i délka a výška nákladového prostoru. Pro přesnou nabídku pošlete model a fotky vozu.",
  },
  {
    q: "Musím kvůli návrhu přijet do Opavy?",
    a: "Návrh uvidíte přímo na fotkách svého auta. Zkontrolujete třeba, jestli do telefonu nezasahuje klika a zda je adresa webu čitelná i zezadu. Do dílny přijedete až na domluvenou aplikaci.",
  },
  {
    q: "Máme šest dodávek. Musíme je přistavit najednou?",
    a: "Vozy můžete předávat postupně. Napište, které modely máte a kolik aut může současně chybět na trase. Podle toho s vámi sestavíme pořadí a termíny. U každého modelu upravíme grafiku podle oken, lišt a posuvných dveří.",
  },
  {
    q: "Jak změřit výlohu pro první nabídku?",
    a: "Změřte viditelnou šířku a výšku skla mezi rámy. Každou tabuli a dveře uveďte zvlášť. Na fotce si je klidně očíslujte zleva doprava. Přesné rozměry pro výrobu můžeme ověřit při zaměření v Ostravě.",
  },
  {
    q: "Co se starou fólií na skle nebo na autě?",
    a: "Přidejte detail okraje fólie a napište, jak dlouho na ploše drží. Sundání starého polepu a očištění podkladu zahrneme do nabídky zvlášť, ať víte, kolik času i peněz si na výměnu nechat.",
  },
];

export default function PolepyOstrava() {
  return (
    <CircleMotion className={hub.page}>
      <LocalOpening path={path} crumb="Polepy Ostrava" project="bbq-art" image={image}
        alt="Černé logo opavského bistra BBQ ART s bílou linkou na zrcadlovém přívěsu"
        lines={["Polepy ", "pro Ostravu"]}
        lead="Na boku dodávky ukážeme, co děláte. Telefon dáme na záď, ať si ho lidé na červené stihnou přečíst. Auta polepíme v dílně v Opavě, k výloze nebo do kanceláře přijedeme za vámi do Ostravy."
        inquiry={inquiry} scrollLabel="Porovnat polepy"
        hint="Pro první cenu stačí fotka a model vozu nebo rozměry skel." />

      <div id="sluzby">
        <section className={`container ${hub.guide}`} id="rozcestnik" data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Co chcete polepit?</h2>
          <WrapChoice />
          <nav className={hub.shortcuts} aria-label="Podrobně o jednotlivých polepech" data-pilot-enter>
            {offers.map(({ label, href }) => <Link key={href} href={href} className="arrow-link"><LinkLabel>{label}</LinkLabel></Link>)}
          </nav>
        </section>
      </div>

      <section className={hub.caseStudy} id="realizace" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Poznáte stejnou dodávku?</h2>
          <VehicleViews />
          <div className={hub.caseText}>
            <p data-pilot-enter>Pražská prádelna WIT WIT nám do Opavy přivezla modrou dodávku s výstražnými pruhy. Odjela v matné černé.</p>
            <p data-pilot-enter>Všimněte si hran dveří. Aby při pohledu z boku nevykoukla modrá, přetáhli jsme fólii i přes prahy a sloupky. Bílé logo na skle jsme vyřízli zvlášť.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry="">
              <InquiryButton {...inquiry} />
              <Link className="arrow-link" href="/pruvodce/kolik-stoji-polep-auta"><LinkLabel>Kalkulačka ceny polepu</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kde se potkáme?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>S autem v Opavě</h3>
            <p>Než vyjedete z Ostravy, budete znát čas předání i vyzvednutí. V kryté dílně máme po celou dobu lepení pod kontrolou teplotu i čistotu podkladu.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
            <Link className="arrow-link" href="/pruvodce/jak-pripravit-auto-pred-polepem"><LinkLabel>Jak připravit auto</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>U výlohy v Ostravě</h3>
            <p>Nejdřív projdeme cestu od chodníku ke vchodu. Podle ní rozdělíme grafiku mezi skla. V brněnském ReformLabu tak z dálky uvidíte motiv pilates a u dveří si přečtete jemné nápisy.</p>
            <Link className="arrow-link" href="/realizace/reformlab"><LinkLabel>Výloha ReformLab · Brno</LinkLabel></Link>
            <Link className="arrow-link" href="/reklama-ostrava"><LinkLabel>Označení nad vstupem v Ostravě</LinkLabel></Link>
          </div>
        </div>
      </section>
      <RegionalQuestions {...{ path, description, offers, faq }} name="Polepy aut, dodávek, výloh a interiérů pro Ostravu" title="Na co se ptáte před polepem" />
      <FinalCta circleMotion title="Ukážete nám plochu?"
        text="U auta pošlete model a fotky obou boků i zádi. U výlohy přidejte k fotce rozměry skel a adresu v Ostravě. Odkaz na snímky vložíte přímo do poptávky."
        cta={inquiry} secondary={{ label: "Tiskárna pro Ostravu", href: "/tiskarna-ostrava" }} />
    </CircleMotion>
  );
}
