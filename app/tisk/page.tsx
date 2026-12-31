import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { ServiceGuides } from "@/components/ServiceGuides";
import { CircleFaq } from "@/components/CircleFaq";
import { JsonLd } from "@/components/JsonLd";
import { PrintConfigLink } from "./PrintConfigLink";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { FinalCta, SectionHead } from "@/components/Sections";
import { ServiceGuide, ServiceOpening } from "@/components/ServiceHub";
import { ZnackaVyrobce } from "@/components/TechStrip";
import styles from "@/components/ServiceHub.module.css";
import { byMenuOrder } from "@/lib/nav";
import { poptavkaUrl } from "@/lib/poptavka";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL, SITE_URL } from "@/lib/site";
import { technologie } from "@/lib/technologie";
import { PrintExamples } from "./PrintExamples";
import { PrintFilm } from "./PrintFilm";
import print from "./tisk-overview.module.css";

const path = "/tisk";
const description =
  "Velkoplošný tisk v Opavě od plachet a fólií po desky. Tiskneme i plakáty, letáky a vizitky. Zadejte rozměry a počet kusů. Dodáme do Ostravy i celého kraje.";
const inquiry = { label: "Nacenit tisk", href: poptavkaUrl("tisk") };

export const metadata = buildMetadata({
  title: "Tisk v Opavě – velkoplošný tisk a tiskoviny | Visibly",
  description,
  path,
  image: "/images/rolovy-uv/stroj.webp",
});

const products = [
  {
    title: "Velkoformátový tisk",
    slug: "velkoformatovy-tisk",
    text: "Vejde se motiv na roli v jednom kuse? Zadejte rozměry a materiál. Uvidíte celkovou plochu i to, kudy by vedly spoje.",
    label: "Nacenit velkoformát",
    src: "/images/realizace-reformlab-polep-optimized.jpg",
    alt: "Velkoformátová fotografie přes výlohu studia ReformLab",
    configurator: { label: "Konfigurátor velkoformátu", href: "/tisk/velkoformatovy-tisk#rozmer" },
  },
  {
    title: "Bannery a plachty",
    slug: "bannery-a-plachty",
    text: "Na plot se hodí plachta s kovovými oky, na tyč plachta s tunelem. Na větrná místa doporučíme prodyšnou síťovinu.",
    label: "Nacenit banner",
    src: "/images/realizace-andante-hero-optimized.jpg",
    alt: "Jedenáctimetrový svislý banner hotelu Andante na nároží domu",
    configurator: { label: "Konfigurátor bannerů", href: "/tisk/bannery-a-plachty#cena" },
  },
  {
    title: "Samolepky a fólie",
    slug: "samolepky-a-folie",
    text: "Etikety na sklenice i loga na sklo vyřízneme podle obrysu. Stačí vám pár kusů? Tiskneme už od jednoho archu.",
    label: "Nacenit samolepky",
    src: "/images/technologie/polep-na-stribrne-folii.webp",
    alt: "Černé logo BBQ ART na stříbrné fólii",
    configurator: { label: "Konfigurátor samolepek", href: "/tisk/samolepky-a-folie#serie" },
  },
  {
    title: "Potisk předmětů",
    slug: "potisk-predmetu",
    text: "Logo na propisky a svinovací metry, čísla na cedulky nebo lesklý vzor na matné víko. Tiskneme přímo na předmět, včetně bílé barvy a čirého laku.",
    label: "Nacenit potisk předmětů",
    configurator: { label: "Konfigurátor potisku", href: "/tisk/potisk-predmetu#varianty" },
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
    configurator: { label: "Konfigurátor plakátů", href: "/tisk/plakaty#formaty" },
  },
  {
    title: "Letáky",
    slug: "letaky",
    text: "Malá pozvánka do ruky nebo celý program do kapsy? Vyberte si papír a vyzkoušejte, jak se leták složí.",
    label: "Nacenit letáky",
    src: "/images/letaky/serie.webp",
    alt: "Dvě série letáků na trhy v Ostravě a Opavě",
    configurator: { label: "Konfigurátor letáků", href: "/tisk/letaky#skladani" },
  },
  {
    title: "Tiskoviny",
    slug: "tiskoviny",
    text: "Vizitky pro celý tým, brožury i dárkové poukazy. Podívejte se, jak na stejném návrhu vypadá běžný tisk, laminace a parciální lak.",
    label: "Nacenit tiskoviny",
    src: "/images/tiskoviny/vizitky.webp",
    alt: "Tmavě zelené vizitky s lesklým detailem",
    configurator: { label: "Konfigurátor vizitek", href: "/tisk/tiskoviny#vizitky" },
  },
  {
    title: "Tisk tapet",
    slug: "tapety",
    text: "Fototapetu vytiskneme na přesný rozměr stěny. Pošlete nám její šířku, výšku a fotku, na které uvidíme i okna a dveře.",
    label: "Nacenit tapetu",
    src: "/images/tapety/detail.webp",
    alt: "Návrh květinové tapety na dvou rozvinutých pruzích",
    configurator: { label: "Konfigurátor tapet", href: "/tisk/tapety#navrh" },
  },
  {
    title: "Roll-upy",
    slug: "roll-upy",
    text: "Na veletrh vám připravíme roll-up i s konstrukcí a přepravní taškou. Máte už vlastní stojan? Vyměníme v něm jen banner.",
    label: "Nacenit roll-up",
    configurator: { label: "Konfigurátor roll-upů", href: "/tisk/roll-upy#vyber" },
    src: "/images/rollupy/galerie.webp",
    alt: "Roll-up s horským motivem u okna galerie",
  },
  {
    title: "Billboardy a citylighty",
    slug: "billboardy-a-citylighty",
    text: "Pošlete nám rozměry od provozovatele plochy. Na billboard vytiskneme plakát na výlep, do citylightu zvolíme materiál pro prosvětlení.",
    label: "Nacenit tisk",
    src: "/images/billboardy/detail.webp",
    alt: "Detail barevného peří na plakátu s modrou rubovou stranou",
    configurator: { label: "Konfigurátor ploch", href: "/tisk/billboardy-a-citylighty#zadani" },
  },
  {
    title: "POS materiály",
    slug: "pos-materialy",
    text: "Pultový displej na zboží, wobbler k cenovce nebo stojka ke vchodu. Sestavte si sadu a spočítejte náklad pro všechny prodejny.",
    label: "Nacenit POS materiály",
    src: "/images/pos/regal.webp",
    alt: "Kulatý žlutý wobbler na hraně regálu s limonádami",
    configurator: { label: "Konfigurátor POS sady", href: "/tisk/pos-materialy#sada" },
  },
  {
    title: "Tisk fotoobrazů",
    slug: "tisk-fotoobrazu",
    text: "Plátno na rámu, nebo fotka do rámu? Porovnejte obě provedení na stěně a zkontrolujte výřez i rozlišení vlastní fotky.",
    label: "Nacenit fotoobraz",
    configurator: { label: "Konfigurátor fotoobrazů", href: "/tisk/tisk-fotoobrazu#zadani" },
    src: "/images/realizace-andante-fotoobrazy-optimized.jpg",
    alt: "Dva fotoobrazy nad postelí v pokoji hotelu Andante",
  },
].map(({ slug, label, ...product }) => ({
  ...product,
  href: `/tisk/${slug}`,
  cta: { label, href: poptavkaUrl(slug) },
})).sort(byMenuOrder(path));

