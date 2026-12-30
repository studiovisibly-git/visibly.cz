import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChapterFilm } from "@/components/ChapterFilm";
import { CircleMotion } from "@/components/CircleMotion";
import { KrajDelivery } from "@/components/KrajDelivery";
import { LinkLabel } from "@/components/LinkLabel";
import { MapLink } from "@/components/RegionalLink";
import { RegionalQuestions } from "@/components/RegionalPage";
import { FinalCta, SectionHead, WorkCard } from "@/components/Sections";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import { ServiceOpening } from "@/components/ServiceHub";
import hub from "@/components/ServiceHub.module.css";
import { regionalServices } from "@/lib/regional-services";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, INQUIRY_URL, MAPS_URL } from "@/lib/site";
import { Campaign } from "./Campaign";
import s from "./kraj.module.css";

const path = "/moravskoslezsky-kraj";
const description = "Velkoplošný tisk v Opavě s rozvozem a montáží po Moravskoslezském kraji. Vyberte město a zadejte plachty, fólie nebo cedule pro jednu i více poboček.";
const inquiry = { label: "Poptat zakázku", href: INQUIRY_URL };
const image = "/images/kraj/rozvoz.webp";

export const metadata = buildMetadata({
  title: "Velkoplošný tisk pro Moravskoslezský kraj | Visibly Opava",
  description, path, image,
});

