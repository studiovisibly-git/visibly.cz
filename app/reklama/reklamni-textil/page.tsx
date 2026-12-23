import Link from "next/link";
import { Accordion } from "@/components/Accordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { ParallaxHeading } from "@/components/ParallaxHeading";
import { WorkCard } from "@/components/Sections";
import { getCatalog } from "@/lib/malfini";
import { poptavkaUrl } from "@/lib/poptavka";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import styles from "./textile-service.module.css";

const path = "/reklama/reklamni-textil";
const catalogPath = `${path}/katalog-malfini`;
const categories = [
  { name: "Trička", slug: "tricka", image: "katalog-tricko", style: styles.shirt, sizes: "(max-width: 700px) 25vw, 330px" },
  { name: "Polokošile", slug: "polokosile", image: "katalog-polokosile", style: styles.polo, sizes: "(max-width: 700px) 25vw, 166px" },
  { name: "Mikiny", slug: "mikiny", image: "katalog-mikina", style: styles.hoodie, sizes: "(max-width: 700px) 25vw, 166px" },
];
const quote = { label: "Nacenit textil s potiskem", href: poptavkaUrl("reklamni-textil") };
const description = "Trička, mikiny a pracovní oblečení s vaším logem. Vyberte textil MALFINI nebo nám popište zadání. V Opavě připravíme potisk a cenu celé zakázky.";

export const metadata = buildMetadata({
  title: "Potisk textilu Opava – trička a firemní oblečení | Visibly",
  description,
  path,
  image: "/images/realizace-bbqart-textil-optimized.jpg",
});

const questions = [
  {
    q: "Co poslat pro nacenění?",
    a: "Napište druh oblečení, počet kusů a místo potisku. Přidejte termín a odkaz na logo, pokud ho máte. Model a barvu můžete přenést přímo z katalogu.",
  },
  {
    q: "Co když ještě nemám vybraný model?",
    a: "Popište, kdo bude oblečení nosit, při jaké práci a jak často se bude prát. Podle toho vám pomůžeme s výběrem.",
  },
  {
    q: "Jak zadat více velikostí?",
    a: "Do poptávky přidejte rozpis. Třeba 12 triček, z toho S 2×, M 4×, L 4× a XL 2×. Případné různé střihy nebo barvy napište k jednotlivým kusům.",
  },
];

const priceParts = [
  ["Oděv a počet kusů", "Model, barva a velikosti pro celý tým."],
  ["Motiv a příprava", "Logo nebo grafika, se kterou přicházíte."],
  ["Potisk a umístění", "Velikost motivu a počet míst na oděvu."],
  ["Předání zakázky", "Vyzvednutí v Opavě nebo domluvené dodání."],
];

const steps = [
  ["Pošlete zadání.", "Druh oblečení, počet kusů, logo a místo potisku. Vybraný model přenesete z katalogu."],
  ["Doladíme provedení a cenu.", "Upřesníme oděv, barvu, velikosti i potisk a potvrdíme termín zakázky."],
  ["Potiskneme a předáme.", "Domluvíme vyzvednutí v Opavě nebo způsob dodání a doporučíme péči o konkrétní potisk."],
];

function QuoteLink() {
  return <Link className="btn btn--solid" href={quote.href}>{quote.label}<span aria-hidden="true">↗</span></Link>;
}

