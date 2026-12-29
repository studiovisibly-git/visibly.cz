import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { RegionalQuestions } from "@/components/RegionalPage";
import { FinalCta, SectionHead } from "@/components/Sections";
import { ServiceOpening } from "@/components/ServiceHub";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { RENTAL_SLUG } from "@/lib/rental-order";
import { buildMetadata } from "@/lib/seo";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { RentalPlanner } from "./RentalPlanner";
import s from "./Rental.module.css";

const path = `/${RENTAL_SLUG}`;
const image = "/images/reklamni-plocha-opava.webp";
const description = "Pronajměte si reklamní plochu na Těšínské v Opavě naproti zimnímu stadionu. Ověříme termín a cenu. Nabízíme i návrh, tisk, výrobu a montáž reklamy.";
const inquiry = { label: "Ověřit volný termín", href: poptavkaUrl(RENTAL_SLUG) };

export const metadata = buildMetadata({
  title: "Reklamní plochy k pronájmu v Opavě – Těšínská | Visibly",
  description, path, image,
});

const offers = [
  { label: "Pronájem reklamních ploch na Těšínské v Opavě", href: path },
  { label: "Tisk billboardů a citylightů", href: "/tisk/billboardy-a-citylighty" },
  { label: "Tisk bannerů a plachet", href: "/tisk/bannery-a-plachty" },
  { label: "Výroba reklamních cedulí", href: "/reklama/reklamni-cedule" },
  { label: "Venkovní reklama", href: "/reklama/venkovni-reklama" },
];

const faq = [
  {
    q: "Kde přesně jsou plochy k pronájmu?",
    a: "Naše reklamní plochy jsou na Těšínské ulici v Opavě naproti zimnímu stadionu. Podle termínu vám pošleme fotky a rozměry konkrétních ploch, které vám můžeme nabídnout.",
  },
  {
    q: "Kolik stojí pronájem reklamní plochy v Opavě?",
    a: "Cena závisí na konkrétní ploše a délce pronájmu. V nabídce uvidíte zvlášť nájem za celé období a zvlášť cenu případného návrhu, tisku a instalace.",
  },
  {
    q: "Můžu poptat i část měsíce?",
    a: "Ano. Při výběru označte měsíc kampaně a do formuláře dopište přesná data. Ozveme se s tím, jaký termín vám na Těšínské můžeme nabídnout.",
  },
  {
    q: "Co když už mám hotovou grafiku?",
    a: "Pošlete odkaz na tiskové PDF. Podle rozměrů vybrané plochy zkontrolujeme poměr stran, rozlišení a okraje. Pokud bude potřeba návrh upravit, domluvíme se s vámi před tiskem.",
  },
  {
    q: "Jak poznám, že už reklama visí?",
    a: "Pokud si u nás objednáte i instalaci, po dokončení vám pošleme fotku reklamy přímo z místa.",
  },
];

function Campaign() {
  return (
    <figure className={s.campaign} data-pilot-enter>
      <div className={s.poster}>
        <Image src={image} alt="Ukázka venkovní reklamy s kocourem a sloganem Opava se dívá." width={1254} height={1254} priority unoptimized />
        <svg viewBox="0 0 1254 1254" aria-hidden="true" focusable="false" fill="#14110f">
          <text x="115" y="522" fontSize="134" fontWeight="700" letterSpacing="-6">
            Opava<tspan x="115" dy="120">se dívá.</tspan>
          </text>
          <image href="/visibly-logo.svg" x="125" y="675" width="87" height="87" />
        </svg>
      </div>
      <figcaption>Vizualizace kampaně</figcaption>
    </figure>
  );
}

