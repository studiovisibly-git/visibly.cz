import Link from "next/link";
import { CircleMotion } from "@/components/CircleMotion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InquiryButton } from "@/components/FinalCta";
import { Media } from "@/components/Media";
import { LinkLabel } from "@/components/LinkLabel";
import { RegionalQuestions } from "@/components/RegionalPage";
import { ServiceOpening } from "@/components/ServiceHub";
import { FinalCta, SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { regionInquiryUrl } from "@/lib/region-order";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import { VehicleViews } from "../polepy/VehicleViews";
import { WrapChoice } from "./WrapChoice";
import s from "./WindowStudy.module.css";

const path = "/polepy-ostrava";
const description = "Polepy výloh v Ostravě od zaměření po montáž. Porovnejte tři fólie z ulice i zevnitř. Auta a dodávky polepíme v Opavě, logo od 3 000 Kč bez DPH.";
const image = "/images/vylohy-ostrava/montaz.webp";
const inquiry = { label: "Nacenit polep pro Ostravu", href: poptavkaUrl("polepy-ostrava") };
const offers = [
  { label: "Polepy aut", href: "/polepy/polepy-aut#varianty" },
  { label: "Polepy dodávek", href: "/polepy/polepy-dodavek#varianty" },
  { label: "Polepy výloh", href: "/polepy/polepy-vyloh#varianty" },
  { label: "Interiérové polepy", href: "/polepy/interierove-polepy" },
];

export const metadata = buildMetadata({
  title: "Polepy Ostrava – výlohy, auta a dodávky | Visibly",
  description, path, image,
});

const faq = [
  {
    q: "Kolik stojí polep výlohy v Ostravě?",
    a: "U tištěné fólie rozhoduje hlavně plocha. U řezaného nápisu záleží i na tom, kolik drobných písmen musíme připravit a nalepit. K fotce výlohy přidejte rozměry skel a adresu. Do nabídky zahrneme návrh, výrobu, cestu a montáž. Odstranění staré fólie vyčíslíme zvlášť.",
  },
  {
    q: "Můžeme mít během montáže otevřeno?",
    a: "Pokud se zákazníci dostanou dovnitř mimo místo montáže, můžete dál obsluhovat. Menší výlohu obvykle polepíme za několik hodin. Práci na jediných vstupních dveřích můžeme domluvit před otevřením nebo po zavření. V obchodním centru se řídíme časy, které povolí správa budovy.",
  },
  {
    q: "Bude přes mléčnou fólii vidět večer?",
    a: "Matný pás rozostří pohled z obou stran. Když se uvnitř rozsvítí, z ulice můžete rozeznat siluetu člověka těsně u skla. Kde potřebujete úplné soukromí, zvolíme krycí fólii bez průhledných výřezů.",
  },
  {
    q: "Kolik stojí polep auta pro firmu z Ostravy?",
    a: "Logo a kontakt na jeden vůz vyjdou od 3 000 Kč včetně nalepení. Na částečný polep osobního auta počítejte orientačně s 10 000 až 25 000 Kč. Ceny jsou bez DPH. U dodávky cenu ovlivní i délka a výška nákladového prostoru. Pro přesnou nabídku pošlete model a fotky vozu.",
  },
  {
    q: "Musím kvůli návrhu polepu auta přijet do Opavy?",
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
      <Breadcrumbs items={[{ label: "Polepy Ostrava", href: path }]} />
      <ServiceOpening
        lines={["Polepy ", "pro Ostravu"]}
        lead="Výlohu v Ostravě zaměříme i polepíme přímo u vás. Vyzkoušejte si na kavárně, jak ukázat z ulice celý podnik nebo dopřát hostům u okna soukromí."
        inquiry={inquiry} scrollLabel="Vybrat polep"
        hint="Auta a dodávky polepujeme v dílně v Opavě. Do prodejny nebo kanceláře přijedeme za vámi.">
        <a className={`hero__example ${hub.example}`} href="#vylohy">
          <div className={hub.sticker}>
            <Media media={{ label: "Polep výlohy", variant: "circle", src: image,
              alt: "Přes přenosovou fólii přitlačujeme bílé logo kavárny na sklo výlohy" }}
              sizes="(max-width: 720px) 84vw, (max-width: 1440px) 42vw, 600px" priority />
          </div>
          <span className={`arrow-link ${hub.caption}`}><LinkLabel arrow="↓">Porovnat tři fólie</LinkLabel></span>
        </a>
      </ServiceOpening>

      <div id="sluzby">
        <section className={`container ${hub.guide}`} id="rozcestnik" data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Co chcete polepit?</h2>
          <WrapChoice />
          <nav className={hub.shortcuts} aria-label="Podrobně o jednotlivých polepech" data-pilot-enter>
            {offers.map(({ label, href }) => <Link key={href} href={href} className="arrow-link"><LinkLabel>{label}</LinkLabel></Link>)}
          </nav>
        </section>
      </div>

      <section className={`container ${hub.handover}`} id="montaz" data-pilot-sequence="reading">
        <SectionHead circleMotion title="Polepy výloh v Ostravě" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Co uvidí lidé naproti?</h3>
            <p>Vyfoťte výlohu i z protějšího chodníku. Poznáme, jestli název podniku nepřetne rám nebo ho cestou od zastávky nezakryje sloup. Zblízka pak vyfoťte vchod a jednotlivá skla.</p>
            <Link className="arrow-link" href="/pruvodce/co-dat-na-vylohu-provozovny"><LinkLabel>Co dát na výlohu a co na dveře</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Kdy můžeme ke dveřím?</h3>
            <p>U kavárny s jediným vchodem domluvíme polep dveří třeba před první ranní kávou. Vedlejší tabule pak můžeme dokončit za provozu, když hostům zůstane volná cesta dovnitř.</p>
            <Link className="arrow-link" href="/reklama-ostrava"><LinkLabel>Označení nad vstupem v Ostravě</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={hub.caseStudy} id="vyloha-reformlab">
        <div className={`container ${hub.caseGrid} ${s.project}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Výloha tady. Vchod z druhé strany.</h2>
          <Link className={hub.gallery} href="/realizace/reformlab" data-pilot-enter data-pilot-mask="">
            <Media media={{ variant: "square", label: "ReformLab", src: "/images/realizace-reformlab-polep-optimized.jpg",
              alt: "Na výloze v brněnské pasáži ukazuje trojice šipek směr ke vstupu do studia ReformLab" }} />
            <span className="arrow-link"><LinkLabel>ReformLab · Brno</LinkLabel></span>
          </Link>
          <div className={hub.caseText}>
            <p data-pilot-enter>V brněnské pasáži byste před touhle výlohou hledali kliku marně. Do studia pilates se vchází z druhé strany. Na sklo jsme proto vedle velké fotky přidali tři šipky.</p>
            <p data-pilot-enter>Kdo si chce rovnou zamluvit lekci, načte telefonem QR kód. Písmo a jemné linky na dveřích jsme vyřezali z fólie.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry="">
              <InquiryButton label="Nacenit polep výlohy" href={regionInquiryUrl("polepy-ostrava", "vyloha")} />
              <Link className="arrow-link" href="/polepy/polepy-vyloh"><LinkLabel>Další možnosti polepu skla</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={hub.caseStudy} id="realizace" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Poznáte stejnou dodávku?</h2>
          <VehicleViews />
          <div className={hub.caseText}>
            <p data-pilot-enter>Pražská prádelna WIT WIT nám do Opavy přivezla modrou dodávku s výstražnými pruhy. Odjela v matné černé.</p>
            <p data-pilot-enter>Všimněte si hran dveří. Aby při pohledu z boku nevykoukla modrá, přetáhli jsme fólii i přes prahy a sloupky. Bílé logo na skle jsme vyřízli zvlášť.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry="">
              <Link className="btn btn--solid" href={regionInquiryUrl("polepy-ostrava", "dodavka", "celopolep")}>Nacenit celopolep dodávky</Link>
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
            <h3>U vás v Moravskoslezském kraji</h3>
            <p>Máte jednu pobočku v Porubě a druhou v Havířově? Pošlete adresy a fotku každého vstupu. Na místě ověříme rozměry. Návrh ukážeme na vašich fotkách a termín montáže domluvíme pro každou pobočku zvlášť.</p>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Výjezdy po Moravskoslezském kraji</LinkLabel></Link>
          </div>
        </div>
      </section>
      <RegionalQuestions {...{ path, description, offers, faq }}
        guides={[
          { label: "Jak dlouho vydrží polep auta", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
          { label: "Kdy polep chránit laminací", href: "/pruvodce/matna-nebo-leskla-laminace" },
          { label: "Jak připravit logo pro polep", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
        ]} name="Polepy aut, dodávek, výloh a interiérů pro Ostravu" title="Na co se ptáte před polepem" />
      <FinalCta circleMotion title="Ukážete nám plochu?"
        text="U auta pošlete model a fotky obou boků i zádi. U výlohy přidejte k fotce rozměry skel a adresu v Ostravě. Odkaz na snímky vložíte přímo do poptávky."
        cta={inquiry} secondary={{ label: "Tiskárna pro Ostravu", href: "/tiskarna-ostrava" }} />
    </CircleMotion>
  );
}
