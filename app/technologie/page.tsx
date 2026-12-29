import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { LazyVideo } from "@/components/LazyVideo";
import {
  TechnologyBreadcrumbs,
  TechnologyClose,
  TechnologyCta,
  TechnologyIndex,
  TechnologyLink,
  TechnologyLogo,
} from "@/components/technologie/TechnologyElements";
import { CircleDisclosure } from "@/components/CircleDisclosure";
import { CircleMotion } from "@/components/CircleMotion";
import { TechnologyQuestions } from "@/components/technologie/TechnologyDetailSections";
import { buildMetadata } from "@/lib/seo";
import { INQUIRY_URL, SITE_URL } from "@/lib/site";
import { getTechnologie } from "@/lib/technologie";

export const metadata = buildMetadata({
  title: "Technologie — vlastní výroba v Opavě | Visibly",
  description:
    "Na čem v Opavě vyrábíme polepy, cedule, široké bannery, potisk předmětů a řezané nápisy. Vyberte výrobek a prohlédněte si stroj, materiály a technické parametry.",
  path: "/technologie",
});

type MachineChoice = {
  slug: string;
  anchor: string;
  product: string;
  method: string;
  value: string;
  unit?: string;
  parameter: string;
  description: string;
  link: string;
};

const choices: MachineChoice[] = [
  {
    slug: "solventni-tisk", anchor: "samolepky", product: "Samolepky a plakáty",
    method: "Solventní tisk", value: "9", parameter: "barev inkoustu",
    description: "Na samolepicí fólii i plakátový papír tiskneme z role široké až 1 626 mm. Světlé inkousty zjemní přechody na fotografii.",
    link: "Detail solventního tisku",
  },
  {
    slug: "uv-tisk-na-desky", anchor: "desky", product: "Cedule a desky",
    method: "Hybridní UV tisk", value: "45", unit: "mm", parameter: "největší tloušťka desky",
    description: "Tiskneme přímo na Dibond, hliník, sklo i keramiku. Na čiré desce dáme pod logo bílou, aby barvy vynikly a okolí zůstalo průhledné.",
    link: "Detail UV tisku na desky",
  },
  {
    slug: "rolovy-uv-tisk", anchor: "velke-plachty", product: "Široké bannery",
    method: "Rolový UV tisk", value: "3,2", unit: "m", parameter: "maximální šířka tisku",
    description: "Do šířky role počítáme i lemy a tunely. U větší plachty předem zakreslíme spoje, aby nevedly přes obličej nebo logo.",
    link: "Detail rolového UV tisku",
  },
  {
    slug: "uv-tisk-na-predmety", anchor: "predmety", product: "Potisk předmětů",
    method: "Přímý UV tisk", value: "1", parameter: "kus stačí k výrobě",
    description: "Motiv natiskneme přímo na dřevo, sklo, kov, plast nebo kůži. Krycí bílá udrží barvy čitelné i na tmavém pouzdře nebo průhledném skle.",
    link: "Detail potisku předmětů",
  },
  {
    slug: "rezaci-ploter", anchor: "rez", product: "Nápisy do tvaru",
    method: "Řezací plotr", value: "1 627", unit: "mm", parameter: "největší šířka řezu",
    description: "Logo, písmena i tištěné samolepky vyřízneme přesně po obrysu. U nápisů přenese aplikační fólie jednotlivé části na místo se správnými rozestupy.",
    link: "Detail řezacího plotru",
  },
];

const finishes = [
  { title: "Velkoplošná laminace", text: "Matná nebo lesklá fólie chrání tisk před oděrem, mytím a UV zářením." },
  { title: "Termolis", text: "Na tričko nebo mikinu přeneseme logo teplem. Stačí i jeden kus." },
  { title: "Kompletace a aplikace", text: "Polepy nalepíme, cedule osadíme. Pro více poboček zakázku rozdělíme a zabalíme zvlášť." },
];