function Production() {
  return (
    <section className={`container ${hub.handover} ${s.production}`} id="vyroba" data-inquiry-clearance="">
      <SectionHead title="Máte vlastní místo pro reklamu?" />
      <div className={s.pair} data-pilot-sequence="reading">
        <article>
          <Link href="/tisk/billboardy-a-citylighty" aria-label="Jak tiskneme billboardy a citylighty" data-pilot-enter data-pilot-mask="">
            <Media media={{ label: "Tisk billboardů", variant: "wide", src: "/images/billboardy/detail.webp",
              alt: "Detail potištěného plakátu s modrou zadní stranou pro výlep na billboard" }} />
          </Link>
          <div data-pilot-enter>
            <h3>Tisk na hotovou plochu</h3>
            <p>Máte rám na plotě nebo pronajatý billboard? Pošlete rozměry a termín. V Opavě vytiskneme plakát na míru nebo připravíme plachtu s oky pro napnutí do rámu.</p>
            <div className={hub.actions} data-inline-inquiry="">
              <Link className="btn btn--solid" href={poptavkaUrl("billboardy-a-citylighty")}>Poptat tisk</Link>
              <Link className="arrow-link" href="/tisk/billboardy-a-citylighty"><LinkLabel>Billboardy a citylighty</LinkLabel></Link>
              <Link className="arrow-link" href="/tisk/bannery-a-plachty"><LinkLabel>Bannery a plachty</LinkLabel></Link>
            </div>
          </div>
        </article>
        <article>
          <Link href="/realizace/rezani-betonu" aria-label="Prohlédnout realizaci Řezání betonu v Opavě" data-pilot-enter data-pilot-mask="">
            <Media media={{ label: "Řezání betonu", variant: "wide", src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
              alt: "Černá cedule, kterou jsme vyrobili pro firmu Řezání betonu v Opavě" }} />
          </Link>
          <div data-pilot-enter>
            <h3>Výroba nové reklamní plochy</h3>
            <p>Chcete ceduli na fasádu nebo poutač k vjezdu? Pošlete fotku místa a přibližnou velikost. Navrhneme materiál i uchycení, desku potiskneme a namontujeme u vás.</p>
            <div className={hub.actions} data-inline-inquiry="">
              <Link className="btn btn--solid" href={poptavkaUrl("venkovni-reklama")}>Poptat výrobu plochy</Link>
              <Link className="arrow-link" href="/reklama/reklamni-cedule"><LinkLabel>Reklamní cedule</LinkLabel></Link>
              <Link className="arrow-link" href="/reklama/venkovni-reklama"><LinkLabel>Venkovní reklama</LinkLabel></Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default function ReklamniPlochyPage() {
  return (
    <CircleMotion className={hub.page}>
      <Breadcrumbs items={[{ label: "Reklamní plochy Opava", href: path }]} />
      <ServiceOpening lines={["Reklamní ", "plochy ", "v Opavě"]}
        lead="Na Těšínské naproti zimnímu stadionu pronajímáme několik reklamních ploch. Vaši reklamu můžeme i navrhnout, vytisknout a nainstalovat."
        inquiry={inquiry} scrollLabel="Vybrat období"
        hint={<a className={s.jump} href="#vyroba"><LinkLabel arrow="↓">Potřebuji jen tisk nebo výrobu</LinkLabel></a>}>
        <Campaign />
      </ServiceOpening>

      <section className={`container ${hub.guide}`} id="rozcestnik" aria-labelledby="termin" data-inquiry-clearance="" data-pilot-sequence="reading">
        <h2 className="h2" id="termin" data-pilot-enter="heading">Kdy chcete inzerovat na Těšínské?</h2>
        <RentalPlanner inquiry={inquiry} />
      </section>

      <Production />

      <RegionalQuestions {...{ path, description, offers, faq }}
        guides={[
          { label: "Jak velký nápis přečtete z dálky", href: "/pruvodce/velikost-pisma-na-banner" },
          { label: "Jak vybrat a uchytit plachtu", href: "/pruvodce/jak-vybrat-reklamni-banner" },
          { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
        ]} area={[{ "@type": "City", name: "Opava" }]}
        name="Pronájem reklamních ploch v Opavě na Těšínské" title="Na co se ptáte před pronájmem" />
      <FinalCta title="Kdy chcete být vidět?"
        text="Napište nám, od kdy a na jak dlouho si chcete plochu pronajmout. Ověříme, které z našich ploch jsou v té době volné, a pošleme vám fotky, rozměry a ceny."
        cta={inquiry} secondary={{ label: PHONE_DISPLAY, href: PHONE_HREF }} />
    </CircleMotion>
  );
}
