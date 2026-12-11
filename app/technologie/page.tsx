import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import {
  TechnologyBreadcrumbs,
  TechnologyClose,
  TechnologyCta,
  TechnologyLink,
  TechnologyLogo,
} from "@/components/technologie/TechnologyElements";
import { CircleMotion } from "@/components/CircleMotion";
import { CircleFaq } from "@/components/CircleFaq";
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
    description: "Světlé inkousty vyhladí přechody, oranžová a červená rozšíří škálu odstínů. Fólie na výlohu, plakátový papír i prosvětlená grafika se tisknou z role do 1 626 mm.",
    link: "Detail solventního tisku",
  },
  {
    slug: "uv-tisk-na-desky", anchor: "desky", product: "Cedule a desky",
    method: "Hybridní UV tisk", value: "45", unit: "mm", parameter: "největší tloušťka desky",
    description: "Tiskne přímo na Dibond, hliník, sklo, keramiku i fólii v roli. Krycí bílá vytvoří podklad na průhledném materiálu pro výlohy, interiérové i venkovní cedule.",
    link: "Detail UV tisku na desky",
  },
  {
    slug: "rolovy-uv-tisk", anchor: "velke-plachty", product: "Široké bannery",
    method: "Rolový UV tisk", value: "3,2", unit: "m", parameter: "šířka tisku bez spoje",
    description: "Plachta na lešení nebo billboard vznikne v jednom kuse. U sérií můžeme tisknout na dvě role najednou. UV LED vytvrdí tisk i na materiálech citlivých na teplo.",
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
    method: "Řezací ploter", value: "1 627", unit: "mm", parameter: "největší šířka řezu",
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
  },
  {
    q: "Co ověříte v tiskových datech?",
    a: "Zkontrolujeme rozlišení, spadávky, barevnost a řezací křivky. Pokud něco potřebuje upravit, ozveme se před výrobou.",
  },
  {
    q: "Kdy má smysl laminace?",
    a: "Především tam, kde se grafika myje, odírá nebo je dlouhodobě venku. Typickým příkladem jsou polepy nebo často používané tiskoviny.",
  },
  {
    q: "Zajistíte i aplikaci a montáž?",
    a: "Ano. Polepy aplikujeme, cedule montujeme a vícedílné zakázky zkompletujeme. Do poptávky přidejte místo instalace.",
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
    <details name="vyrobek" id={choice.anchor} open={initial}>
      <summary>
        <span className="machine-maker">
          {machine.brand && <TechnologyLogo brand={machine.brand} decorative />}
        </span>
        <span className="machine-label" data-pilot-enter>
          <span className="machine-name">{choice.product}</span>
          <span className="machine-method">{choice.method} · {machine.name}</span>
        </span>
        <span className="machine-toggle" aria-hidden="true" />
      </summary>
      <div className="machine-sheet">
        <p className="machine-figure">
          <span>{choice.value}{choice.unit && <> <small>{choice.unit}</small></>}</span> {choice.parameter}
        </p>
        <div className="machine-facts">
          <p>{choice.description}</p>
          <TechnologyLink href={`/technologie/${choice.slug}`}>{choice.link}</TechnologyLink>
        </div>
      </div>
    </details>
  );
}

