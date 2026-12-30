import Link from "next/link";
import { CircleMotion } from "@/components/CircleMotion";
import { LinkLabel } from "@/components/LinkLabel";
import { OstravaFacade } from "@/components/OstravaFacade";
import { PhotoViews } from "@/components/PhotoViews";
import { LocalOpening, RegionalQuestions } from "@/components/RegionalPage";
import { FinalCta, SectionHead } from "@/components/Sections";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { ostravaServices } from "@/lib/regional-services";
import { buildMetadata } from "@/lib/seo";

const path = "/reklama-ostrava";
const description = "Reklama pro Ostravu od návrhu loga a webu po tisk, polepy a světelné nápisy. Vyrábíme v Opavě. Výlohu i fasádu zaměříme a reklamu namontujeme u vás.";
const inquiry = { label: "Poptat reklamu pro Ostravu", href: poptavkaUrl("reklama-ostrava") };
const image = "/images/realizace-rezani-betonu-brand-optimized.jpg";
const offers = ostravaServices.flatMap(group => group.items);

export const metadata = buildMetadata({
  title: "Reklama Ostrava – výroba reklamy, polepy a tisk | Visibly",
  description, path, image,
});

const views = [
  { id: "ulice", label: "Z ulice", src: "/images/realizace-andante-hero-optimized.jpg", alt: "Jedenáctimetrový svislý nápis Hotel Andante vyložený nad chodník v Praze" },
  { id: "drzak", label: "Kotvení", src: "/images/realizace-andante-drzak-optimized.jpg", alt: "Ocelový držák pro banner ukotvený nad vchodem" },
  { id: "montaz", label: "Montáž", src: "/images/realizace-andante-montaz-optimized.jpg", alt: "Lešení u vstupu do hotelu při montáži na fasádu" },
];

const faq = [
  {
    q: "Můžu poptat logo, web i reklamu na provozovnu společně?",
    a: "Ano. V poptávce zvolte „Více služeb najednou“ a napište nám, kdy otevíráte. Grafické studio připraví logo, barvy a písmo pro web i tisk. Zatímco budeme chystat web, můžeme už v Ostravě zaměřit výlohu a místo pro nápis.",
  },
  {
    q: "Kolik stojí výroba a montáž reklamy v Ostravě?",
    a: "Menší cedule s tiskem vychází na několik tisíc korun. U světelného boxu začíná výroba ve vyšších jednotkách tisíc, u prosvětlených 3D písmen v desítkách tisíc korun. Dopravu a montáž spočítáme podle adresy, výšky a přístupu k fasádě.",
  },
  {
    q: "Vyplatí se světelná reklama, když zavíráme v pět?",
    a: "Podívejte se v zimě na vchod hodinu před zavřením. Pokud se tmavý nápis ztrácí, můžeme porovnat nasvícení vaší cedule se světelným boxem. Pošlete nám fotku ze stejného místa za světla i za tmy.",
  },
  {
    q: "Co když u nápisu není elektřina?",
    a: "Na fotce označte nejbližší místo, kde víte o přívodu. Při zaměření prověříme možnou trasu kabelu a přístup ke zdroji pro servis. Elektroinstalaci řešíme s kvalifikovaným elektrikářem a její rozsah dohodneme před výrobou.",
  },
  {
    q: "Lze využít držák po předchozím nájemci?",
    a: "Pošlete detail uchycení a rozměry starého označení. Na místě zkontrolujeme stav držáku a porovnáme ho s velikostí a hmotností nové reklamy. Potom řekneme, jestli stačí vyměnit samotný nápis.",
  },
  {
    q: "Zvládnete zároveň polep výlohy a značení uvnitř?",
    a: "Ano. Při jedné návštěvě můžeme zaměřit fasádu, skla i stěnu za recepcí. Do návrhu zakreslíme také otevírací dobu a směrovky, aby člověk po příchodu věděl, kterými dveřmi pokračovat.",
  },
];

