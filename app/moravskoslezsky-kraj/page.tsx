import Link from "next/link";
import { MapLink } from "@/components/RegionalLink";
import { CircleMotion } from "@/components/CircleMotion";
import { KrajDelivery } from "@/components/KrajDelivery";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { LocalOpening, RegionalQuestions } from "@/components/RegionalPage";
import { FinalCta, SectionHead } from "@/components/Sections";
import { ServicePreviewList } from "@/components/ServicePreviewList";
import hub from "@/components/ServiceHub.module.css";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, INQUIRY_URL, MAPS_URL } from "@/lib/site";

const path = "/moravskoslezsky-kraj";
const description = "Tisk, polepy a reklamní výroba pro celý Moravskoslezský kraj. Osobní odběr v Opavě, rozvoz tiskovin na pobočky, polepy výloh a montáž cedulí u vás.";
const inquiry = { label: "Poptat zakázku v kraji", href: INQUIRY_URL };
const image = "/images/realizace-ps-green-optimized.jpg";

export const metadata = buildMetadata({
  title: "Tisk, polepy a reklama pro Moravskoslezský kraj | Visibly",
  description, path, image,
});

const ostrava = [
  {
    title: "Tiskárna pro Ostravu",
    text: "Plakáty na akci, letáky do schránek i banner na plot. Rozdělíme náklad podle adres a na každý balík napíšeme, komu patří.",
    href: "/tiskarna-ostrava",
    detailLabel: "Domluvit tisk pro Ostravu",
    src: "/images/realizace-witwit-letaky-optimized.jpg",
    alt: "Tištěné letáky pro pražskou prádelnu WIT WIT",
  },
  {
    title: "Polepy aut a výloh",
    text: "K výloze přijedeme s fólií nařezanou podle jednotlivých skel. U firemních aut si porovnejte, jak dlouho bude každé z nich v opavské dílně.",
    href: "/polepy-ostrava",
    detailLabel: "Domluvit polep v Ostravě",
    src: "/images/realizace-reformlab-polep-optimized.jpg",
    alt: "Polep proskleného vstupu do studia ReformLab v Brně",
  },
  {
    title: "Reklamní výroba",
    text: "Ukažte nám, odkud k vám lidé přicházejí. Porovnejte ceduli, světelný box a 3D písmena na stejné fasádě za světla i po setmění.",
    href: "/reklama-ostrava",
    detailLabel: "Řešit označení provozovny v Ostravě",
    src: "/images/realizace-ribenhouse-montaz-optimized.jpg",
    alt: "Montáž prostorových písmen v pražském Riben House",
  },
];

const offers = [
  { label: "Tisk", href: "/tisk" },
  { label: "Polepy", href: "/polepy" },
  { label: "Reklamní výroba", href: "/reklama" },
  { label: "Potisk textilu", href: "/reklama/reklamni-textil" },
];

const views = [
  { id: "vuz", label: "Přívěs", src: "/images/realizace-bbqart-hero-optimized.jpg", alt: "Zrcadlový přívěs BBQ ART s černým logem mezi stromy v Opavě" },
  { id: "folie", label: "Detail fólie", src: "/images/realizace-bbqart-polep-optimized.jpg", alt: "Bílá linka kolem burgeru na stříbrné fólii" },
  { id: "sada", label: "Pro obsluhu", src: "/images/realizace-bbqart-sada-optimized.jpg", alt: "Tmavé tričko s metalickým potiskem a stříbrný dárkový poukaz bistra BBQ ART" },
];

const faq = [
  {
    q: "Jezdíte i do menších obcí?",
    a: "Ano, po celém Moravskoslezském kraji. Když svou obec v seznamu nenajdete, napište ji do zadání spolu s PSČ. U montáže přidejte fotku místa a kontakt na člověka, který nám otevře.",
  },
  {
    q: "Kolik zaplatím za dopravu nebo výjezd?",
    a: "U zásilky záleží na rozměru balíku, hmotnosti a počtu adres. U montáže počítáme i s velikostí dílů a potřebnou technikou. Cenu dostanete předem v nabídce. Pro srovnání můžeme uvést i variantu s vyzvednutím v Opavě.",
  },
  {
    q: "Stačí pro několik poboček jedna objednávka?",
    a: "Stačí. Pošlete seznam adres a ke každé množství, jméno pro předání a termín. Pokud se na plakátech mění třeba telefon nebo otevírací doba, připravíme ke kontrole náhled pro každou pobočku.",
  },
  {
    q: "Kdy si můžu zakázku vyzvednout v Opavě?",
    a: `Jakmile domluvíme výrobu, potvrdíme vám i čas předání. Vyzvednutí je přímo ve studiu na adrese ${ADDRESS_FULL}. U velké cedule vám před cestou řekneme rozměry zabaleného výrobku, ať víte, zda se vejde do auta.`,
  },
  {
    q: "Mám jednu pobočku mimo kraj. Dostanete tisk i tam?",
    a: "Tiskoviny a menší zakázky posíláme přepravcem po celé republice. Montáž mimo kraj domluvíme podle konkrétní adresy a rozsahu práce.",
  },
];

