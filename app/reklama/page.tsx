import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceGuides } from "@/components/ServiceGuides";
import { CircleFaq } from "@/components/CircleFaq";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { PhotoViews } from "@/components/PhotoViews";
import { FinalCta, SectionHead } from "@/components/Sections";
import { ServiceGuide, ServiceOpening } from "@/components/ServiceHub";
import styles from "@/components/ServiceHub.module.css";
import { byMenuOrder } from "@/lib/nav";
import { poptavkaUrl } from "@/lib/poptavka";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL, SITE_URL } from "@/lib/site";
import local from "./reklama.module.css";

const path = "/reklama";
const description = "V Opavě vyrábíme reklamní cedule, světelné nápisy, 3D loga a směrovky. Provozovnu zaměříme a označení namontujeme v Ostravě i po celém Moravskoslezském kraji.";
const inquiry = { label: "Poptat výrobu reklamy", href: poptavkaUrl("reklama") };
const installation = "/images/realizace-ribenhouse-montaz-optimized.jpg";

export const metadata = buildMetadata({
  title: "Reklamní výroba Opava – cedule, světelná reklama a 3D loga | Visibly",
  description, path, image: installation,
});

const services = [
  {
    title: "Reklamní cedule", slug: "reklamni-cedule", label: "Poptat ceduli",
    configurator: { label: "Konfigurátor cedule", href: "/reklama/reklamni-cedule#zadani" },
    text: "Čtou zákazníci název firmy z chodníku, nebo z auta? Podle vzdálenosti navrhneme velikost písma a rozměr cedule.",
    src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
    alt: "Černá firemní cedule s kontrastním nápisem Řezání betonu na šedé stěně",
    more: { label: "Řezání betonu · Opava", href: "/realizace/rezani-betonu" },
  },
  {
    title: "Světelná reklama", slug: "svetelna-reklama", label: "Poptat světelný nápis",
    configurator: { label: "Konfigurátor světelné reklamy", href: "/reklama/svetelna-reklama#ukazka" },
    text: "Máte otevřeno i večer? Podle světla u vchodu doporučíme nasvícenou ceduli, světelný box nebo jednotlivá LED písmena.",
    src: "/images/visibly-service-reklama-optimized.jpg",
    alt: "Bodová světla nad prostorovým nápisem hotelu Andante",
    crop: "translate(-4%, 16%) scale(1.36)",
  },
  {
    title: "3D loga", slug: "3d-loga", label: "Poptat 3D logo",
    configurator: { label: "Konfigurátor 3D loga", href: "/reklama/3d-loga#model" },
    text: "Na hladké stěně vynikne i jemný stín písmen. U dřevěných lamel řešíme také to, jak logo překlene mezery.",
    src: "/images/realizace-andante-kavarna-optimized.jpg",
    alt: "Prostorové logo Andante na stěně ze svislých dřevěných lamel",
    crop: "translate(-16%, 16%) scale(1.34)",
  },
  {
    title: "Venkovní reklama", slug: "venkovni-reklama", label: "Poptat označení",
    configurator: { label: "Konfigurátor venkovní reklamy", href: "/reklama/venkovni-reklama#vyber" },
    text: "Kdo jde podél domu, vidí nápis nad vchodem až na poslední chvíli. Výstrč kolmo k fasádě mu ukáže cestu už z dálky.",
    src: "/images/realizace-andante-hero-optimized.jpg",
    alt: "Svislý výložní banner hotelu Andante na nároží domu",
    more: { label: "Hotel Andante · Praha", href: "/realizace/hotel-andante" },
  },
  {
    title: "Interiérová reklama", slug: "interierova-reklama", label: "Poptat reklamu do interiéru",
    configurator: { label: "Konfigurátor interiérové reklamy", href: "/reklama/interierova-reklama#zadani" },
    text: "Logo na recepci, grafika na stěnu nebo značení prodejny? Pošlete nám fotku prostoru a rozměry plochy. Navrhneme materiál i uchycení.",
    src: "/images/realizace-andante-recepce-optimized.jpg",
    alt: "Bílé logo hotelu Andante na černém recepčním pultu",
  },
  {
    title: "Orientační systémy", slug: "orientacni-systemy", label: "Poptat značení",
    configurator: { label: "Konfigurátor značení", href: "/reklama/orientacni-systemy#zadani" },
    text: "Kde se návštěvníci poprvé zastaví a rozhlédnou? Právě tam patří směrovka. U dveří pak stačí jméno nebo číslo.",
    src: "/images/realizace-ribenhouse-cedulky-optimized.jpg",
    alt: "Stříbrná tabulka se šipkami k apartmánům 102 a 103",
  },
  {
    title: "Reklamní textil", anchor: "potisk", slug: "reklamni-textil", label: "Poptat potisk textilu",
    configurator: { label: "Konfigurátor textilu MALFINI", href: "/reklama/reklamni-textil/katalog-malfini#katalog" },
    text: "Pro opavskou firmu PS GREEN jsme potiskli světlá i tmavá trička. Pro svůj tým nám napište počty podle velikostí a kam chcete umístit logo.",
    src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg", alt: "Zelené a bílé tričko s logem PS GREEN vedle firemních tiskovin",
  },
  {
    title: "Reklamní předměty", slug: "reklamni-predmety", label: "Poptat reklamní předměty",
    configurator: { label: "Konfigurátor předmětů", href: "/reklama/reklamni-predmety#vyber" },
    text: "Podle počtu kusů a rozpočtu vám vybereme firemní dárky. Zajistíme dodání i potisk vaším logem.",
    src: "/images/potisk-predmetu-krabicky.webp", alt: "Dvě dřevěné dárkové krabičky se stejným logem a jmény Eva a Jan",
    more: { label: "Potisk vlastních předmětů", href: "/tisk/potisk-predmetu" },
  },
].map(({ slug, label, ...item }) => ({
  ...item, href: `/reklama/${slug}`, cta: { label, href: poptavkaUrl(slug) },
})).sort(byMenuOrder(path));

