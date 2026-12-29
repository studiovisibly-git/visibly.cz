import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { ServiceGuides } from "@/components/ServiceGuides";
import { CircleFaq } from "@/components/CircleFaq";
import { JsonLd } from "@/components/JsonLd";
import { LazyVideo } from "@/components/LazyVideo";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { FinalCta, SectionHead } from "@/components/Sections";
import { ServiceGuide, ServiceOpening } from "@/components/ServiceHub";
import styles from "@/components/ServiceHub.module.css";
import { byMenuOrder } from "@/lib/nav";
import { poptavkaUrl } from "@/lib/poptavka";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL, SITE_URL } from "@/lib/site";
import print from "./tisk-overview.module.css";

const path = "/tisk";
const description =
  "V Opavě tiskneme bannery, samolepky, plakáty i firemní tiskoviny. Potiskneme také vaše předměty od jednoho kusu. Vyberte si výrobek a požádejte o cenu.";
const press = "/images/technologie/solvent-pohled-ze-stroje.webp";
const inquiry = { label: "Nacenit tisk", href: poptavkaUrl("tisk") };

export const metadata = buildMetadata({
  title: "Tisk v Opavě – velkoformát, bannery a tiskoviny | Visibly",
  description,
  path,
  image: press,
});

const products = [
  {
    title: "Velkoformátový tisk",
    slug: "velkoformatovy-tisk",
    text: "Fólii přes celou výlohu tiskneme z role, ceduli přímo na desku. Podle rozměrů a fotky místa vám doporučíme materiál.",
    label: "Nacenit velkoformát",
    src: "/images/realizace-reformlab-polep-optimized.jpg",
    alt: "Velkoformátová fotografie přes výlohu studia ReformLab",
    more: { label: "Výloha ReformLab", href: "/realizace/reformlab" },
  },
  {
    title: "Bannery a plachty",
    slug: "bannery-a-plachty",
    text: "Na plot se hodí plachta s kovovými oky, na tyč plachta s tunelem. Kde hodně fouká, doporučíme prodyšnou síťovinu.",
    label: "Nacenit banner",
    src: "/images/realizace-andante-hero-optimized.jpg",
    alt: "Jedenáctimetrový svislý banner hotelu Andante na nároží domu",
    more: { label: "11 m pro hotel Andante", href: "/realizace/hotel-andante" },
  },
  {
    title: "Samolepky a fólie",
    slug: "samolepky-a-folie",
    text: "Etikety na sklenice i loga na sklo vyřízneme podle obrysu. Stačí vám pár kusů? Tiskneme už od jednoho archu.",
    label: "Nacenit samolepky",
    src: "/images/technologie/polep-na-stribrne-folii.webp",
    alt: "Černé logo BBQ ART na stříbrné fólii",
    more: { label: "Polepy s montáží", href: "/polepy" },
  },
  {
    title: "Potisk předmětů",
    slug: "potisk-predmetu",
    text: "Logo na propisky a svinovací metry, čísla na cedulky nebo lesklý vzor na matné víko. Tiskneme přímo na předmět, včetně bílé barvy a čirého laku.",
    label: "Nacenit potisk předmětů",
    src: "/images/potisk-predmetu-metry.webp",
    alt: "Stejné logo na modrém krytu svinovacího metru a na boku bílého skládacího metru",
  },
  {
    title: "Plakáty",
    slug: "plakaty",
    text: "Jeden plakát na fotopapíře nebo tisíc na výlep? Porovnejte si velikosti od A4 po B0 nebo zadejte vlastní rozměr.",
    label: "Nacenit plakáty",
    src: "/images/plakaty/serie.webp",
    alt: "Dvě série jazzových plakátů pro Opavu a Ostravu",
    more: { label: "Porovnat formáty plakátů", href: "/tisk/plakaty#formaty" },
  },
  {
    title: "Letáky",
    slug: "letaky",
    text: "Malá pozvánka do ruky nebo celý program do kapsy? Vyberte si papír a vyzkoušejte, jak se leták složí.",
    label: "Nacenit letáky",
    src: "/images/letaky/serie.webp",
    alt: "Dvě série letáků na trhy v Ostravě a Opavě",
    more: { label: "Vyzkoušet skládání", href: "/tisk/letaky#skladani" },
  },
  {
    title: "Tiskoviny",
    slug: "tiskoviny",
    text: "Vizitky pro celý tým, brožury i dárkové poukazy. Podívejte se, jak na stejném návrhu vypadá běžný tisk, laminace a parciální lak.",
    label: "Nacenit tiskoviny",
    src: "/images/tiskoviny/vizitky.webp",
    alt: "Tmavě zelené vizitky s lesklým detailem",
    more: { label: "Porovnat povrchy vizitek", href: "/tisk/tiskoviny#vizitky" },
  },
  {
    title: "Tisk tapet",
    slug: "tapety",
    text: "Fototapetu vytiskneme na přesný rozměr stěny. Pošlete nám její šířku, výšku a fotku, na které uvidíme i okna a dveře.",
    label: "Nacenit tapetu",
    src: "/images/tapety/detail.webp",
    alt: "Návrh květinové tapety na dvou rozvinutých pruzích",
    more: { label: "Vyzkoušet motiv tapety", href: "/tisk/tapety#navrh" },
  },
  {
    title: "Roll-upy",
    slug: "roll-upy",
    text: "Na veletrh vám připravíme roll-up i s konstrukcí a přepravní taškou. Máte už vlastní stojan? Vyměníme v něm jen banner.",
    label: "Nacenit roll-up",
    src: "/images/visibly-service-tisk-optimized.jpg",
    alt: "Velkoformátová tiskárna Epson při tisku loga na roli",
  },
  {
    title: "Billboardy a citylighty",
    slug: "billboardy-a-citylighty",
    text: "Pošlete nám rozměry od provozovatele plochy. Na billboard vytiskneme plakát na výlep, do citylightu zvolíme materiál pro prosvětlení.",
    label: "Nacenit tisk",
    src: "/images/billboardy/detail.webp",
    alt: "Detail barevného peří na plakátu s modrou rubovou stranou",
    more: { label: "Vyzkoušet čitelnost", href: "/tisk/billboardy-a-citylighty#citelnost" },
  },
  {
    title: "POS materiály",
    slug: "pos-materialy",
    text: "Pultový displej na zboží, wobbler k cenovce nebo stojka ke vchodu. Sestavte si sadu a spočítejte náklad pro všechny prodejny.",
    label: "Nacenit POS materiály",
    src: "/images/pos/regal.webp",
    alt: "Kulatý žlutý wobbler na hraně regálu s limonádami",
    more: { label: "Sestavit sadu pro pobočky", href: "/tisk/pos-materialy#sada" },
  },
  {
    title: "Tisk fotoobrazů",
    slug: "tisk-fotoobrazu",
    text: "Plátno na rámu, nebo fotka do rámu? Porovnejte obě provedení na stěně a zkontrolujte výřez i rozlišení vlastní fotky.",
    label: "Nacenit fotoobraz",
    more: { label: "Vyzkoušet vlastní fotku", href: "/tisk/tisk-fotoobrazu#zadani" },
    src: "/images/realizace-andante-fotoobrazy-optimized.jpg",
    alt: "Dva fotoobrazy nad postelí v pokoji hotelu Andante",
  },
].map(({ slug, label, ...product }) => ({
  ...product,
  href: `/tisk/${slug}`,
  cta: { label, href: poptavkaUrl(slug) },
})).sort(byMenuOrder(path));

