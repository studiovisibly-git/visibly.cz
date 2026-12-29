import { withRegion } from "@/lib/region-order";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceGuides } from "@/components/ServiceGuides";
import { CircleFaq } from "@/components/CircleFaq";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LazyVideo } from "@/components/LazyVideo";
import { LinkLabel } from "@/components/LinkLabel";
import { FinalCta, SectionHead, WorkStrip } from "@/components/Sections";
import { ServiceGuide, ServiceOpening } from "@/components/ServiceHub";
import styles from "@/components/ServiceHub.module.css";
import { ostravaBannerHref } from "@/lib/banner-order";
import { portfolioShots } from "@/lib/portfolio";
import { poptavkaUrl } from "@/lib/poptavka";
import { ostravaAreaServed, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, SITE_URL } from "@/lib/site";
import { getWork } from "@/lib/works";
import print from "../tisk/tisk-overview.module.css";

const path = "/tiskarna-ostrava";
const description =
  "Velkoformátový tisk s dodáním do Ostravy. Bannery, fólie, plakáty a cedule vyrábíme v Opavě. Pošlete rozměr a místo dodání. Naceníme i montáž.";
const inquiry = { label: "Poptat tisk", href: poptavkaUrl("tiskarna-ostrava") };
const press = "/images/technologie/prehled-stroj.webp";
const largeFormat = "/tisk/velkoformatovy-tisk";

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
    more: { label: "Jak vybrat uchycení", href: "/tisk/bannery-a-plachty#uchyceni" },
    src: "/images/realizace-ribenhouse-hero-optimized.jpg",
    alt: "Svislý zelený banner Riben House na držáku nad pražskou ulicí",
  },
  {
    title: "Samolepky a fólie",
    text: "Na dveře vyřízneme logo podle obrysu. U polepu celé výlohy rozvrhneme grafiku podle rozměrů skel, aby rámy nepřekrývaly písmo.",
    href: "/tisk/samolepky-a-folie",
    cta: { label: "Nacenit fólii", href: withRegion(poptavkaUrl("samolepky-a-folie"), "Ostrava") },
    more: { label: "Polepy v Ostravě", href: "/polepy-ostrava" },
    src: "/images/technologie/polep-na-stribrne-folii.webp",
    alt: "Černé logo opavského bistra BBQ ART s bílým obrysem na stříbrné fólii",
  },
  {
    title: "Reklamní cedule",
    text: "Čísla na dveře i ceduli nad vchod vytiskneme přímo na desku. Pro nacenění montáže nám napište, z čeho je zeď a jak vysoko má cedule viset.",
    href: "/reklama/reklamni-cedule",
    cta: { label: "Nacenit ceduli", href: withRegion(poptavkaUrl("reklamni-cedule"), "Ostrava") },
    more: { label: "Výroba reklamy pro Ostravu", href: "/reklama-ostrava" },
    src: "/images/realizace-ribenhouse-cedulky-optimized.jpg",
    alt: "Směrová cedule s čísly apartmánů v pražském Riben House",
  },
];

const otherProducts = [
  { label: "Tisk plakátů", href: "/tisk/plakaty" },
  { label: "Tisk letáků", href: "/tisk/letaky" },
  { label: "Roll-upy", href: "/tisk/roll-upy" },
  { label: "Billboardy a citylighty", href: "/tisk/billboardy-a-citylighty" },
  { label: "Vizitky a firemní tiskoviny", href: "/tisk/tiskoviny" },
  { label: "POS materiály do prodejen", href: "/tisk/pos-materialy" },
  { label: "Potisk textilu", href: "/reklama/reklamni-textil" },
  { label: "Reklamní předměty s logem", href: "/reklama/reklamni-predmety" },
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
    q: "Musím kvůli tisku jezdit do Opavy?",
    a: `Nemusíte. Podklady pošlete online a náhled schválíte e-mailem. Pro osobní odběr si s námi domluvte čas ve studiu na adrese ${ADDRESS_FULL}.`,
  },
  {
    q: "Půjde vytisknout plachta 5 × 3 m bez spoje?",
    a: "Na dostatečně široké roli ano. Tři metry půjdou napříč rolí a pět metrů odvineme po délce. U vybraného materiálu ověříme, jestli zbývá rezerva na dokončení okrajů.",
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
        lead="Bannery, fólie, plakáty i firemní tiskoviny vyrábíme v Opavě. Do Ostravy vám je přivezeme. Po domluvě zavěsíme plachtu nebo polepíme výlohu."
        inquiry={inquiry}
        scrollLabel="Vybrat výrobek"
        hint="Pro odhad ceny stačí rozměr, počet kusů a místo dodání."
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
          <Link className={`arrow-link ${styles.caption}`} href={`${largeFormat}#rozmer`}><LinkLabel>Ověřit rozměr</LinkLabel></Link>
        </div>
      </ServiceOpening>

      <div id="sluzby">
        <ServiceGuide
          title="Velkoplošný tisk pro Ostravu"
          items={products}
          shortcuts={otherProducts}
          advice={<>Příklad poptávky<br /><span className={print.sample}>„Na plot v Ostravě-Porubě potřebujeme do pátku dvě plachty 3 × 1 m. Máme logo a fotku plotu. Kolik zaplatíme i s dopravou a zavěšením?“</span></>}
          inquiry={inquiry}
          secondary={{ label: "Velkoformátový tisk", href: largeFormat }}
        />
      </div>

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
            <Link className="arrow-link" href="/polepy/polepy-vyloh"><LinkLabel>Polep výlohy na místě</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`container ${styles.questions}`} data-pilot-sequence="reading">
        <div className={print.files}>
          <SectionHead circleMotion title="Jak naceníme velkoformátový tisk?" />
          <p data-pilot-enter>U dvou plachet 3 × 1 m na plot počítáme 6 m² tisku a 16 metrů lemu po obvodu. Počet ok závisí na způsobu zavěšení. Dopravu a montáž v nabídce vyčíslíme zvlášť.</p>
          <Link className="arrow-link" data-pilot-enter href={ostravaBannerHref}><LinkLabel>Spočítat plochu a lem</LinkLabel></Link>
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
          name: "Tisk s dodáním do Ostravy",
          itemListElement: [...products, ...otherProducts].map(item => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "title" in item ? item.title : item.label, url: `${SITE_URL}${item.href}` },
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