export default async function TextileServicePage() {
  const catalog = await getCatalog();
  const modelCodes = catalog?.groups.flatMap((group) => group.products.map((product) => product.code.toLowerCase())) ?? [];
  const modelCount = new Set(modelCodes.filter(Boolean)).size;
  const categoryCount = catalog?.facets.find((facet) => facet.code === "category")?.options.length ?? 0;
  const brandCount = catalog?.facets.find((facet) => facet.code === "trademark")?.options.length ?? 0;

  return (
    <div className={styles.page}>
      <section className={styles.frame}>
        <div className={styles.breadcrumbs}>
          <Breadcrumbs variant="technology" items={[{ label: "Reklama", href: "/reklama" }, { label: "Potisk textilu", href: path }]} />
        </div>
        <div className={styles.opening}>
          <div className={styles.openingCopy}>
            <ParallaxHeading text="Potisk textilu v Opavě." lines={["Potisk textilu", "v Opavě."]} className={styles.title} fromTop />
            <p className={`hero__sub ${styles.intro}`}>Trička pro obsluhu, mikiny pro tým nebo pracovní oblečení s vaším logem.</p>
            <p className={styles.help}>Pomůžeme vybrat oděv i potisk. Pro první nabídku stačí počet kusů a představa, co budete nosit.</p>
            <div className={styles.actions} data-inquiry-intro="">
              <QuoteLink />
              <a className={styles.link} href="#katalog">Prohlédnout nabídku MALFINI <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className={styles.openingPhoto} data-reveal>
            <Media media={{ src: "/images/textil/tricko-vzorek-ai.webp", alt: "Černé tričko s jednoduchým stříbrným potiskem na hrudi", label: "Ilustrační vzorek potisku", variant: "square" }} sizes="(max-width: 700px) 90vw, 42vw" priority parallax={false} />
            <figcaption>Stříbrný potisk na hrudi</figcaption>
          </figure>
        </div>
        <nav className={styles.index} aria-label="Na této stránce">
          <a href="#katalog">Výběr textilu</a><a href="#pouziti">Pro koho</a><a href="#cena">Co tvoří cenu</a><a href="#realizace">Opavské realizace</a>
        </nav>
      </section>

      <section className={`${styles.frame} ${styles.catalogue}`} id="katalog" aria-labelledby="katalog-title">
        <div className={styles.catalogueHeading}>
          <span className="eyebrow">Katalog MALFINI</span>
          <h2 className="h2" id="katalog-title">Vyberte model.<br />Pak svou barvu.</h2>
        </div>
        <ul className={styles.catalogueCategories}>
          {categories.map(({ name, slug, image, style, sizes }) => (
            <li className={style} key={slug}>
              <Link className={styles.catalogueCategory} href={`${catalogPath}?typ=${slug}#katalog`} prefetch={false}>
                <Media
                  media={{ src: `/images/textil/${image}.webp`, alt: "", label: name, variant: "circle", blend: true }}
                  className={styles.cataloguePhoto}
                  sizes={sizes}
                />
                <span className={styles.categoryLabel}><LinkLabel>{name}</LinkLabel></span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.catalogueCopy}>
          <p>Vybraný model i barvu přeneseme do poptávky. Doplníte počty, velikosti a umístění potisku.</p>
          <ul className="feature__points" aria-label="Nabídka katalogu" role="list">
            <li>{modelCount > 0 && categoryCount > 0 ? <><strong>{modelCount} modelů</strong> ve {categoryCount} kategoriích</> : "Od triček po pracovní oděvy"}</li>
            <li>{brandCount > 0 ? <><strong>{brandCount} značek</strong> · filtr podle typu a barvy</> : "Filtry podle typu, značky a barvy"}</li>
            <li>Fotky, barevné varianty a složení materiálu</li>
          </ul>
          <div className={styles.actions} data-inline-inquiry="">
            <Link className="btn btn--invert" href={catalogPath} prefetch={false}>Otevřít katalog MALFINI <span aria-hidden="true">↗</span></Link>
            <Link className="arrow-link" href={quote.href}><LinkLabel>Pomoci s výběrem textilu</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`${styles.frame} ${styles.section}`} id="pouziti">
        <ParallaxHeading as="h2" text="Co bude váš tým nosit?" lines={["Co bude váš", "tým nosit?"]} className={`h2 ${styles.indent}`} />
        <div className={styles.useGrid}>
          <article data-reveal><h3>Pro obsluhu<br /> a gastro</h3><p>Trička a polokošile s logem provozovny. Při výběru zohledníme střih, materiál a to, jak často se oblečení pere.</p></article>
          <article data-reveal><h3>Pro práci<br /> v terénu</h3><p>Trička, mikiny a pracovní oděvy s označením firmy. Napište, při jaké práci je budete nosit a kam má přijít logo.</p></article>
          <article data-reveal><h3>Pro tým<br /> a akce</h3><p>Oblečení pro zaměstnance, pořadatele nebo spolek. Pošlete počet lidí, požadované barvy a datum, kdy textil potřebujete.</p></article>
        </div>
      </section>

      <section className={`${styles.frame} ${styles.section} ${styles.price}`} id="cena">
        <div><h2 className="h2">Kolik stojí textil<br /> s potiskem?</h2><p className={styles.priceIntro}>Cenu celé zakázky sestavíme podle konkrétního oděvu a vašeho motivu.</p><QuoteLink /></div>
        <dl className={styles.priceParts}>{priceParts.map(([title, text]) => <div key={title} data-reveal><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>

      <section className={`${styles.frame} ${styles.section}`} id="realizace">
        <h2 className="h2">Textil pro firmy<br /> z Opavy.</h2>
        <div className={styles.workGrid}>
          <WorkCard href="/realizace/bbq-art" media={{ src: "/images/realizace-bbqart-textil-optimized.jpg", alt: "Černé triko BBQ ART se stříbrným logem pro obsluhu", label: "Tričko BBQ ART", variant: "square" }} eyebrow="BBQ ART · Opava" title="Trička pro obsluhu." text="Stříbrný potisk na černých tricích navazuje na vzhled food trucku." />
          <WorkCard href="/realizace/ps-green" media={{ src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg", alt: "Zelené a bílé tričko PS GREEN s firemními tiskovinami", label: "Textil PS GREEN", variant: "square" }} eyebrow="PS GREEN · Opava" title="Oblečení pro firemní tým." text="Trička a mikiny se stejným logem a barvami jako na autě a tiskovinách firmy." />
        </div>
      </section>

      <section className={`${styles.frame} ${styles.section}`}>
        <ParallaxHeading as="h2" text="Od loga k hotovému oblečení." lines={["Od loga", "k hotovému oblečení."]} className={`h2 ${styles.indent}`} />
        <div className={styles.process}>
          <figure data-reveal>
            <Media media={{ src: "/images/textil/detail-potisku-ai.webp", alt: "Detail tenkého stříbrného potisku a struktury černé látky", label: "Ilustrační detail potisku", variant: "wide" }} className={styles.processPhoto} parallax={false} />
            <figcaption>Detail potisku na černé látce</figcaption>
          </figure>
          <ol className={styles.steps}>{steps.map(([title, text]) => <li key={title} data-reveal><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
        <p className={styles.processNote}>Způsob potisku vybereme podle oděvu, motivu a používání. <Link className={styles.link} href="/pruvodce/jak-vybrat-potisk-textilu-pro-firmu">Jak vybrat potisk <span aria-hidden="true">↗</span></Link></p>
      </section>

      <section className={`${styles.frame} ${styles.section} ${styles.faq}`} id="otazky">
        <h2 className="h2">Než zadáte<br /> potisk.</h2>
        <Accordion items={questions} />
      </section>

      <FinalCta title="Co oblékneme do vašeho loga?" text="Stačí druh oblečení, počet kusů a místo potisku. Pomůžeme doplnit zbytek zadání." cta={quote} />
      <JsonLd data={serviceSchema({ name: "Potisk textilu v Opavě", description, url: `${SITE_URL}${path}` })} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    </div>
  );
}
