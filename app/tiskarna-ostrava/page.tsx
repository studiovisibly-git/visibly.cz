import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PrintPair } from "@/components/ServiceDetail";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import { ServiceGuides } from "@/components/ServiceGuides";
import { CircleFaq } from "@/components/CircleFaq";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LazyVideo } from "@/components/LazyVideo";
import { LinkLabel } from "@/components/LinkLabel";
import { FinalCta, SectionHead, WorkStrip } from "@/components/Sections";
import { ServiceGuide, ServiceOpening } from "@/components/ServiceHub";
import styles from "@/components/ServiceHub.module.css";
import { PrintExamples } from "./PrintExamples";
import local from "./PrintExamples.module.css";
import { portfolioShots } from "@/lib/portfolio";
import { poptavkaUrl } from "@/lib/poptavka";
import { withRegion } from "@/lib/region-order";
import { ostravaPrint } from "@/lib/regional-services";
import { ostravaAreaServed, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, SITE_URL } from "@/lib/site";
import { getWork } from "@/lib/works";
import print from "../tisk/tisk-overview.module.css";

const path = "/tiskarna-ostrava";
const description =
  "Velkoformátový tisk pro Ostravu. V Opavě tiskneme bannery, fólie do výloh i série plakátů. Zakázku rozdělíme po pobočkách a domluvíme dopravu i montáž.";
const inquiry = { label: "Poptat tisk", href: poptavkaUrl("tiskarna-ostrava") };
const press = "/images/technologie/prehled-stroj.webp";
const largeFormat = withRegion("/tisk/velkoformatovy-tisk", "Ostrava");

export const metadata = buildMetadata({
  title: "Tiskárna pro Ostravu – velkoplošný tisk a bannery | Visibly",
  description,
  path,
  image: press,
});

const products = [
  {
    title: "Bannery a plachty",
    text: "Na stroji Agfa tiskneme z role až do šířky 3,2 m. Na plot připravíme plachtu s kovovými oky, na tyč ji zakončíme tunelem.",
    href: "/tisk/bannery-a-plachty",
    cta: { label: "Nacenit banner", href: withRegion(poptavkaUrl("bannery-a-plachty"), "Ostrava") },
    more: { label: "Jak vybrat uchycení", href: withRegion("/tisk/bannery-a-plachty#uchyceni", "Ostrava") },
    src: "/images/realizace-ribenhouse-hero-optimized.jpg",
    alt: "Svislý zelený banner Riben House na držáku nad pražskou ulicí",
  },
  {
    title: "Samolepky a fólie",
    text: "Na dveře vyřízneme logo podle obrysu. U polepu celé výlohy rozvrhneme grafiku podle rozměrů skel, aby rámy nepřekrývaly písmo.",
    href: "/tisk/samolepky-a-folie",
    cta: { label: "Nacenit fólii", href: withRegion(poptavkaUrl("samolepky-a-folie"), "Ostrava") },
    more: { label: "Kdy tisknout a kdy řezat", href: withRegion("/tisk/samolepky-a-folie#varianty", "Ostrava") },
    src: "/images/technologie/polep-na-stribrne-folii.webp",
    alt: "Černé logo opavského bistra BBQ ART s bílým obrysem na stříbrné fólii",
  },
  {
    title: "Velké plakáty",
    text: "Pět plakátů B1 do výloh a dvě stě A2 na výlep? Zadejte oba formáty do jedné poptávky. Papír vybereme podle toho, kde budou plakáty viset.",
    href: "/tisk/plakaty",
    cta: { label: "Nacenit plakáty", href: withRegion(poptavkaUrl("plakaty"), "Ostrava") },
    more: { label: "Vybrat papír na plakáty", href: withRegion("/tisk/plakaty#papir", "Ostrava") },
    src: "/images/plakaty/serie.webp",
    alt: "Dvě série koncertních plakátů v oranžové a modré barvě",
  },
];

