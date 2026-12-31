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
import { ServiceOpening } from "@/components/ServiceHub";
import styles from "@/components/ServiceHub.module.css";
import { Media } from "@/components/Media";
import { poptavkaUrl } from "@/lib/poptavka";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL, SITE_URL } from "@/lib/site";
import { PrintExamples } from "./PrintExamples";
import { PrintFilm } from "./PrintFilm";
import print from "./tisk-overview.module.css";

const path = "/tisk";
const description =
  "Velkoplošný tisk v Opavě od plachet a fólií po desky. Tiskneme i plakáty, letáky a vizitky. Zadejte rozměry a počet kusů. Dodáme do Ostravy i celého kraje.";
const inquiry = { label: "Poptat tisk", href: poptavkaUrl("tisk") };

export const metadata = buildMetadata({
  title: "Tisk v Opavě – velkoplošný tisk a tiskoviny | Visibly",
  description,
  path,
  image: "/images/rolovy-uv/stroj.webp",
});

const groups = [
  {
    title: "Velkoplošný tisk", id: "velke-formaty",
    items: [
      {
        title: "Plachty a bannery",
        href: "/tisk/bannery-a-plachty",
        text: "Plachty s oky, tunely na tyč i síťovina na lešení.",
        src: "/images/realizace-andante-hero-optimized.jpg",
        alt: "Jedenáctimetrový svislý banner hotelu Andante na nároží domu",
        tool: { label: "Zadat rozměry a pobočky", anchor: "cena" },
      },
      {
        title: "Cedule a desky",
        href: "/reklama/reklamni-cedule",
        text: "Desky na fasádu nebo plot, včetně montáže.",
        src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
        alt: "Černá firemní cedule s bílým nápisem Řezání betonu na šedé stěně",
        tool: { label: "Zadat rozměry a materiál", anchor: "zadani" },
      },
      {
        title: "Billboardy a citylighty",
        href: "/tisk/billboardy-a-citylighty",
        text: "Plakáty na výlep i do podsvícených vitrín.",
        src: "/images/billboardy/detail.webp",
        alt: "Detail barevného peří na plakátu s modrou rubovou stranou",
        tool: { label: "Zadat reklamní plochy", anchor: "zadani" },
      },
      {
        title: "Velkoformátový tisk",
        href: "/tisk/velkoformatovy-tisk",
        text: "Ověřte si plochu a umístění spojů u vlastního formátu.",
        src: "/images/realizace-reformlab-polep-optimized.jpg",
        alt: "Velkoformátová fotografie přes výlohu studia ReformLab",
        tool: { label: "Spočítat plochu a dělení", anchor: "rozmer" },
      },
    ],
  },
  {
    title: "Fólie a dekorace", id: "folie-a-dekorace",
    items: [
      {
        title: "Samolepky a fólie",
        href: "/tisk/samolepky-a-folie",
        text: "Etikety a loga na archu nebo vyříznuté podle obrysu.",
        src: "/images/technologie/polep-na-stribrne-folii.webp",
        alt: "Černé logo BBQ ART na stříbrné fólii",
        tool: { label: "Zadat motivy a počty kusů", anchor: "serie" },
      },
      {
        title: "Polepy výloh",
        href: "/polepy/polepy-vyloh",
        text: "Nápisy na skle, mléčné pruhy i fotografie přes celou výlohu.",
        src: "/images/vylohy-ostrava/montaz.webp",
        alt: "Přes přenosovou fólii přitlačujeme bílé logo kavárny na sklo výlohy",
        tool: { label: "Porovnat fólie na skle", anchor: "varianty" },
      },
      {
        title: "Tapety",
        href: "/tisk/tapety",
        text: "Fototapety na míru podle rozměrů vaší stěny.",
        src: "/images/tapety/detail.webp",
        alt: "Návrh květinové tapety na dvou rozvinutých pruzích",
        tool: { label: "Vyzkoušet motiv tapety", anchor: "navrh" },
      },
      {
        title: "Fotoobrazy",
        href: "/tisk/tisk-fotoobrazu",
        text: "Vlastní fotografie na plátně nebo na papíře do rámu.",
        tool: { label: "Vyzkoušet vlastní fotku", anchor: "zadani" },
        src: "/images/realizace-andante-fotoobrazy-optimized.jpg",
        alt: "Dva fotoobrazy nad postelí v pokoji hotelu Andante",
      },
    ],
  },
  {
    title: "Papírové tiskoviny", id: "papirove-tiskoviny",
    items: [
      {
        title: "Vizitky a tiskoviny",
        href: "/tisk/tiskoviny",
        text: "Vizitky pro celý tým, brožury i dárkové poukazy.",
        src: "/images/tiskoviny/vizitky.webp",
        alt: "Tmavě zelené vizitky s lesklým detailem",
        tool: { label: "Porovnat povrchy vizitek", anchor: "vizitky" },
      },
      {
        title: "Letáky",
        href: "/tisk/letaky",
        text: "Pozvánky, skládané programy a letáky do stojánků.",
        src: "/images/letaky/serie.webp",
        alt: "Dvě série letáků na trhy v Ostravě a Opavě",
        tool: { label: "Vyzkoušet skládání", anchor: "skladani" },
      },
      {
        title: "Plakáty",
        href: "/tisk/plakaty",
        text: "Od jednoho plakátu na fotopapíře po sérii na výlep.",
        src: "/images/plakaty/serie.webp",
        alt: "Dvě série jazzových plakátů pro Opavu a Ostravu",
        tool: { label: "Porovnat formáty plakátů", anchor: "formaty" },
      },
    ],
  },
  {
    title: "Prezentace a propagace", id: "prezentace-a-propagace",
    items: [
      {
        title: "Roll-upy",
        href: "/tisk/roll-upy",
        text: "Nový stojan s taškou nebo výměna grafiky v kazetě.",
        tool: { label: "Vybrat šířku a konstrukci", anchor: "vyber" },
        src: "/images/rollupy/galerie.webp",
        alt: "Roll-up s horským motivem u okna galerie",
      },
      {
        title: "POS materiály",
        href: "/tisk/pos-materialy",
        text: "Pultové displeje, wobblery a stojky do prodejen.",
        src: "/images/pos/regal.webp",
        alt: "Kulatý žlutý wobbler na hraně regálu s limonádami",
        tool: { label: "Sestavit sadu pro pobočky", anchor: "sada" },
      },
      {
        title: "Potisk předmětů",
        href: "/tisk/potisk-predmetu",
        text: "Potisk propisek, metrů a štítků včetně bílé barvy a laku.",
        tool: { label: "Vybrat předmět k potisku", anchor: "varianty" },
        src: "/images/potisk-predmetu-metry.webp",
        alt: "Stejné logo na modrém krytu svinovacího metru a na boku bílého skládacího metru",
      },
    ],
  },
];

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