const views = [
  { id: "arch", label: "Arch", src: "/images/realizace-bbqart-samolepky-optimized.jpg", alt: "Kulaté věrnostní body BBQ ART ve dvou barvách na společném archu" },
  { id: "karta", label: "Kartička", src: "/images/realizace-bbqart-vernostni-optimized.jpg", alt: "Obě strany věrnostní kartičky s pěti místy pro samolepky" },
  { id: "bistro", label: "Food truck", src: "/images/realizace-bbqart-hero-optimized.jpg", alt: "Zrcadlový food truck opavského bistra BBQ ART" },
];

const faq = [
  {
    q: "Co ovlivňuje cenu tisku?",
    a: "U plachty počítáme plochu a způsob zavěšení. U vizitek záleží na papíru, počtu kusů i na tom, jestli tiskneme na jednu stranu, nebo na obě. Pokud zvažujete dvě množství, napište nám obě. Ceny porovnáte ještě před objednávkou.",
  },
  {
    q: "Jak široký plakát vytisknete v jednom kuse?",
    a: "Na tiskárně Epson používáme role široké až 1 626 mm. Část šířky zabírají okraje. Pošlete nám oba rozměry plakátu a ověříme, jestli ho na vybraný papír vytiskneme v jednom kuse.",
  },
  {
    q: "Jak poznám, že je PDF připravené k tisku?",
    a: "Zkontrolujte rozměr stránky a vložená písma. Pokud má barva nebo fotografie sahat až k okraji, musí přesahovat i za čáru řezu. Tomuto přesahu se říká spadávka. Její velikost domluvíme podle výrobku.",
  },
  {
    q: "Jak vám pošlu logo nebo fotku z telefonu?",
    a: "Do poptávky vložte odkaz na soubory, případně je pošlete v odpovědi na potvrzovací e-mail. U loga se nejlépe pracuje s vektory, třeba v PDF nebo SVG. Fotku pošlete v původní velikosti.",
  },
  {
    q: "Kdy má smysl laminace?",
    a: "Na často mytých dveřích chrání průhledná fólie potisk před oděrem. U plakátu za sklem ji obvykle můžete vynechat.",
  },
  {
    q: "Kdy bude zakázka hotová?",
    a: "Napište, kdy potřebujete mít tisk v ruce. Započítáme i čas na řezání, skládání nebo vázání a na cestu k vám. Termín potvrdíme po kontrole podkladů a domluvě o předání.",
  },
];