const views = [
  { id: "ulice", label: "Z ulice", src: "/images/realizace-ribenhouse-hero-optimized.jpg", alt: "Zelený banner Riben House vyvěšený kolmo k fasádě" },
  { id: "vchod", label: "U vchodu", src: "/images/realizace-ribenhouse-vstup-optimized.jpg", alt: "Řezaná grafika na skle nad dveřmi v kamenném portálu" },
  { id: "hala", label: "V hale", src: "/images/realizace-ribenhouse-3d-logo-optimized.jpg", alt: "Zelená prostorová písmena a kruhový znak Riben House v hale" },
];

const faq = [
  { q: "Kolik stojí označení provozovny?", a: "U cedule rozhoduje hlavně rozměr, materiál a uchycení. U světelného nápisu počítáme také s osvětlením a přívodem elektřiny. Napište, v jaké výšce má nápis být a jestli se dá přijet až k fasádě. Podle toho do nabídky zahrneme i případnou plošinu." },
  { q: "Co mám vyfotit pro první návrh?", a: "Jednou vyfoťte celý vchod z místa, odkud přicházejí zákazníci. Pak zblízka povrch, na který se bude značení montovat. Stačí doplnit jeden známý rozměr, třeba šířku dveří. Odkaz na snímky vložte do poptávky." },
  { q: "Mám jen název firmy. Připravíte mi návrh?", a: "Ano. Napište název, obor a co má kolemjdoucí poznat na první pohled. Navrhneme podobu nápisu a ukážeme vám ho ve fotce provozovny. Před výrobou schválíte vzhled i rozměry." },
  { q: "Co když je fasáda zateplená?", a: "Pokud znáte skladbu fasády a tloušťku izolace, připište je k zadání. Při zaměření prověříme podklad a podle hmotnosti a rozměru označení navrhneme kotvení." },
  { q: "Stihneme montáž před otevřením?", a: "Do poptávky napište datum otevření a kdy se na místo dostaneme. U světelné reklamy domluvíme i přípravu přívodu elektřiny. Termín výroby a montáže potvrdíme v nabídce." },
];