export default function TechnologiePage() {
  return (
    <CircleMotion className="tech-pilot tech-overview">
      <section className="tech-frame overview-opening" data-pilot-sequence aria-labelledby="vyroba-title">
        <TechnologyBreadcrumbs />
        <h1 id="vyroba-title" data-pilot-drift="hero">
          <span data-pilot-line>Čtyři tiskárny.</span>{" "}<span data-pilot-line>Jeden plotr.</span>
        </h1>
        <div className="overview-opening__spread">
          <div className="overview-opening__copy">
            <p data-pilot-enter>V Opavě tiskneme na role, desky i předměty. Nápisy a samolepky řežeme po obrysu.</p>
            <div className="overview-actions">
              <TechnologyCta href={INQUIRY_URL}>Probrat výrobu</TechnologyCta>
              <TechnologyLink href="#stroje" arrow="↓">Vybrat stroj</TechnologyLink>
            </div>
          </div>
          <figure className="overview-film">
            <video
              width={1152} height={504} controls playsInline preload="metadata"
              poster="/images/technologie/prehled-stroj.webp"
              aria-label="Průjezd tiskové hlavy Epson nad barevným motivem"
            >
              <source src="/video/technologie/prehled-stroj.webm" type="video/webm" />
              <source src="/video/epson-tisk-mini.mp4" type="video/mp4" />
              <a href="/video/epson-tisk-mini.mp4">Zhlédnout video z tisku</a>
            </video>
            <figcaption data-pilot-enter>
              <TechnologyLogo brand="epson" />
              <span>SureColor SC-S80610 <span className="overview-film__caption-detail">· detail hlavy při tisku</span></span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="tech-frame tech-section overview-selector" id="stroje" aria-labelledby="stroje-title">
        <header className="overview-selector__head" data-pilot-sequence>
          <h2 id="stroje-title" data-pilot-enter="heading">Co má <br />vzniknout?</h2>
          <p data-pilot-enter>Vyberte výrobek. Uvidíte vhodný postup, možnosti stroje i materiály.</p>
        </header>
        <div className="overview-selector__body">
          <div className="machine-list" data-pilot-sequence>
            {choices.map((choice, index) => <MachineRow key={choice.slug} choice={choice} initial={index === 0} />)}
          </div>
          <nav className="overview-services" aria-label="Přehled služeb">
            <span>Přehled služeb</span>
            <TechnologyLink href="/tisk">Tisk</TechnologyLink>
            <TechnologyLink href="/polepy">Polepy</TechnologyLink>
            <TechnologyLink href="/reklama">Reklama</TechnologyLink>
          </nav>
        </div>
      </section>

      <section className="tech-frame tech-section overview-finish" id="dokonceni" data-pilot-sequence aria-labelledby="dokonceni-title">
        <h2 id="dokonceni-title" data-pilot-drift data-pilot-enter="heading"><span data-pilot-line>Co přijde po tisku?</span></h2>
        <div className="overview-finish__spread">
          <figure className="overview-finish__sample" data-pilot-enter>
            <Image
              src="/images/realizace-ps-green-textil-tiskoviny-760.jpg"
              width={760} height={760} sizes="(max-width: 700px) 90vw, (max-width: 991px) 45vw, 540px"
              alt="Zelené a bílé tričko s logem vedle vizitek a firemních tiskovin ve stejných barvách."
            />
            <figcaption>Firemní textil a tiskoviny pro PS GREEN.</figcaption>
          </figure>
          <dl className="overview-finishes">
            {finishes.map(({ title, text }) => <div data-pilot-enter key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="tech-frame tech-section overview-process" id="kontrola" data-pilot-sequence aria-labelledby="kontrola-title">
        <h2 id="kontrola-title" data-pilot-drift data-pilot-enter="heading"><span data-pilot-line>Od podkladů k předání.</span></h2>
        <ol>
          {steps.map(({ title, text }) => <li data-pilot-enter key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="tech-frame tech-section tech-faq" id="otazky" data-pilot-sequence aria-labelledby="otazky-title">
        <h2 id="otazky-title" data-pilot-enter="heading">Než zadáte výrobu.</h2>
        <CircleFaq name="prehled-otazka" items={faq} />
      </section>

      <section className="tech-frame tech-section tech-ref" id="realizace" aria-labelledby="prehled-reference-title">
        <h2 id="prehled-reference-title" data-pilot-enter="heading">Z dílny do praxe.</h2>
        <div className="tech-ref__links">
          <TechnologyLink href="/realizace/ribenhouse">Značení domu RIBEN HOUSE</TechnologyLink>
          <TechnologyLink href="/realizace">Všechny realizace</TechnologyLink>
        </div>
      </section>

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