export default function ReklamaOstrava() {
  return (
    <CircleMotion className={hub.page}>
      <LocalOpening path={path} crumb="Reklama Ostrava" project="rezani-betonu" image={image}
        alt="Vizuální identita firmy Řezání betonu na tiskovinách, ceduli a firemní dodávce"
        lines={["Reklama ", "pro Ostravu"]}
        lead="Otevíráte v Ostravě? Navrhneme logo i web, vytiskneme plakáty a polepíme výlohu. Světelný nápis vyrobíme v naší dílně v Opavě a přijedeme ho namontovat."
        inquiry={inquiry} scrollLabel="Vybrat službu" scrollHref="#nabidka"
        hint="Do jedné poptávky můžete spojit víc služeb." />

      <div id="sluzby" className="container">
        <ServiceDirectory title="Tisk, polepy, reklama i grafika pro Ostravu" groups={ostravaServices} />
      </div>

      <section className={`container ${hub.guide} ${hub.handover}`} id="rozcestnik" data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading">Tři nápisy na stejné fasádě</h2>
        <OstravaFacade />
      </section>

      <section className={hub.caseStudy} id="realizace" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Když lidé přicházejí z boku</h2>
          <PhotoViews name="andante" legend="Montáž označení hotelu Andante v Praze" views={views} initial="ulice"
            project={{ label: "Andante · Praha", href: "/realizace/hotel-andante" }} />
          <div className={hub.caseText}>
            <p data-pilot-enter>Host s kufrem jde podél domů. Nápisu naplocho nad dveřmi by si všiml až u vchodu. Pro pražský hotel Andante jsme proto navrhli držák, který otočil jedenáctimetrový banner kolmo do ulice.</p>
            <p data-pilot-enter>V galerii si prohlédněte kotvení i lešení. Po celou dobu montáže zůstal hotel v provozu.</p>
            <div className={hub.actions} data-pilot-enter data-inline-inquiry="">
              <Link className="btn btn--solid" href={inquiry.href}>{inquiry.label}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Co zjistíme při zaměření v Ostravě?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Odkud je vstup vidět</h3>
            <p>U obchodu v Porubě může nápis zakrýt řada zaparkovaných aut. V areálu ve Vítkovicích se zase řidič musí rozhodnout už u brány. Na místě vybereme výšku písmen a ověříme, kde pomůže směrovka.</p>
            <Link href="/pruvodce/jak-oznacit-provozovnu" className="arrow-link"><LinkLabel>Jak označit provozovnu</LinkLabel></Link>
            <Link href="/navrh-loga-a-vizualni-identity" className="arrow-link"><LinkLabel>Tvorba loga pro firmy z Ostravy</LinkLabel></Link>
            <Link href="/polepy-ostrava" className="arrow-link"><LinkLabel>Polepy výloh v Ostravě</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Jak nápis upevníme</h3>
            <p>Změříme místo, zjistíme skladbu stěny a ověříme přístup pro montážní plošinu. U světelné reklamy vyřešíme i vedení kabelu. V nabídce uvidíte zvlášť výrobu, dopravu a montáž včetně potřebné techniky.</p>
            <Link href="/realizace/ribenhouse" className="arrow-link"><LinkLabel>Montáž 3D loga · Riben House, Praha</LinkLabel></Link>
            <Link href="/pruvodce/svetelna-reklama-nebo-cedule" className="arrow-link"><LinkLabel>Světelná reklama, nebo cedule?</LinkLabel></Link>
          </div>
        </div>
      </section>

      <RegionalQuestions {...{ path, description, offers, faq }}
        guides={[
          { label: "Jaký materiál na reklamní ceduli", href: "/pruvodce/jaky-material-na-reklamni-ceduli" },
          { label: "Přímý tisk na desku, nebo polep?", href: "/pruvodce/uv-tisk-na-desku-nebo-polep" },
          { label: "Vyzkoušet čitelnost nápisu z dálky", href: "/pruvodce/velikost-pisma-na-banner" },
        ]} name="Reklamní služby pro Ostravu" title="Návrh, cena a montáž" />
      <FinalCta circleMotion title="Co chystáte v Ostravě?"
        text="Napište, co potřebujete a na kdy. Máte už logo nebo fotku provozovny? Přidejte odkaz. Navrhneme postup a každou část zakázky naceníme zvlášť."
        cta={inquiry} secondary={{ label: "Prohlédnout realizace", href: "/realizace" }} />
    </CircleMotion>
  );
}