export default function MoravskoslezskyKraj() {
  return (
    <CircleMotion className={hub.page}>
      <LocalOpening path={path} crumb="Moravskoslezský kraj" project="ps-green" image={image}
        alt="Polepený pick-up, vizitky a firemní oblečení opavské firmy PS GREEN"
        eyebrow="Moravskoslezský kraj" lines={["Tisk a reklama ", "pro celý kraj"]}
        lead="Jedna akce, tři pobočky. Do Krnova pošleme plakáty, v Ostravě polepíme výlohu a ve Frýdku-Místku namontujeme ceduli. Vše vyrobíme u nás v Opavě."
        inquiry={inquiry} scrollLabel="Vybrat službu"
        hint={<>Osobní odběr po domluvě · <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a></>} />

      <section id="rozcestnik" data-inquiry-clearance="" className={`container ${hub.guide}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading">Co chystáte v Ostravě a okolí?</h2>
        <ServicePreviewList items={ostrava} />
        <nav className={hub.shortcuts} aria-label="Všechny obory" data-pilot-enter>
          {offers.map(({ label, href }) => <Link key={href} href={href} className="arrow-link"><LinkLabel>{label}</LinkLabel></Link>)}
        </nav>
      </section>

      <section className={`container ${hub.handover}`} id="regiony" data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kam máme přijet?" />
        <KrajDelivery />
      </section>

      <section className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Co pošleme a co namontujeme?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Každé pobočce vlastní sadu</h3>
            <p>Máte 2 000 letáků pro tři prodejny? Zabalíme třeba 1 000 kusů pro Ostravu, 600 pro Opavu a 400 pro Havířov. Do každé sady přidáme plakát do výlohy, stojánek na pult i vizitky místního týmu.</p>
            <MapLink href="/tisk/letaky" className="arrow-link"><LinkLabel>Tisk a skládání letáků</LinkLabel></MapLink>
            <MapLink href="/tisk/plakaty" className="arrow-link"><LinkLabel>Formáty a papíry na plakáty</LinkLabel></MapLink>
            <MapLink href="/tisk/pos-materialy" className="arrow-link"><LinkLabel>Počet stojánků pro pobočky</LinkLabel></MapLink>
            <MapLink href="/tisk/roll-upy" className="arrow-link"><LinkLabel>Roll-upy ke vchodu</LinkLabel></MapLink>
            <MapLink href="/tisk/tiskoviny" className="arrow-link"><LinkLabel>Vizitky pro více jmen</LinkLabel></MapLink>
          </div>
          <div data-pilot-enter>
            <h3>Od plachty po montáž</h3>
            <p>Plachtu na plot v Krnově a na fasádu v Havířově můžeme vytisknout se stejnou grafikou. Pro každé místo nám pošlete rozměr a fotku. Navrhneme materiál i uchycení.</p>
            <MapLink href="/tisk/velkoformatovy-tisk#rozmer" className="arrow-link"><LinkLabel>Velkoplošný tisk a dělení na díly</LinkLabel></MapLink>
            <MapLink href="/tisk/bannery-a-plachty#cena" className="arrow-link"><LinkLabel>Plachty včetně uchycení</LinkLabel></MapLink>
            <MapLink href="/polepy/polepy-vyloh" className="arrow-link"><LinkLabel>Polepy výloh na místě</LinkLabel></MapLink>
            <MapLink href="/reklama/reklamni-cedule" className="arrow-link"><LinkLabel>Cedule včetně montáže</LinkLabel></MapLink>
            <MapLink href="/polepy/polepy-aut" className="arrow-link"><LinkLabel>Polepy osobních aut</LinkLabel></MapLink>
            <MapLink href="/polepy/polepy-dodavek" className="arrow-link"><LinkLabel>Polepy dodávek</LinkLabel></MapLink>
          </div>
        </div>
      </section>

      <section className={hub.caseStudy} id="realizace" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Bistro, které poznáte i na cestách</h2>
          <PhotoViews name="bistro" legend="Zakázka pro BBQ ART v Opavě" views={views} initial="vuz"
            project={{ label: "BBQ ART · Opava", href: "/realizace/bbq-art" }} />
          <div className={hub.caseText}>
            <p data-pilot-enter>V plechu opavského bistra BBQ ART se na každé zastávce zrcadlí jiná ulice. Černý znak jsme na stříbrné fólii obtáhli bílou linkou, aby nezmizel v tmavém odrazu.</p>
            <p data-pilot-enter>Stejný burger pak hosté potkají na tričku obsluhy a odnesou si ho domů na stříbrném dárkovém poukazu.</p>
            <div className={hub.actions} data-pilot-enter>
              <Link className="arrow-link" href="/reklama/reklamni-textil"><LinkLabel>Potisk firemního oblečení</LinkLabel></Link>
              <Link className="arrow-link" href="/reklama/reklamni-predmety"><LinkLabel>Firemní dárky s logem</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <RegionalQuestions {...{ path, description, offers, faq }}
        guides={[
          { label: "Rozpis tisku a zásilek pro víc poboček", href: "/pruvodce/partnersky-tisk-pro-agentury" },
          { label: "Spočítat cenu polepu auta", href: "/pruvodce/kolik-stoji-polep-auta" },
          { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
        ]} name="Tisk, polepy a reklama pro Moravskoslezský kraj" title="Předání a doprava po kraji" />
      <FinalCta circleMotion title="Jedna adresa, nebo dvacet?"
        text="Napište nám, co potřebujete vyrobit, kam to má dorazit a do kdy. U více poboček stačí připojit odkaz na seznam adres s počty kusů."
        cta={inquiry} secondary={{ label: "Prohlédnout realizace", href: "/realizace" }} />
    </CircleMotion>
  );
}