function PrintDirectory() {
  return (
    <section className={`container ${styles.guide} ${print.directory}`} id="rozcestnik" data-inquiry-clearance="" aria-labelledby="vyber">
      <h2 className="h2" id="vyber" data-pilot-enter="heading">Tisk podle použití</h2>
      <nav className={print.jumps} aria-label="Skupiny výrobků" data-pilot-enter>
        {groups.map(group => <a key={group.id} href={`#${group.id}`} className="arrow-link">
          <LinkLabel arrow="↓">{group.title}</LinkLabel>
        </a>)}
      </nav>
      <div className={print.groups}>
        {groups.map(group => (
          <section key={group.id} id={group.id} aria-labelledby={`nadpis-${group.id}`} data-pilot-sequence="reading">
            <h3 id={`nadpis-${group.id}`} data-pilot-enter>{group.title}</h3>
            {group.items.map(({ title, href, src, alt, text, tool }) => (
              <article key={href} data-pilot-enter="card" data-pilot-controls="">
                <PrintConfigLink className={print.product} href={href} prefetch={false}>
                  <Media media={{ label: title, variant: "circle", src, alt }} sizes="(max-width: 720px) 72px, 112px" />
                  <div>
                    <h4><LinkLabel>{title}</LinkLabel></h4>
                    <p>{text}</p>
                  </div>
                </PrintConfigLink>
                <div className={print.tools}>
                  <PrintConfigLink className="arrow-link" href={`${href}#${tool.anchor}`} prefetch={false}>
                    <LinkLabel>{tool.label}</LinkLabel>
                  </PrintConfigLink>
                  <PrintConfigLink data-inquiry="" href={poptavkaUrl(href.split("/").at(-1))} aria-label={`Poptat – ${title}`} prefetch={false}>Poptat</PrintConfigLink>
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
      <div className={styles.advice} data-pilot-sequence="reading">
        <p data-pilot-enter>Nevíte, který materiál vybrat?<br /><span className={print.note}>Pošlete nám fotku místa a přibližné rozměry. Podle povrchu, počasí a doby použití vám doporučíme materiál i uchycení.</span></p>
        <div className={styles.actions} data-pilot-enter data-inline-inquiry="">
          <PrintConfigLink className="btn btn--solid" href={inquiry.href}>{inquiry.label}</PrintConfigLink>
          <PrintConfigLink className="arrow-link" href="/pro-agentury"><LinkLabel>Tisk pro agentury a grafiky</LinkLabel></PrintConfigLink>
        </div>
      </div>
    </section>
  );
}

function PrintProduction() {
  return (
    <section id="jak-tiskneme" className={`container ${print.production}`} data-pilot-sequence="reading">
      <h2 className="h2" data-pilot-enter="heading">Jak tiskneme</h2>
      <div>
        <p data-pilot-enter>Plachty a fólie tiskneme z role. Na pevné desky nanášíme barvu přímo. Podle rozměrů a místa použití pro vás vybereme vhodný postup.</p>
        <nav aria-label="Technologie tisku">
          {[
            ["rolovy-uv-tisk", "Rolový UV tisk plachet do 3,2 m"],
            ["solventni-tisk", "Solventní tisk fólií na Epsonu"],
            ["uv-tisk-na-desky", "UV tisk na desky"],
          ].map(([slug, label]) => (
            <PrintConfigLink key={slug} href={`/technologie/${slug}`} className="arrow-link" prefetch={false} data-pilot-enter>
              <LinkLabel>{label}</LinkLabel>
            </PrintConfigLink>
          ))}
        </nav>
      </div>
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
        lead="V Opavě tiskneme plachty široké až 3,2 m, fólie na výlohy i cedule. Velkoplošný tisk dodáme i s montáží do Ostravy a celého kraje."
        inquiry={inquiry}
        scrollLabel="Vybrat výrobek"
      >
        <PrintFilm />
      </ServiceOpening>

      <PrintExamples />
      <PrintDirectory />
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
          itemListElement: groups.flatMap(group => group.items).map(({ title, href }) => ({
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