const references = [
  { slug: "hotel-andante", service: "bannery-a-plachty" },
  { slug: "rezani-betonu", service: "reklamni-cedule" },
  { slug: "reformlab", service: "polepy-vyloh" },
  { slug: "bbq-art", service: "polepy-aut" },
].map(({ slug, service }) => {
  const work = getWork(slug);
  const shots = portfolioShots(work);
  const shot = shots.find(item => item.tags.includes(service)) ?? shots[0];
  return {
    href: `/realizace/${slug}`,
    eyebrow: `${work.client} · ${work.location}`,
    title: shot.title,
    media: { ...work.hero, src: shot.src, alt: shot.alt },
  };
});

const faq = [
  {
    q: "Máte v Ostravě výdejní místo?",
    a: `V Ostravě vám tisk doručíme na domluvenou adresu. Osobní odběr je po domluvě v naší dílně v Opavě na adrese ${ADDRESS_FULL}. Data i schválení náhledu zvládneme online.`,
  },
  {
    q: "Půjde vytisknout plachta 5 × 3 m bez spoje?",
    a: "Na dostatečně široké roli ano. Tři metry půjdou napříč rolí a pět metrů odvineme po délce. U vybraného materiálu ověříme, jestli zbývá rezerva na dokončení okrajů.",
  },
  {
    q: "Co když má každá prodejna jinak velkou výlohu?",
    a: "Ke každé pobočce připište šířku a výšku jednotlivých skel. Pomůže fotka zepředu s očíslenými tabulemi. Motiv přizpůsobíme každému sklu a stejnými čísly označíme i hotové díly.",
  },
  {
    q: "Kdy bude tisk v Ostravě?",
    a: "Napište nám, kdy potřebujete mít zakázku na místě. Pokud chystáte otevření prodejny, přidejte i čas, kdy se dostaneme k výloze. Po kontrole dat vám potvrdíme termín výroby i předání.",
  },
  {
    q: "Stačí pro návrh logo a fotka místa?",
    a: "Ano. Přidejte text, přibližné rozměry a odkaz na soubory. Fotku z telefonu můžete také přiložit k odpovědi na potvrzovací e-mail. Před tiskem vám pošleme návrh ke schválení.",
  },
  {
    q: "Můžete dodat tisk přímo klientovi naší agentury?",
    a: "Ano. Zakázku můžeme zabalit do neutrálního obalu a přiložit váš dodací list. Pošlete nám adresu, kontakt pro předání a pokyny k balení.",
  },
];

