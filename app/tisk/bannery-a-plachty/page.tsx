import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleFaq } from "@/components/CircleFaq";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { EMAIL, EMAIL_HREF, SITE_URL } from "@/lib/site";
import { poptavkaUrl } from "@/lib/poptavka";
import { tiskServices } from "@/lib/services";
import { MaterialStudy } from "./MaterialStudy";
import "./banner.css";

const slug = "bannery-a-plachty";
const path = `/tisk/${slug}`;
const inquiry = poptavkaUrl(slug);
const bannerService = tiskServices.find(service => service.slug === slug);

export const metadata = buildMetadata({
  title: bannerService?.metaTitle ?? "Tisk bannerů a reklamních plachet Opava | Visibly",
  description: bannerService?.metaDescription ?? "Tisk reklamních plachet na plot, fasádu a lešení. Vlastní výroba v Opavě.",
  path,
});

const finishes = [
  {
    title: "Lem s oky", src: "/images/technologie/vzorek-oko.webp", alt: "Zpevněný lem s kovovým okem v rohu plachty",
    text: "Pro vypnutí na plotě nebo v rámu. Zpevněný okraj drží kovová oka po obvodu.",
  },
  {
    title: "Tunel na tyč", src: "/images/technologie/vzorek-tunel.webp", alt: "Tyč protažená svařeným tunelem na okraji banneru",
    text: "Okraj svaříme do rukávu, kterým protáhnete tyč. Do zadání přidejte její průměr.",
  },
];

const faq = [
  { q: "Co ovlivňuje cenu?", a: "Rozměr, materiál, počet kusů a zakončení. Přípravu grafiky, dopravu a případnou montáž rozepíšeme v nabídce." },
  {
    q: "Jak poslat grafiku?",
    a: "Přiložte odkaz na tiskové PDF a uveďte výsledný rozměr. Máte jen logo a text? Navrhneme rozložení a přípravu grafiky naceníme.",
    guide: { href: "/pruvodce/jak-pripravit-data-pro-tisk", label: "Jak připravit data pro tisk" },
  },
  { q: "Kde si banner vyzvednu?", a: "V Opavě na Komárovské 2662/2. Domluvíme i dodání do Ostravy a okolí. Pro montáž pošlete adresu a fotku místa." },
];

function QuoteButton() {
  return <Link className="btn btn--solid product-cta" href={inquiry}><LinkLabel>Poptat banner</LinkLabel></Link>;
}

export default function BannerPage() {
  return (
    <CircleMotion className="banner-page">
      <section className="product-opening content-frame" id="uvod" aria-labelledby="nazev">
        <Breadcrumbs variant="technology" items={[{ label: "Tisk", href: "/tisk" }, { label: "Bannery a plachty", href: path }]} />
        <h1 id="nazev" data-pilot-drift="hero"><span data-pilot-line>Bannery a plachty.</span></h1>
        <div className="opening-spread">
          <div className="opening-copy" data-pilot-sequence>
            <p className="product-intro" data-pilot-enter>Na plot, lešení i fasádu. V Opavě vytiskneme plachtu na míru a připravíme ji k zavěšení.</p>
            <div className="opening-enquiry">
              <p data-pilot-enter>Stačí přibližný rozměr a fotka místa.</p>
              <QuoteButton />
            </div>
          </div>
          <figure className="installation-photo">
            <div className="dimensioned-photo" data-pilot-enter>
              <img src="/images/realizace-andante-hero-optimized.jpg" width={1254} height={1254}
                alt="Svislý hnědý banner Hotel Andante zavěšený přes několik podlaží pražského domu" fetchPriority="high" />
              <span className="dimension"><span aria-hidden="true">11 m</span><span className="sr-only">Výška banneru 11 metrů</span></span>
            </div>
            <figcaption><Link className="arrow-link text-action" href="#realizace"><LinkLabel arrow="↓">Hotel Andante, Praha</LinkLabel></Link></figcaption>
          </figure>
        </div>
        <nav className="product-index" aria-label="Na této stránce">
          <Link className="arrow-link" href="#material"><LinkLabel arrow="↓">Materiál</LinkLabel></Link>
          <Link className="arrow-link" href="#uchyceni"><LinkLabel arrow="↓">Uchycení</LinkLabel></Link>
          <Link className="arrow-link" href="#otazky"><LinkLabel arrow="↓">Před tiskem</LinkLabel></Link>
        </nav>
      </section>

      <MaterialStudy />

      <section className="finish-gallery content-frame product-section" id="uchyceni" aria-labelledby="uchyceni-title" data-pilot-sequence>
        <h2 id="uchyceni-title" data-pilot-drift data-pilot-enter="heading"><span data-pilot-line>Za co ho pověsíte?</span></h2>
        <div className="finish-pair">
          {finishes.map(({ title, src, alt, text }) => (
            <figure key={title}>
              <div className="finish-mask" data-pilot-enter data-pilot-mask>
                <img src={src} width={1280} height={853} loading="lazy" alt={alt} />
              </div>
              <figcaption data-pilot-enter><h3>{title}</h3><p>{text}</p></figcaption>
            </figure>
          ))}
        </div>
        <p className="photo-credit">Ilustrační detaily zakončení vytvořené pomocí AI.</p>
      </section>

      <section className="project-proof content-frame product-section" id="realizace" aria-labelledby="realizace-title" data-pilot-sequence>
        <h2 id="realizace-title" data-pilot-enter="heading">Z montáže</h2>
        <Link className="work-card case-card" href="/realizace/hotel-andante">
          <div className="case-media" data-pilot-enter data-pilot-mask>
            <img src="/images/realizace-andante-montaz-optimized.jpg" width={1254} height={1254} loading="lazy"
              alt="Lešení pod držákem na nároží Hotelu Andante během montáže v centru Prahy" />
          </div>
          <div className="work-card__meta">
            <span className="eyebrow">Hotel Andante · Praha</span>
            <h3 data-pilot-enter>Jedenáct metrů na nároží</h3>
            <p data-pilot-enter>Pro svislý banner jsme vyrobili držák na míru. Montovali jsme z lešení za provozu hotelu.</p>
            <span className="arrow-link text-action"><LinkLabel>Celá realizace</LinkLabel></span>
          </div>
        </Link>
      </section>

      <section className="product-faq content-frame product-section" id="otazky" aria-labelledby="otazky-title" data-pilot-sequence="reading">
        <h2 id="otazky-title" data-pilot-enter="heading">Před tiskem</h2>
        <CircleFaq inSequence name="banner-faq" items={faq.map(({ q, a, guide }) => ({
          q, a, content: guide && <p>{a}{" "}<Link className="arrow-link" href={guide.href}><LinkLabel>{guide.label}</LinkLabel></Link></p>,
        }))} />
      </section>

      <section className="quote-close final" id="cena" aria-labelledby="cena-title" data-pilot-sequence>
        <div className="content-frame">
          <h2 id="cena-title" className="final__title" data-pilot-drift data-pilot-enter="heading">
            <span data-pilot-line>Kam přijde</span><br />{" "}<span data-pilot-line>váš banner?</span>
          </h2>
          <p data-pilot-enter>Pošlete šířku, výšku, počet kusů a fotku místa. Doporučíme materiál i uchycení.</p>
          <div className="final__actions">
            <QuoteButton />
            <a className="arrow-link text-action" href={EMAIL_HREF}><LinkLabel>{EMAIL}</LinkLabel></a>
          </div>
        </div>
      </section>

      <JsonLd data={serviceSchema({
        name: "Bannery a plachty",
        description: metadata.description ?? "",
        url: `${SITE_URL}${path}`,
      })} />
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