const steps = [
  { title: "Data a rozměr", text: "Před výrobou ověříme skutečný formát a kvalitu podkladů." },
  { title: "Materiál a místo", text: "Podle světla, počasí a způsobu použití vybereme povrch." },
  { title: "První výstup", text: "Na prvním kusu zkontrolujeme barvu, jemné linky a čitelnost." },
  { title: "Předání", text: "Hotovou zakázku spolu projdeme při převzetí nebo po montáži." },
];

const faq = [
  {
    q: "Potřebuji znát technologii?",
    a: "Stačí říct, co má vzniknout a kde to budete používat. Materiál, stroj a dokončení navrhneme podle toho.",
    guide: { label: "Jak poznat dobrou tiskárnu", href: "/pruvodce/jak-poznat-dobrou-tiskarnu-reklamni-vyrobu" },
  },
  {
    q: "Co ověříte v tiskových datech?",
    a: "Zkontrolujeme rozlišení, spadávky, barevnost a řezací křivky. Pokud něco potřebuje upravit, ozveme se před výrobou.",
    guide: { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
  },
  {
    q: "Kdy má smysl laminace?",
    a: "Především tam, kde se grafika myje, odírá nebo je dlouhodobě venku. Typickým příkladem jsou polepy nebo často používané tiskoviny.",
    guide: { label: "Porovnat matnou a lesklou laminaci", href: "/pruvodce/matna-nebo-leskla-laminace" },
  },
  {
    q: "Kam přijedete s montáží?",
    a: "Z Opavy jezdíme montovat cedule a lepit výlohy po celém Moravskoslezském kraji, od Krnova po Třinec. Do poptávky napište obec. Termín a dopravu potvrdíme v nabídce.",
  },
  {
    q: "Můžu se ozvat už před návrhem?",
    a: "Ano. Stačí fotka místa nebo náčrt. Poradíme s rozměrem i materiálem, aby s nimi grafik mohl počítat od začátku.",
  },
];

function MachineRow({ choice, initial }: { choice: MachineChoice; initial: boolean }) {
  const machine = getTechnologie(choice.slug);
  if (!machine) throw new Error(`Pro výrobek „${choice.product}“ chybí technologie ${choice.slug}.`);

  return (
    <CircleDisclosure name="vyrobek" id={choice.anchor} initial={initial} label={
      <>
        <span className="machine-maker">
          {machine.brand && <TechnologyLogo brand={machine.brand} decorative />}
        </span>
        <span className="machine-label">
          <span className="machine-name">{choice.product}</span>
          <span className="machine-method">{choice.method} · {machine.name}</span>
        </span>
      </>
    }>
      <div className="machine-sheet" data-pilot-enter={initial || undefined}>
        <p className="machine-figure">
          <span>{choice.value}{choice.unit && <> <small>{choice.unit}</small></>}</span> {choice.parameter}
        </p>
        <div className="machine-facts">
          <p>{choice.description}</p>
          <TechnologyLink href={`/technologie/${choice.slug}`}>{choice.link}</TechnologyLink>
        </div>
      </div>
    </CircleDisclosure>
  );
}

export default function TechnologiePage() {
  return (
    <CircleMotion className="tech-pilot tech-overview">
      <section className="tech-frame overview-opening" data-pilot-opening="" data-pilot-sequence="reading" aria-labelledby="vyroba-title">
        <TechnologyBreadcrumbs />
        <div className="overview-opening__spread">
          <h1 id="vyroba-title" data-pilot-drift="hero">
            <span data-pilot-line>Čtyři tiskárny.</span>{" "}<span data-pilot-line>Jeden plotr.</span>
          </h1>
          <div className="overview-opening__copy">
            <p data-pilot-enter>V Opavě tiskneme na fólie, papír, desky i předměty. Nápisy a samolepky řežeme po obrysu.</p>
            <div className="overview-actions" data-pilot-enter>
              <TechnologyCta href={INQUIRY_URL}>Probrat výrobu</TechnologyCta>
            </div>
          </div>
        </div>
        <div className="overview-film" data-pilot-enter>
          <LazyVideo
            src="/video/epson-tisk-mini.mp4"
            webm="/video/technologie/prehled-stroj.webm"
            poster="/images/technologie/prehled-stroj.webp"
            label="Průjezd tiskové hlavy Epson SureColor SC-S80610 nad barevným motivem"
            toggle
          />
        </div>
        <TechnologyIndex items={[
          { href: "#stroje", label: "Vybrat výrobek" },
          { href: "#dokonceni", label: "Dokončení tisku" },
          { href: "#kontrola", label: "Průběh výroby" },
          { href: "#otazky", label: "Časté dotazy" },
        ]} />
      </section>

      <section className="tech-frame tech-section overview-selector" id="stroje" data-pilot-sequence="reading" aria-labelledby="stroje-title">
        <header className="overview-selector__head">
          <h2 id="stroje-title" data-pilot-enter="heading">Co má <br />vzniknout?</h2>
          <p data-pilot-enter>Vyberte výrobek a podívejte se, jaký materiál a rozměr stroj zvládne.</p>
        </header>
        <div className="overview-selector__body">
          <div className="machine-list">
            {choices.map((choice, index) => <MachineRow key={choice.slug} choice={choice} initial={index === 0} />)}
          </div>
          <nav className="overview-services" data-pilot-sequence="reading" aria-label="Přehled služeb">
            <span data-pilot-enter>Přehled služeb</span>
            <TechnologyLink href="/tisk" enter>Tisk</TechnologyLink>
            <TechnologyLink href="/polepy" enter>Polepy</TechnologyLink>
            <TechnologyLink href="/reklama" enter>Reklama</TechnologyLink>
          </nav>
        </div>
      </section>

      <section className="tech-frame tech-section tech-pair overview-finish" id="dokonceni" data-pilot-sequence="reading" aria-labelledby="dokonceni-title">
        <h2 id="dokonceni-title" data-pilot-enter="heading">Co přijde po tisku?</h2>
        <div className="overview-finish__spread">
          <figure className="overview-finish__sample" data-pilot-enter>
            <Image
              src="/images/realizace-ps-green-textil-tiskoviny-760.jpg"
              width={760} height={760} sizes="(max-width: 700px) 90vw, (max-width: 991px) 45vw, 540px"
              alt="Zelené a bílé tričko s logem vedle vizitek a firemních tiskovin ve stejných barvách."
            />
            <figcaption><TechnologyLink href="/realizace/ps-green">Textil a tiskoviny pro PS GREEN v Opavě</TechnologyLink></figcaption>
          </figure>
          <dl className="overview-finishes">
            {finishes.map(({ title, text }) => <div key={title} data-pilot-enter><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="tech-frame tech-section overview-process" id="kontrola" data-pilot-sequence="reading" aria-labelledby="kontrola-title">
        <header className="tech-heading">
          <h2 id="kontrola-title" data-pilot-enter="heading">Od podkladů k předání.</h2>
          <TechnologyLink href="/moravskoslezsky-kraj#regiony" enter>Doprava a montáž v kraji</TechnologyLink>
        </header>
        <ol>
          {steps.map(({ title, text }) => <li key={title} data-pilot-enter><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <TechnologyQuestions title="Než zadáte výrobu." items={faq} work={{
        title: "Od nápisu u vchodu po čísla bytů.",
        text: "RIBEN HOUSE · Praha",
        href: "/realizace/ribenhouse",
        image: {
          src: "/images/realizace-ribenhouse-montaz-optimized.jpg",
          alt: "Montáž prostorových písmen RIBEN HOUSE podle vodováhy.",
          caption: "",
        },
      }} />

      <TechnologyClose firstLine="Co spolu" secondLine="vyrobíme?" label="Probrat výrobu" href={INQUIRY_URL}
        text="Pošlete fotku místa nebo náčrt a přibližný rozměr. Navrhneme materiál i postup." />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Technologie Visibly",
        itemListElement: choices.map((choice, index) => ({
          "@type": "ListItem", position: index + 1, name: choice.method,
          url: `${SITE_URL}/technologie/${choice.slug}`,
        })),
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