export default function TiskarnaOstravaPage() {
  return (
    <CircleMotion className={styles.page}>
      <Breadcrumbs items={[{ label: "Tiskárna pro Ostravu", href: path }]} />
      <ServiceOpening
        eyebrow="Velkoformátový tisk"
        lines={["Tiskárna ", "pro Ostravu"]}
        lead="Jednu plachtu na plot i celou kampaň pro síť prodejen vytiskneme v Opavě. Do Ostravy tisk přivezeme, po domluvě zavěsíme bannery nebo polepíme výlohy."
        inquiry={inquiry}
        scrollLabel="Nabídka tisku"
        scrollHref="#nabidka"
        hint="Pro nacenění stačí rozměr, počet kusů a místo dodání."
      >
        <div data-pilot-enter className={`hero__example ${styles.example}`}>
          <div className={styles.sticker}>
            <div className="media media--circle">
              <LazyVideo
                src="/video/epson-tisk-mini.mp4"
                webm="/video/technologie/prehled-stroj.webm"
                poster={press}
                label="Pohled do tiskárny Epson při tisku na roli v opavské dílně"
                toggle
              />
            </div>
          </div>
          <Link className={`arrow-link ${styles.caption} ${local.dimension}`} href={`${largeFormat}#rozmer`}><LinkLabel>Ověřit rozměr pro Ostravu</LinkLabel></Link>
        </div>
      </ServiceOpening>

      <PrintExamples />

      <div id="sluzby">
        <ServiceGuide
          title="Velkoplošný tisk pro Ostravu"
          items={products.map(item => ({ ...item, href: withRegion(item.href, "Ostrava") }))}
          directory={<ServiceDirectory title="Co pro vás vytiskneme?" groups={ostravaPrint} />}
          advice={<>Měníte akci každý měsíc?<br /><span className={print.sample}>Pošlete nám rozpis první série a termíny dalších výměn. Napište, které rozměry zůstávají stejné a kde se mění i počet kusů.</span></>}
          inquiry={inquiry}
          secondary={{ label: "Ověřit rozměr", href: `${largeFormat}#rozmer` }}
        />
      </div>

      <PrintPair id="dalsi-sluzby" title="Potřebujete víc než tisk?"
        intro="Od návrhu loga přes polep firemních aut až po světelný nápis nad provozovnou. Všechno vyřešíte s jedním týmem."
        items={[
          {
            title: "Polepy pro Ostravu",
            href: "/polepy-ostrava",
            text: "Výlohu zaměříme a polepíme přímo u vás. O auto nebo dodávku se postaráme v naší dílně v Opavě.",
            src: "/images/realizace-ps-green-polep-optimized.jpg",
            alt: "Polep pick-upu PS GREEN s motivem stromů přes zadní blatník",
          },
          {
            title: "Reklama pro Ostravu",
            href: "/reklama-ostrava",
            text: "Navrhneme logo i web a stejný styl přeneseme do výlohy, na fasádu i na stěnu za recepcí.",
            src: "/images/realizace-ribenhouse-montaz-optimized.jpg",
            alt: "Montáž plastických písmen na stěnu v pražském Riben House",
          },
        ]} />

      <WorkStrip items={references} />

      <section id="jak-to-funguje" className={`container ${styles.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Doprava a montáž v Ostravě" />
        <div className={styles.places}>
          <div data-pilot-enter>
            <h3>Doručení na adresu</h3>
            <p>Pošlete nám adresu a termín předání. Pokud tisk míří do obchodního centra, přidejte vjezd pro zásobování a čas příjmu zboží. Doručení domluvíme po celém Moravskoslezském kraji.</p>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Dodání po kraji</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Montáž u vás</h3>
            <p>Vyfoťte celou fasádu i prostor před ní. Podle snímku posoudíme přístup k místu montáže a domluvíme se, jestli bude potřeba přijet do Ostravy na zaměření.</p>
            <Link className="arrow-link" href={withRegion("/polepy/polepy-vyloh", "Ostrava")}><LinkLabel>Polep výlohy na místě</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`container ${styles.questions}`} data-pilot-sequence="reading">
        <div className={print.files}>
          <SectionHead circleMotion title="Jak naceníme velkoformátový tisk?" />
          <p data-pilot-enter>U plachty počítáme potištěnou plochu, délku lemu a počet ok. U fólie záleží i na tom, jestli ji řežeme na obdélníky, nebo po obrysu loga. Dopravu a montáž v nabídce vyčíslíme zvlášť.</p>
          <Link className="arrow-link" data-pilot-enter href={`${largeFormat}#rozmer`}><LinkLabel>Spočítat plochu a počet dílů</LinkLabel></Link>
          <ServiceGuides items={[
            { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
            { label: "Jak vybrat reklamní banner", href: "/pruvodce/jak-vybrat-reklamni-banner" },
            { label: "Jak velké písmo dát na plachtu", href: "/pruvodce/velikost-pisma-na-banner" },
            { label: "Co si ověřit u tiskárny", href: "/pruvodce/jak-poznat-dobrou-tiskarnu-reklamni-vyrobu" },
          ]} />
        </div>
        <CircleFaq items={faq} name="tiskarna-ostrava" inSequence />
      </section>

      <FinalCta
        circleMotion
        title="Kam v Ostravě tisk dodáme?"
        text="Napište nám výrobek, rozměr, počet kusů, adresu a termín. Pokud chcete i montáž, přidejte odkaz na fotku místa."
        cta={inquiry}
        secondary={{ label: "Tisk pro agentury", href: "/pro-agentury" }}
      />

      <JsonLd data={{
        ...serviceSchema({
          name: "Velkoplošný tisk pro Ostravu",
          description,
          url: `${SITE_URL}${path}`,
          area: ostravaAreaServed,
        }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tiskové služby pro Ostravu",
          itemListElement: ostravaPrint.flatMap(group => group.items).map(item => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item.label, url: `${SITE_URL}${item.href}` },
          })),
        },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
    </CircleMotion>
  );
}