function Installation() {
  return (
    <section className={styles.caseStudy} aria-labelledby="riben">
      <div className={`container ${styles.caseGrid}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading" id="riben">Jak host pozná, že je správně?</h2>
        <PhotoViews name="dum" legend="Cesta do apartmánového domu Riben House v Praze" views={views} initial="ulice"
          project={{ label: "Riben House · Praha", href: "/realizace/ribenhouse" }} />
        <div className={styles.caseText}>
          <p data-pilot-enter>V pražské ulici plné podobných vchodů jsme pro Riben House spojili tři druhy označení.</p>
          <dl>
            <div data-pilot-enter><dt>Z ulice</dt><dd>Banner jsme zavěsili kolmo k fasádě. Host ví, ke kterému vchodu zamířit.</dd></div>
            <div data-pilot-enter><dt>U vchodu</dt><dd>Název jsme nalepili na sklo nad dveřmi. Kamenný portál zůstal bez zásahu.</dd></div>
            <div data-pilot-enter><dt>V hale</dt><dd>Zelená písmena jsme usadili podle vodováhy. Od loga dál vedou hosty směrovky s čísly apartmánů.</dd></div>
          </dl>
          <div className={styles.actions} data-pilot-enter data-inline-inquiry="">
            <Link className="btn btn--solid" href={inquiry.href}>{inquiry.label}</Link>
            <Link className="arrow-link" href="/polepy/polepy-vyloh"><LinkLabel>Polepy skla</LinkLabel></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ReklamaPage() {
  return (
    <CircleMotion className={styles.page}>
      <Breadcrumbs items={[{ label: "Reklama", href: path }]} />
      <ServiceOpening lines={["Reklamní ", "výroba ", "v Opavě."]}
        lead="Navrhneme a vyrobíme cedule, světelné nápisy i 3D loga. Montujeme v Ostravě a po celém Moravskoslezském kraji."
        inquiry={inquiry} scrollLabel="Vybrat službu"
        hint={<a className={local.jump} href="#potisk">Hledáte potisk textilu nebo předmětů? ↓</a>}>
        <Link data-pilot-enter className={`hero__example ${styles.example}`} href="/realizace/ribenhouse">
          <div className={styles.sticker}>
            <Media media={{ label: "Montáž Riben House", variant: "circle", src: installation, alt: "Montér s vodováhou usazuje zelená písmena Riben House" }}
              sizes="(max-width: 720px) 84vw, (max-width: 1440px) 42vw, 600px" priority />
          </div>
          <span className={`arrow-link ${styles.caption}`}><LinkLabel>Montáž 3D loga</LinkLabel></span>
        </Link>
      </ServiceOpening>
      <ServiceGuide title="Co pro vás vyrobíme?" items={services} inquiry={inquiry}
        advice="Nevíte, co se na fasádu hodí? Pošlete nám odkaz na fotku vchodu, přibližnou šířku a adresu. Navrhneme označení a spočítáme cenu včetně montáže."
        secondary={{ label: "Příklad z praxe", href: "/realizace/ribenhouse" }} />
      <Installation />
      <section className={`container ${styles.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kde reklamu namontujeme?" />
        <div className={styles.places}>
          <div data-pilot-enter>
            <h3>Opava a okolí</h3>
            <p>V dílně v Komárovské ulici s vámi vybereme materiál a povrch. Ceduli si můžete vyzvednout, nebo přijedeme zaměřit místo a hotovou ceduli připevníme.</p>
            <a className="arrow-link" href={MAPS_URL} target="_blank" rel="noopener"><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
            <Link className="arrow-link" href="/realizace/rezani-betonu"><LinkLabel>Označení firmy v Opavě</LinkLabel></Link>
            <Link className="arrow-link" href="/reklamni-plochy-opava"><LinkLabel>Pronájem reklamních ploch v Opavě</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Ostrava a další města v kraji</h3>
            <p>Pošlete adresu a fotku místa. Na obhlídce ověříme rozměry, podklad i přístup pro montáž. Návrh můžete schválit online. Reklamu vyrobíme v Opavě a přijedeme ji osadit.</p>
            <Link className="arrow-link" href="/reklama-ostrava"><LinkLabel>Výroba a montáž reklamy pro Ostravu</LinkLabel></Link>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Kam v kraji jezdíme</LinkLabel></Link>
          </div>
        </div>
      </section>
      <section className={`container ${styles.questions}`} data-pilot-sequence="reading">
        <div>
          <SectionHead circleMotion title="Před výrobou a montáží" />
          <ServiceGuides items={[
            { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
            { label: "Z čeho vyrobit ceduli", href: "/pruvodce/jaky-material-na-reklamni-ceduli" },
            { label: "Světelná reklama, nebo cedule?", href: "/pruvodce/svetelna-reklama-nebo-cedule" },
            { label: "V jakém formátu poslat logo", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
            { label: "Jak vybrat potisk firemního textilu", href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu" },
          ]} />
        </div>
        <CircleFaq inSequence name="reklama-otazky" items={faq} />
      </section>
      <FinalCta circleMotion title="Kolik bude stát vaše reklama?"
        text="Napište, co potřebujete, v jakém městě a do kdy. U označení přidejte rozměr a odkaz na fotku místa. U potisku stačí druh a počet kusů." cta={inquiry} />
      <JsonLd data={{
        ...serviceSchema({ name: "Reklamní výroba v Opavě", description, url: `${SITE_URL}${path}` }),
        hasOfferCatalog: {
          "@type": "OfferCatalog", name: "Reklamní výroba",
          itemListElement: services.map(({ title, href }) => ({
            "@type": "Offer", url: `${SITE_URL}${href}`,
            itemOffered: { "@type": "Service", name: title, url: `${SITE_URL}${href}` },
          })),
        },
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }} />
    </CircleMotion>
  );
}