const offers = [
  { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
  { label: "Bannery a reklamní plachty", href: "/tisk/bannery-a-plachty" },
  { label: "Tisk na samolepicí fólie", href: "/technologie/solventni-tisk" },
  { label: "UV tisk na desky", href: "/technologie/uv-tisk-na-desky" },
  ...regionalServices,
];

const faq = [
  {
    q: "Jak velkou plachtu vytisknete bez spoje?",
    a: "V Opavě tiskneme na role široké až 3,2 m. Například plachtu 6 × 2 m otočíme kratší stranou napříč rolí. Zbude místo na lem a šest metrů odvineme po délce. U většího motivu vám před tiskem ukážeme, kudy povedou spoje.",
  },
  {
    q: "Co potřebujete k nacenění tisku a montáže?",
    a: "Pošlete šířku, výšku, počet kusů, místo a termín. K montáži přidejte fotku celé fasády nebo výlohy, ideálně i s přístupem z ulice. Uvidíme, kam se dostaneme ze země a kde bude potřeba plošina.",
  },
  {
    q: "Může mít každá pobočka jiný rozměr a grafiku?",
    a: "Ano. V rozpisu plachet přidejte pro každou variantu samostatnou položku s názvem pobočky. Stejně pojmenujte tiskové soubory. V jedné nabídce tak můžeme počítat s dopravou na jednu adresu a s montáží na druhé.",
  },
  {
    q: "Kolik stojí doprava po kraji?",
    a: "Záleží na velikosti a hmotnosti balíků i na počtu adres. U montáže započítáme také potřebnou techniku. Cenu dopravy a montáže uvedeme v nabídce zvlášť, abyste ji mohli porovnat s vlastním odběrem.",
  },
  {
    q: "Jezdíte i do obcí, které na mapě nejsou?",
    a: "Ano, po celém Moravskoslezském kraji. Do poptávky napište název obce a PSČ. Máte pobočku mimo kraj? Menší zásilky posíláme po celém Česku, montáž domluvíme podle adresy a rozsahu práce.",
  },
  {
    q: "Kde si můžu tisk vyzvednout osobně?",
    a: `Po domluvě v naší opavské dílně na adrese ${ADDRESS_FULL}. U velké cedule vám před cestou řekneme rozměry zabalené desky, ať víte, jestli se vejde do auta.`,
  },
];

export default function MoravskoslezskyKraj() {
  return (
    <CircleMotion className={`${hub.page} ${s.region}`}>
      <Breadcrumbs items={[{ label: "Moravskoslezský kraj", href: path }]} />
      <ServiceOpening
        eyebrow="Moravskoslezský kraj"
        lines={["Velkoplošný tisk ", "pro celý kraj"]}
        lead={<>Plachty, fólie i cedule vytiskneme v Opavě. Do Ostravy i dalších měst a obcí je dovezeme a na místě namontujeme.</>}
        inquiry={inquiry} scrollLabel="Vybrat město" scrollHref="#regiony"
        hint={<span className={s.shortcuts}>
          <MapLink href="/tisk/velkoformatovy-tisk#rozmer" className="arrow-link"><LinkLabel>Spočítat plochu</LinkLabel></MapLink>
          <a href="#pobocky" className="arrow-link"><LinkLabel>Více poboček</LinkLabel></a>
        </span>}>
        <ChapterFilm id="film-kraje" title="Cesta plachty z Opavy" subject="ukázku výroby a rozvozu"
          description="Modelová animace tisku plachty, lisování kovového oka a jízdy dodávky krajinou"
          poster={image} initialChapter={2} source="/video/kraj/cesta" chapters={[
            { start: 0, label: "Tisk", description: "Plachta na rolové UV tiskárně" },
            { start: 4, label: "Oka", description: "Lisování oka do zpevněného lemu" },
            { start: 6.6, label: "Rozvoz", description: "Dodávka na cestě z Opavy" },
          ]} />
      </ServiceOpening>

      <section id="regiony" className={`container ${s.map}`} data-pilot-sequence="reading">
        <SectionHead title="Kam tisk povezeme?" indent={1} />
        <KrajDelivery />
      </section>

      <Campaign />

      <section id="rozcestnik" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Co připravit pro každé místo?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Na plot nebo na lešení</h3>
            <p>Vyfoťte úchyty a změřte vzdálenost mezi nimi. Na plný plot se hodí hladká bannerovina. Na větrném lešení navrhneme prodyšnou síťovinu a s vámi ověříme způsob kotvení.</p>
            <MapLink href="/technologie/rolovy-uv-tisk" className="arrow-link"><LinkLabel>Rolový UV tisk do 3,2 m</LinkLabel></MapLink>
            <MapLink href="/tisk/bannery-a-plachty#cena" className="arrow-link"><LinkLabel>Vybrat materiál a uchycení</LinkLabel></MapLink>
          </div>
          <div data-pilot-enter>
            <h3>Do výlohy nebo nad vchod</h3>
            <p>U výlohy změřte každé sklo zvlášť. Motiv rozdělíme tak, aby rám neprocházel písmeny. U cedule nad vchodem nám pomůže detail zdi a výška, ve které má viset.</p>
            <MapLink href="/polepy/polepy-vyloh" className="arrow-link"><LinkLabel>Porovnat fólie na sklo</LinkLabel></MapLink>
            <MapLink href="/reklama/reklamni-cedule" className="arrow-link"><LinkLabel>Cedule včetně montáže</LinkLabel></MapLink>
          </div>
        </div>
        <ServiceDirectory title="Další služby pro celý kraj" items={regionalServices} region />
      </section>

      <section className={`container ${hub.handover}`} id="realizace" data-inquiry-clearance="">
        <SectionHead title="Dvě značky z Opavy" />
        <div className="stagger-gallery">
          <WorkCard href="/realizace/ps-green" eyebrow="PS GREEN · Opava" title="Od pick-upu po vizitku"
            text="Na dveřích auta musí být značka čitelná z ulice, na vizitce se vejde do dlaně. Pro PS GREEN jsme ji přenesli i na pracovní oblečení."
            media={{ label: "PS GREEN", src: "/images/realizace-ps-green-optimized.jpg", variant: "square",
              alt: "Polepený pick-up, vizitky a firemní oblečení opavské firmy PS GREEN" }} />
          <WorkCard href="/realizace/bbq-art" eyebrow="BBQ ART · Opava" title="Bistro na kolech"
            text="V plechu přívěsu se na každé zastávce zrcadlí jiná ulice. Černý znak jsme obtáhli bílou linkou, aby nezmizel v tmavém odrazu."
            media={{ label: "BBQ ART", src: "/images/realizace-bbqart-hero-optimized.jpg", variant: "square",
              alt: "Černé logo opavského bistra BBQ ART na zrcadlovém přívěsu" }} />
        </div>
      </section>

      <section className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="V dílně i u vás" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Výroba v Opavě</h3>
            <p>Plachty, plakáty i tiskoviny pro jednu prodejnu zabalíme k sobě. Na každý balík napíšeme název pobočky, takže zásilky při převzetí snadno rozdělíte.</p>
            <a href={MAPS_URL} data-contact-action="maps" className="arrow-link"><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
            <MapLink href="/tisk/plakaty#formaty" className="arrow-link"><LinkLabel>Plakáty v několika formátech</LinkLabel></MapLink>
            <MapLink href="/tisk/pos-materialy#sada" className="arrow-link"><LinkLabel>Sady do prodejen</LinkLabel></MapLink>
          </div>
          <div data-pilot-enter>
            <h3>Doprava a montáž v Ostravě</h3>
            <p>Otevíráte prodejnu v Ostravě? Domluvíme s vámi čas předání tiskovin i přístup k výloze. Když je potřeba pracovat před otevřením, uveďte to už v poptávce.</p>
            <Link href="/tiskarna-ostrava" className="arrow-link"><LinkLabel>Tiskárna pro Ostravu</LinkLabel></Link>
            <Link href="/polepy-ostrava" className="arrow-link"><LinkLabel>Polepy v Ostravě</LinkLabel></Link>
            <Link href="/reklama-ostrava" className="arrow-link"><LinkLabel>Reklama v Ostravě</LinkLabel></Link>
          </div>
        </div>
      </section>

      <RegionalQuestions {...{ path, description, offers, faq }}
        guides={[
          { label: "Rozpis tisku a zásilek pro víc poboček", href: "/pruvodce/partnersky-tisk-pro-agentury" },
          { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
          { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
        ]} name="Velkoplošný tisk a reklama pro Moravskoslezský kraj" title="Na co se ptáte před tiskem" />
      <FinalCta circleMotion title="Kam a do kdy?"
        text="Napište, co potřebujete vytisknout a kdy to má být na místě. Pro více poboček stačí připojit odkaz na seznam adres s počty kusů."
        cta={inquiry} secondary={{ label: "Prohlédnout realizace", href: "/realizace" }} />
    </CircleMotion>
  );
}
