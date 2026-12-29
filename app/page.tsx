import Link from "next/link";
import { CircleFaq } from "@/components/CircleFaq";
import { CircleMotion } from "@/components/CircleMotion";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { LazyVideo } from "@/components/LazyVideo";
import { ScrollScale } from "@/components/ScrollScale";
import { Swatches } from "./Swatches";
import { VYROBCI, ZnackaVyrobce } from "@/components/TechStrip";
import { poptavkaUrl } from "@/lib/poptavka";
import { getTechnologie, mutohPrintWidthMm } from "@/lib/technologie";
import {
  CircleRow,
  FinalCta,
  LogoStrip,
  ServiceShowcase,
  GiantMarquee,
  WorkStrip,
} from "@/components/Sections";
import { clientLogos } from "@/lib/clients";
import { works } from "@/lib/works";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS_ID, localBusinessSchema } from "@/lib/schema";
import { INQUIRY_URL, PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "@/lib/site";
import styles from "./home-offer.module.css";

export const metadata = buildMetadata({
  title: "Tisk, polepy a reklamní textil | Visibly – tiskárna Opava",
  description:
    "Velkoformátový tisk, tiskoviny, polepy aut a výloh i potisk textilu. Reklamní předměty potiskneme už od jednoho kusu. Tiskoviny posíláme po celém Česku.",
  path: "/",
});

const services = [
  {
    title: "Tisk",
    href: "/tisk",
    media: {
      variant: "square",
      src: "/images/realizace-bbqart-samolepky-optimized.jpg",
      label: "Arch kulatých samolepek s logem BBQ ART ve dvou barvách",
    },
    text: "Letáky do ruky, samolepky na obaly i plachty na plot.",
    shortcuts: [
      { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
      { label: "Tiskoviny", href: "/tisk/tiskoviny" },
      { label: "Samolepky", href: "/tisk/samolepky-a-folie" },
      { label: "Potisk předmětů", href: "/tisk/potisk-predmetu" },
      { label: "Tisk fotoobrazů", href: "/tisk/tisk-fotoobrazu" },
    ],
  },
  {
    title: "Polepy",
    href: "/polepy",
    media: {
      variant: "square",
      src: "/images/visibly-service-polepy-optimized.jpg",
      label: "Polepená dodávka Smart Phoenix před výlohou showroomu",
    },
    text: "Návrh polepu uvidíte přímo na fotce svého auta nebo výlohy.",
    shortcuts: [
      { label: "Auta", href: "/polepy/polepy-aut" },
      { label: "Dodávky", href: "/polepy/polepy-dodavek" },
      { label: "Výlohy", href: "/polepy/polepy-vyloh" },
    ],
  },
  {
    title: "Reklama",
    href: "/reklama",
    media: {
      variant: "square",
      src: "/images/visibly-service-reklama-optimized.jpg",
      label: "Prostorové logo a orientační cedule v hotelové recepci",
    },
    text: "Světelné logo nad vchodem, směrovky až k recepci.",
    shortcuts: [
      { label: "Reklamní předměty", href: "/reklama/reklamni-predmety" },
      { label: "Cedule", href: "/reklama/reklamni-cedule" },
      { label: "Světelná reklama", href: "/reklama/svetelna-reklama" },
      { label: "3D loga", href: "/reklama/3d-loga" },
    ],
  },
  {
    title: "Reklamní textil",
    href: "/reklama/reklamni-textil",
    media: {
      variant: "square",
      src: "/images/visibly-service-textil-optimized.jpg",
      label: "Detail potisku firemních triček a mikiny z dílny Visibly",
    },
    text: "Vaše logo na tričkách pro obsluhu i na bundách do terénu.",
    shortcuts: [
      { label: "Katalog MALFINI", href: "/reklama/reklamni-textil/katalog-malfini" },
      { label: "Nacenit textil s potiskem", href: poptavkaUrl("reklamni-textil") },
    ],
  },
] as const;

const selectedWorks = works.map((work) => ({
  href: `/realizace/${work.slug}`,
  media: work.hero,
  eyebrow: `${work.client} · ${work.location}`,
  title: work.previewTitle || work.deliverables[0] || work.title,
}));

const surfaces = [
  {
    label: "Plachta", process: "Plachty", slug: "rolovy-uv-tisk",
    detail: "Do šířky plachty počítáme i lemy a tunely. U větších formátů vedeme spoje mimo logo a obličeje.",
    product: { label: "Bannery a plachty", href: "/tisk/bannery-a-plachty" },
  },
  {
    label: "Deska", process: "Desky", slug: "uv-tisk-na-desky",
    detail: "Tiskneme přímo na desky silné až 45 mm. Na čirém plexiskle zvýrazníme barvy bílým podtiskem.",
    product: { label: "Reklamní cedule", href: "/reklama/reklamni-cedule" },
  },
  {
    label: "Fólie", process: "Fólie", slug: "solventni-tisk",
    detail: "Část role zaberou tiskové okraje. Na návrhu výlohy vám ukážeme, kde na sebe pásy fólie navážou.",
    product: { label: "Samolepky a fólie", href: "/tisk/samolepky-a-folie" },
  },
  {
    label: "Výřez", process: "Řezání", slug: "rezaci-ploter",
    detail: "Z barevné fólie vyřízneme jednotlivá písmena. Na skle zůstane jen váš nápis bez průhledného pozadí.",
    product: { label: "Řezaná grafika", href: "/polepy/rezana-grafika" },
  },
  {
    label: "Předmět", process: "Předměty", slug: "uv-tisk-na-predmety",
    detail: "Logo na metru, číslo na cedulce nebo lesklý vzor na krabičce. Na dřevo, plast, sklo i kov tiskneme už od jednoho kusu.",
    product: { label: "Potisk předmětů", href: "/tisk/potisk-predmetu" },
  },
].map(surface => {
  const machine = getTechnologie(surface.slug)!;
  // U Mutohu je hlavní údaj A3+. Porovnáváme šířku, nikoli výšku předmětu.
  const dimension = surface.slug === "uv-tisk-na-predmety"
    ? { value: String(mutohPrintWidthMm), label: "Šířka tiskové plochy", unit: "mm" }
    : machine.klic[0];
  const mm = Number(dimension.value.replace(/\s/g, "").replace(",", ".")) * (dimension.unit === "m" ? 1000 : 1);
  const width = mm < 1000 ? mm : (mm / 1000).toLocaleString("cs-CZ");
  return { ...surface, machine, mm, width, unit: mm < 1000 ? "mm" : "m", parameter: dimension.label };
});
const widest = Math.max(...surfaces.map(surface => surface.mm));

function WorkshopLinks() {
  return (
    <nav id="technologie" className={styles.equipment} aria-label="Technologie v dílně" data-pilot-sequence>
      {surfaces.map(({ slug, process, machine }) => {
        const brand = machine.brand!;
        return (
          <Link
            key={slug}
            className={styles.brand}
            href={`/technologie/${slug}`}
            data-process={slug}
            data-brand={brand}
            data-pilot-enter="circle"
            aria-label={`${process} · ${machine.navLabel} · ${machine.name}`}
          >
            <span className={styles.discLogo}>
              <span style={{ width: VYROBCI[brand].width }}><ZnackaVyrobce brand={brand} /></span>
            </span>
            <span className={styles.processLabel}><LinkLabel>{process}</LinkLabel></span>
          </Link>
        );
      })}
    </nav>
  );
}

// Jediná stupnice zůstává na místě i při rychlé změně materiálu.
// Poměry v CSS pocházejí ze stejných parametrů jako čísla nad měřítkem.
const scaleLengths = Object.fromEntries(
  surfaces.map(({ slug, mm }) => [`--width-${slug}`, `${mm / widest * 100}%`]),
);

function PrintWidths() {
  return (
    <section
      className={`container ${styles.block} ${styles.formats}`}
      aria-labelledby="format-title"
      id="velkoformat"
      data-pilot-sequence
      style={scaleLengths}
    >
      <h2 className="h2" id="format-title" data-pilot-enter="heading">Jak velký formát zvládneme?</h2>
      <fieldset className={styles.surfaces} data-pilot-enter>
        <legend className="sr-only">Porovnat šířky tisku a řezu</legend>
        {surfaces.map(({ label, slug }, i) => (
          <label key={slug}>
            <input className="sr-only" type="radio" name="povrch" value={slug} defaultChecked={i === 0} aria-controls={`rozmer ukazka-${slug}`} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className={styles.measure} id="rozmer" aria-live="polite" aria-atomic="true" data-pilot-enter>
        <div className={styles.digits} aria-hidden="true">
          {surfaces.map(({ slug, width, unit }) => (
            <span className={styles.slot} key={slug}>
              <span className={styles.number}>{width}<small> {unit}</small></span>
            </span>
          ))}
        </div>
        <div className={styles.scale} aria-hidden="true">
          <span data-width-scale="" />
        </div>
        <div className={styles.parameter}>
          {surfaces.map(({ slug, parameter, machine, width, unit }) => (
            <span key={slug} data-surface={slug}>
              {parameter}<span className="sr-only"> {width} {unit}</span> · {machine.name}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.advice} data-pilot-enter>
        {surfaces.map(({ slug, detail, product }) => (
          <div key={slug} id={`ukazka-${slug}`} data-surface={slug}>
            <p>{detail}</p>
            <div className={styles.actions}>
              <Link className="arrow-link" href={product.href}><LinkLabel>{product.label}</LinkLabel></Link>
            </div>
          </div>
        ))}
      </div>
      <WorkshopLinks />
      <div className={`${styles.actions} ${styles.formatsBtn}`} data-pilot-enter>
        <Link href="/tisk/velkoformatovy-tisk" className="btn">Velkoformátový tisk</Link>
        <Link href="/technologie" className="arrow-link"><LinkLabel>Naše technologie</LinkLabel></Link>
      </div>
    </section>
  );
}

const homeFaq = [
  {
    q: "Co potřebujete k nacenění?",
    a: "Uveďte rozměry, počet kusů a termín. Pokud chcete i montáž, pomůže nám adresa a fotka místa.",
  },
  {
    q: "Nemám grafiku. Pomůžete mi?",
    a: "Ano. Pošlete logo, fotku nebo náčrt a napište, kam reklama přijde. Připravíme grafiku a pošleme vám náhled ke schválení.",
  },
  {
    q: "Jak velký polep se hodí na auto?",
    a: "Na logo a telefon na dveřích stačí nápis vyřezaný z fólie. Pro větší motiv přes bok auta navrhneme částečný polep. Pošlete nám fotku vozu z boku a zezadu.",
  },
  {
    q: "Musím mít vybraný konkrétní textil?",
    a: "Stačí počet kusů, představa o barvě a umístění loga. Když nám řeknete, kdo bude oblečení nosit a jak často se bude prát, doporučíme materiál i potisk.",
  },
  {
    q: "Kam doručujete a kde montujete?",
    a: "Tiskoviny posíláme po celém Česku. Výlohy polepujeme a cedule montujeme po celém Moravskoslezském kraji, dál po domluvě. Auta polepujeme v kryté dílně v Opavě.",
  },
];

// Při obnovení může prohlížeč vrátit původní pozici až po pageshow.
// Nové gesto musí mít přednost i před načtením Reactu. Bez gesta, u kotev
// i při návratu historií necháváme obnovu na prohlížeči.
const preserveSwipeOnReload = `(() => {
  if (location.hash || performance.getEntriesByType("navigation")[0]?.type !== "reload" ||
      history.scrollRestoration !== "auto") return;

  let swiped = false;
  function onSwipe() {
    swiped = true;
    history.scrollRestoration = "manual";
  }
  function finish() {
    removeEventListener("touchmove", onSwipe, true);
    removeEventListener("pagehide", finish);
    if (swiped) history.scrollRestoration = "auto";
    swiped = false;
  }

  addEventListener("touchmove", onSwipe, { capture: true, passive: true, once: true });
  addEventListener("pageshow", () => requestAnimationFrame(finish), { once: true });
  addEventListener("pagehide", finish, { once: true });
})();`;

export default function HomePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: preserveSwipeOnReload }} />
      <CircleMotion className={styles.homeBody}>
        <Hero
          variant="home"
          displayClass="display-xl"
          eyebrow="Tiskárna a reklamní studio · Opava"
          title="Tiskneme a vyrábíme reklamu, která je vidět v Opavě i dál."
          titleLines={["Tiskneme ", "a vyrábíme reklamu, ", "která je vidět ", "v Opavě i dál."]}
          sub={<>
            <Link prefetch={false} href="/tisk/velkoformatovy-tisk">Velkoformátový tisk</Link>,{" "}
            <Link prefetch={false} href="/tisk/tiskoviny">tiskoviny</Link> a <Link prefetch={false} href="/polepy">polepy</Link>. Potiskneme{" "}
            <Link prefetch={false} href="/reklama/reklamni-textil">textil</Link> pro celý tým i{" "}
            <Link prefetch={false} href="/tisk/potisk-predmetu">reklamní předměty</Link> od jednoho kusu.
          </>}
          primary={{ label: "Poptat výrobu", href: INQUIRY_URL }}
          scroll={{ label: "Naše služby", href: "#rozcestnik" }}
        >
          <ScrollScale className={`hero__media ${styles.swatches}`} to={1.09} finePointerOnly>
            <Swatches />
          </ScrollScale>
        </Hero>

        <section id="rozcestnik" aria-labelledby="sluzby-title" className={`container ${styles.services}`}>
          <h2 className="h2" id="sluzby-title" data-pilot-enter="heading">Od vizitky po fasádu</h2>
          <ServiceShowcase items={services} />
        </section>

        <div className={styles.block} data-pilot-enter>
          <GiantMarquee items={[
            "Celá flotila v jednom stylu",
            "Oblékneme tým od dílny po recepci",
            "Tiskoviny zabalíme podle poboček",
            "Na každý dárek jiné jméno",
            "Plachty do šířky 3,2 m bez spoje",
          ]} />
        </div>

        <section className={`container ${styles.workshop}`} aria-labelledby="proc-visibly" data-pilot-drift="quote">
          <div className={styles.film} data-pilot-enter="circle">
            <div className={styles.disc}>
              <LazyVideo
                label="Velkoformátový tisk v dílně Visibly na stroji Epson SureColor"
                src="/video/epson-tisk-mini.mp4"
                webm="/video/technologie/prehled-stroj.webm"
                poster="/images/technologie/prehled-stroj.webp"
                toggle
              />
            </div>
          </div>
          <div className={styles.why} data-pilot-sequence="reading">
            <h2 id="proc-visibly">
              <span data-pilot-enter>Zákazník vás má poznat </span>
              <span data-pilot-enter>na dodávce přes ulici </span>
              <span data-pilot-enter>stejně snadno jako </span>
              <span data-pilot-enter>na vizitce v ruce.</span>
            </h2>
            <div className={styles.actions} data-pilot-enter>
              <Link className="btn" href={INQUIRY_URL} data-inline-inquiry="">Poptat výrobu</Link>
              <Link className="arrow-link" href="/o-nas"><LinkLabel>Poznat studio</LinkLabel></Link>
            </div>
          </div>
        </section>

        <WorkStrip items={selectedWorks} />
        <section id="klienti" className={`container ${styles.block} ${styles.clients}`} aria-labelledby="klienti-title">
          <h2 className="h2" id="klienti-title" data-pilot-enter="heading">Jejich značky. Náš tisk.</h2>
          <LogoStrip logos={clientLogos} inquiryHref={INQUIRY_URL} />
        </section>

        <PrintWidths />

        <section className={`container ${styles.block} ${styles.studio}`}>
          <h2 className="h2" data-pilot-enter="heading">Další služby studia</h2>
          <CircleRow circleMotion items={[
            { title: "Logo a vizuální identita", href: "/navrh-loga-a-vizualni-identity" },
            { title: "Webdesign", href: "/webdesign" },
            { title: "Tisk pro agentury", href: "/pro-agentury" },
          ]} />
        </section>

        <section id="otazky" className={`container ${styles.block} ${styles.questions}`} aria-labelledby="faq-title" data-pilot-sequence="reading">
          <h2 className="h2" id="faq-title" data-pilot-enter="heading">Než se ozvete</h2>
          <div>
            <CircleFaq inSequence name="homepage" items={homeFaq} />
            <Link data-pilot-enter className={`arrow-link ${styles.more}`} href="/pruvodce"><LinkLabel>Průvodce tiskem a reklamou</LinkLabel></Link>
          </div>
        </section>
        <FinalCta
          circleMotion
          title="Kolik to bude stát?"
          text="Napište nám, co potřebujete a na kdy. Připravíme vám nabídku."
          cta={{ label: "Poptat výrobu", href: INQUIRY_URL }}
          secondary={{ label: `Zavolat ${PHONE_DISPLAY}`, href: PHONE_HREF }}
        />
      </CircleMotion>

      {/* Business + WebSite */}
      <JsonLd data={localBusinessSchema} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "Visibly",
          inLanguage: "cs",
          publisher: { "@id": BUSINESS_ID },
        }}
      />
    </>
  );
}