function PrintExample() {
  return (
    <section className={styles.caseStudy} id="bbq-art" aria-labelledby="vyroba">
      <div className={`container ${styles.caseGrid}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading" id="vyroba">Od archu k hotové samolepce</h2>
        <PhotoViews
          name="bbq"
          legend="Věrnostní kartičky pro opavské bistro BBQ ART"
          views={views}
          initial="arch"
          project={{ label: "Projekt BBQ ART", href: "/realizace/bbq-art" }}
        />
        <div className={styles.caseText}>
          <p data-pilot-enter>Pro opavský food truck BBQ ART jsme vytiskli věrnostní kartičky a samolepky. Hosté sbírají body na burger zdarma. Obsluha potřebuje každý bod rychle sloupnout a nalepit.</p>
          <dl>
            <div data-pilot-enter>
              <dt>Pět míst na kartičce</dt>
              <dd>Průměr samolepky jsme přizpůsobili políčku. Host na první pohled vidí, kolik bodů mu ještě chybí.</dd>
            </div>
            <div data-pilot-enter>
              <dt>Řez po obvodu</dt>
              <dd>Kolečka jsme vyřízli tak, aby podklad zůstal vcelku. U výdejního okénka tak obsluze stačí jeden arch na všechny body.</dd>
            </div>
          </dl>
          <div className={styles.actions} data-inline-inquiry="" data-pilot-enter>
            <Link className="btn btn--solid" href={poptavkaUrl("samolepky-a-folie")}>Nacenit samolepky</Link>
            <Link className="arrow-link" href="/technologie/rezaci-ploter"><LinkLabel>Jak řežeme podle tvaru</LinkLabel></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function TiskPage() {
  return (
    <CircleMotion className={styles.page}>
      <Breadcrumbs items={[{ label: "Tisk", href: path }]} />
      <ServiceOpening
        eyebrow="Tiskárna v Opavě"
        lines={["Co potřebujete ", "vytisknout?"]}
        lead={<>Od <Link href="/tisk/potisk-predmetu" className={print.objects}>potisku propisek a metrů</Link> po jedenáctimetrový banner. Tisk si vyzvednete v Opavě nebo ho dodáme do Ostravy i dalších měst v kraji.</>}
        inquiry={inquiry}
        scrollLabel="Vybrat výrobek"
        hint="Pro cenu stačí rozměr, počet kusů a město."
      >
        <div data-pilot-enter className={`hero__example ${styles.example}`}>
          <div className={styles.sticker}>
            <div className="media media--circle">
              <LazyVideo
                src="/video/epson-tisk-mini.mp4"
                webm="/video/technologie/solvent-tisk-v-pohybu.webm"
                poster={press}
                label="Pohled do velkoformátové tiskárny během tisku na roli"
                toggle
              />
            </div>
          </div>
          <Link className={`arrow-link ${styles.caption}`} href="/technologie/solventni-tisk"><LinkLabel>Tisk z role</LinkLabel></Link>
        </div>
      </ServiceOpening>

      <ServiceGuide
        title="Tisk podle použití"
        detailLabel="Detail výrobku"
        items={products}
        advice={<>Jak může vypadat poptávka?<br /><span className={print.sample}>„Potřebujeme dvě plachty 3 × 1 m na plot v Ostravě. Máme logo a fotku plotu. Kolik budou stát i s dopravou?“</span></>}
        inquiry={inquiry}
        secondary={{ label: "Tisk pro agentury a grafiky", href: "/pro-agentury" }}
      />
      <PrintExample />

      <section id="podklady" className={`container ${styles.questions}`} data-pilot-sequence="reading">
        <div className={print.files} data-pilot-sequence="reading">
          <SectionHead circleMotion title="Máte hotová data, nebo potřebujete návrh?" />
          <p data-pilot-enter>Hotové PDF před tiskem zkontrolujeme. Máte zatím jen logo? Pošlete ho s textem a rozměry. Připravíme návrh, který si před výrobou prohlédnete.</p>
          <ServiceGuides items={[
            { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
            { label: "Jak stáhnout tiskové PDF z Canvy", href: "/pruvodce/jak-pripravit-pdf-pro-tisk-z-canvy" },
            { label: "Který soubor s logem poslat", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
            { label: "Jak poznat dobrou tiskárnu", href: "/pruvodce/jak-poznat-dobrou-tiskarnu-reklamni-vyrobu" },
          ]} />
        </div>
        <CircleFaq inSequence name="tisk-otazky" items={faq} />
      </section>

      <section id="predani" className={`container ${styles.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kde chcete tisk převzít?" />
        <div className={styles.places}>
          <div data-pilot-enter>
            <h3>Osobně v Opavě</h3>
            <p>Tiskneme v Komárovské ulici. Jakmile bude zakázka připravená, domluvíme se na vyzvednutí. U velkých desek vám předem řekneme rozměry, ať víte, jestli se vejdou do auta.</p>
            <a className="arrow-link" href={MAPS_URL} target="_blank" rel="noopener"><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>V Ostravě a okolí</h3>
            <p>Podklady pošlete online a náhled schválíte na dálku. Do poptávky přidejte místo a datum předání. Dodání domluvíme po celém Moravskoslezském kraji.</p>
            <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Jak dodáváme tisk do Ostravy</LinkLabel></Link>
          </div>
        </div>
      </section>

      <FinalCta
        circleMotion
        title="Kolik bude stát váš tisk?"
        text="Napište, co chcete vytisknout, v jaké velikosti, kolik kusů a kam je dodat. Materiál doporučíme podle toho, kde tisk použijete."
        cta={inquiry}
      />

      <JsonLd data={{
        ...serviceSchema({ name: "Tisk v Opavě", description, url: `${SITE_URL}${path}` }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tisk podle použití",
          itemListElement: products.map(({ title, href }) => ({
            "@type": "Offer",
            url: `${SITE_URL}${href}`,
            itemOffered: { "@type": "Service", name: title, url: `${SITE_URL}${href}` },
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