const views = [
  { id: "fasada", label: "Fasáda", src: "/images/realizace-andante-hero-optimized.jpg", alt: "Jedenáct metrů vysoký banner přes několik pater hotelu Andante v Praze" },
  { id: "sklo", label: "Výloha", src: "/images/realizace-reformlab-polep-optimized.jpg", alt: "Tmavá výloha brněnského studia ReformLab s fotografií cvičící ženy a šipkou ke vstupu" },
  { id: "karta", label: "Kartička", src: "/images/realizace-bbqart-vernostni-optimized.jpg", alt: "Obě strany věrnostní kartičky BBQ ART s pěti místy na samolepky" },
];

const faq = [
  {
    q: "Vytisknete plachtu 6 × 3 m v jednom kuse?",
    a: "Ano, pokud se třímetrová strana i s rezervou na lem vejde na vybranou roli. Na Agfě tiskneme do šířky 3,2 m. Delší strana plachty vede po délce role. U větší plachty předem navrhneme umístění spojů tak, aby co nejméně zasáhly do loga a textu.",
  },
  {
    q: "Můžu poptat tisk pro více poboček najednou?",
    a: "Ano. U bannerů přidejte pro každou pobočku samostatnou položku s rozměrem a počtem kusů. Pokud k plachtám potřebujete i další výrobky, připište je do poptávky. U každé adresy uveďte, kam tisk doručit a kde ho máme i namontovat.",
  },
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

function PrintProduction() {
  return (
    <section id="jak-tiskneme" className={`container ${print.production}`} aria-labelledby="tisk-technologie" data-pilot-sequence="reading">
      <div>
        <h2 className="h2" id="tisk-technologie" data-pilot-enter="heading">Jak tiskneme</h2>
        <p data-pilot-enter>Plachty, fólie a plakáty tiskneme z role. Na desky i drobné předměty, třeba propisky, tiskneme přímo. Samolepky vyřízneme podle obrysu.</p>
        <PrintConfigLink className="arrow-link" href="/technologie#dokonceni" data-pilot-enter>
          <LinkLabel>Laminace, termolis a montáž</LinkLabel>
        </PrintConfigLink>
      </div>
      <nav aria-label="Technologie tisku a řezání" data-pilot-sequence="">
        {technologie.map(({ slug, brand, navLabel, name }) => (
          <PrintConfigLink key={slug} href={`/technologie/${slug}`} className={print.machine} prefetch={false} data-pilot-enter>
            <span className={print.maker} data-brand={brand}>
              {brand && <ZnackaVyrobce brand={brand} decorative />}
            </span>
            <LinkLabel>{navLabel}</LinkLabel>
            <small>{name}</small>
          </PrintConfigLink>
        ))}
      </nav>
    </section>
  );
}

function PrintProjects() {
  return (
    <section className={`${styles.caseStudy} ${print.projects}`} id="realizace" aria-labelledby="vyroba">
      <div className={`container ${styles.caseGrid}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading" id="vyroba">Od fasády po kartičku</h2>
        <PhotoViews name="tisk" legend="Tři ukázky naší práce od banneru po věrnostní kartičku"
          views={views} initial="fasada" />
        <div className={styles.caseText}>
          <dl>
            <div data-pilot-enter>
              <dt><Link className="arrow-link" href="/realizace/hotel-andante"><LinkLabel>Banner pro hotel Andante</LinkLabel></Link></dt>
              <dd>Hosté měli hotel poznat už z kraje pražské ulice. Název jsme vysázeli shora dolů na 11 m vysokou plachtu. Držák jsme vyrobili na míru fasádě a banner zavěsili z lešení za provozu hotelu.</dd>
            </div>
            <div data-pilot-enter>
              <dt><Link className="arrow-link" href="/realizace/reformlab"><LinkLabel>Výloha studia ReformLab</LinkLabel></Link></dt>
              <dd>Do brněnského studia pilates se vchází z druhé strany. Na výlohu do pasáže jsme proto vedle velké fotografie přidali šipku ke vchodu a QR kód pro rezervaci lekce.</dd>
            </div>
            <div data-pilot-enter id="bbq-art">
              <dt><Link className="arrow-link" href="/realizace/bbq-art"><LinkLabel>Kartičky pro BBQ ART</LinkLabel></Link></dt>
              <dd>V opavském bistru sbírají hosté pět bodů na burger zdarma. Samolepky jsme vyřízli přesně na velikost políček. Podklad zůstal vcelku, takže obsluha snadno sloupne jeden bod po druhém.</dd>
            </div>
          </dl>
          <div className={styles.actions} data-pilot-enter>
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
        lines={["Tisk od vizitek ", "po billboardy"]}
        lead={<>V Opavě tiskneme plachty široké až 3,2 m, fólie na výlohy i cedule. <PrintConfigLink href="/tisk/velkoformatovy-tisk" className={print.inline}>Velkoplošný tisk</PrintConfigLink> dodáme i s montáží do Ostravy a celého kraje.</>}
        inquiry={inquiry}
        scrollLabel="Všechny výrobky"
        hint={<span className={print.shortcuts}>
          <PrintConfigLink className="arrow-link" href="/tisk/velkoformatovy-tisk#rozmer"><LinkLabel>Ověřit rozměr</LinkLabel></PrintConfigLink>
          <PrintConfigLink className="arrow-link" href="/tisk/bannery-a-plachty#cena"><LinkLabel>Sestavit plachtu</LinkLabel></PrintConfigLink>
        </span>}
      >
        <PrintFilm />
      </ServiceOpening>

      <PrintExamples />
      <ServiceGuide
        passCity
        title="Tisk podle použití"
        detailLabel="Detail výrobku"
        items={products}
        advice={<>Nevíte, který materiál vybrat?<br /><span className={print.note}>Pošlete nám fotku místa a přibližné rozměry. Podle povrchu, počasí a doby použití vám doporučíme materiál i uchycení.</span></>}
        inquiry={inquiry}
        secondary={{ label: "Tisk pro agentury a grafiky", href: "/pro-agentury" }}
      />
      <PrintProduction />
      <PrintProjects />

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
            <p>Podklady pošlete online a náhled schválíte na dálku. Do poptávky přidejte místo a datum předání. Pokud potřebujete montáž, přiložte i fotku místa. Zakázky rozvážíme po celém <Link href="/moravskoslezsky-kraj" className={print.inline}>Moravskoslezském kraji</Link>.</p>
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
