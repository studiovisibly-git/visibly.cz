import Link from "next/link";
import { VehicleViews } from "@/app/polepy/VehicleViews";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleFaq } from "@/components/CircleFaq";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { SectionHead } from "@/components/Sections";
import detail from "@/components/ServiceDetail.module.css";
import hub from "@/components/ServiceHub.module.css";
import { ADDRESS_FULL, MAPS_URL, SITE_URL } from "@/lib/site";
import type { Guide } from "@/lib/types";
import { wrapOptions } from "@/lib/vehicle-wrap";
import { WrapCalculator, WrapClosing } from "./WrapCalculator";
import common from "../Guide.module.css";
import s from "./WrapGuide.module.css";

type PriceGuide = Extract<Guide, { layout: "wrap-budget" }>;

const faq = [
  {
    q: "Kolik stojí polep samotné střechy?",
    a: "U střechy záleží na rozměru i na tom, co z ní vystupuje. Pošlete model auta a fotku střechy, na které uvidíme anténu, ližiny i případné střešní okno. Samotnou střechu vám spočítáme zvlášť.",
  },
  {
    q: "Kolik stojí sundání starého polepu?",
    a: "Jedna fólie jde stáhnout v celku, druhá se trhá po kouscích a na laku zůstává lepidlo. Vyfoťte celý polep i detail okraje a připište, jak dlouho je na autě. V kalkulačce zaškrtněte odstranění starého polepu. V nabídce uvidíte cenu za sundání a dočištění zvlášť.",
  },
  {
    q: "Mám logo. Potřebuji i grafický návrh?",
    a: "Hotové logo nám pošlete ideálně v křivkách. Pokud už máte i rozkres na svůj model auta, přiložte ho. Když máme vymyslet, jak rozložit logo, motiv a kontakt mezi dveře, okna a prolisy, zaškrtněte grafický návrh. Naceníme ho samostatně.",
  },
  {
    q: "Co znamená cena „od“ u celopolepu?",
    a: "Je to výchozí částka za jeden vůz. Přesná cena závisí na velikosti karoserie, typu fólie a počtu detailů. Předem si projdeme i zrcátka, nárazníky a hrany dveří, abyste věděli, kde po otevření zůstane vidět původní barva.",
  },
  {
    q: "Jak spočítám polep několika různých aut?",
    a: "Počet v kalkulačce platí pro stejný vůz a stejný polep. Máte dvě kombi a vysokou dodávku? Spočítejte nejdřív obě kombi, pak zvlášť dodávku. Do jedné poptávky napište všechny modely a počty. U každého typu zkontrolujeme rozměry a připravíme vlastní rozkres.",
  },
];

function PriceList({ guide }: { guide: PriceGuide }) {
  const vans = wrapOptions(true);
  return (
    <section className={`container ${hub.handover}`} id="cenik" data-pilot-sequence="reading">
      <SectionHead title="Ceník polepů aut a dodávek" circleMotion />
      <div className={s.prices} data-inquiry-clearance="">
        <table data-pilot-enter>
          <caption>Orientační ceny za jeden vůz bez DPH včetně nalepení · <time dateTime="2026-12-27">27. 12. 2026</time></caption>
          <thead><tr><th scope="col">Rozsah polepu</th><th scope="col">Osobní auto</th><th scope="col">Dodávka</th></tr></thead>
          <tbody>
            {wrapOptions(false).map(option => {
              const van = vans.find(v => v.id === option.id)!;
              return (
                <tr key={option.id}>
                  <th scope="row">{option.label}</th>
                  {[option, van].map((item, index) => <td key={index}>{item.price}<span>{item.time}</span></td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
        <p data-pilot-enter>Čas v dílně počítáme od přistavení vozu se schválenou grafikou. Návrh, odstranění staré fólie a dočištění lepidla naceníme podle fotek zvlášť.</p>
        <div className={hub.actions} data-pilot-enter>
          <Link className="arrow-link" href={guide.service.href}><LinkLabel>Prohlédnout varianty polepu auta</LinkLabel></Link>
          <Link className="arrow-link" href={guide.related[0].href}><LinkLabel>{guide.related[0].label}</LinkLabel></Link>
        </div>
      </div>
    </section>
  );
}

function Cases({ guide }: { guide: PriceGuide }) {
  return (
    <section className={`container ${hub.handover}`} id="realizace" data-pilot-sequence="reading">
      <SectionHead circleMotion title="Kdy se vyplatí nechat původní lak?" />
      <div className={s.example}>
        <Link className={s.photo} href="/realizace/ps-green" data-pilot-enter>
          <Media media={{ ...guide.cover, label: "PS GREEN", variant: "square" }} sizes="(max-width: 760px) 90vw, 46vw" />
          <span className="arrow-link"><LinkLabel>PS GREEN · Opava</LinkLabel></span>
        </Link>
        <div className={s.story}>
          <h3 data-pilot-enter>Les na korbě, bílý lak kolem loga.</h3>
          <p data-pilot-enter>Na pick-upu opavské firmy PS GREEN jsme nechali kolem loga bílý lak. Siluetu lesa jsme protáhli přes zadní kolo až na korbu. Z dálky tak vidíte celý motiv, i když je polepená jen část auta.</p>
          <p data-pilot-enter>Pokud barva vašeho auta ke značce sedí, zkuste v kalkulačce částečný polep. Ušetříte fólii i práci na dílech, které zůstanou v laku.</p>
        </div>
      </div>
      <div className={`${s.example} ${s.reverse}`} data-pilot-sequence="reading">
        <VehicleViews />
        <div className={s.story}>
          <h3 data-pilot-enter>Z modré do matné černé. Až ke klikám.</h3>
          <p data-pilot-enter>Pražská prádelna WIT WIT přivezla do Opavy modrou dodávku s výstražnými pruhy. Chtěla matnou černou. Podívejte se na fotky před polepem a po něm, hlavně na prahy a sloupky mezi dveřmi.</p>
          <p data-pilot-enter>Na velkém boku jde práce rychle. Kolem kliky musíme fólii vytvarovat a zakončit tak, aby vedle černé nevykoukla modrá. Právě čas na těchto detailech zvedá cenu celopolepu.</p>
        </div>
      </div>
    </section>
  );
}

export function WrapGuide({ guide }: { guide: PriceGuide }) {
  const path = `/pruvodce/${guide.slug}`;
  return (
    <CircleMotion className={`${hub.page} ${detail.detail} ${common.page}`}>
      <Breadcrumbs items={[{ label: "Průvodce", href: "/pruvodce" }, { label: guide.title, href: path }]} />
      <article id="clanek">
        <WrapCalculator />
        <PriceList guide={guide} />
        <section className={`container ${hub.handover}`} id="rozpocet" data-pilot-sequence="reading">
          <SectionHead circleMotion title="Proč může menší auto stát víc než dodávka?" />
          <div className={hub.places}>
            <div>
              <h3 data-pilot-enter>Kudy povedou spáry?</h3>
              <p data-pilot-enter>Na rovný bok dodávky se může vejít celý nápis. Na osobním autě protne stejný motiv spára mezi dveřmi, klika a lem kola. Už na fotce posuneme telefon tak, aby spára neprocházela číslicí.</p>
              <p data-pilot-enter>Na samotný název a kontakt stačí písmena vyřezaná z jednobarevné fólie. U fotografie nebo barevného přechodu přibude tisk a ochranná laminace.</p>
              <Link className="arrow-link" data-pilot-enter href="/polepy/rezana-grafika"><LinkLabel>Jak vypadá řezaná grafika</LinkLabel></Link>
            </div>
            <div>
              <h3 data-pilot-enter>Kam až má fólie pokračovat?</h3>
              <p data-pilot-enter>Na kapotě je velká část fólie v jedné rovině. U nárazníku ji postupně tvarujeme do prolisů a kolem hran. Do hlubších prolisů volíme litou fólii, která kopíruje tvar dílu.</p>
              <p data-pilot-enter>Pokud řešíte hlavně rozpočet, pošlete fotku vozu z boku. Ukážeme vám, kde může motiv končit, aby dobře vypadal i bez polepení dalších dílů.</p>
              <a className="arrow-link" data-pilot-enter href="#kalkulacka"><LinkLabel arrow="↑">Porovnat ceny polepů</LinkLabel></a>
            </div>
          </div>
        </section>
        <Cases guide={guide} />
        <section className={`container ${hub.handover}`} id="predani" data-pilot-sequence="reading">
          <SectionHead circleMotion title="Auto přivezete až na polep." />
          <div className={hub.places}>
            <div>
              <h3 data-pilot-enter>Z Ostravy i celého kraje</h3>
              <p data-pilot-enter>Kvůli ceně nemusíte do Opavy. Vyfoťte oba boky a záď tak, abychom viděli celý vůz. Podle modelu a rozsahu spočítáme nabídku a návrh spolu doladíme na dálku.</p>
              <Link className="arrow-link" data-pilot-enter href="/polepy-ostrava"><LinkLabel>Polepy aut pro Ostravu</LinkLabel></Link>
              <Link className="arrow-link" data-pilot-enter href="/moravskoslezsky-kraj"><LinkLabel>Zakázky v Moravskoslezském kraji</LinkLabel></Link>
            </div>
            <div>
              <h3 data-pilot-enter>Předání v opavské dílně</h3>
              <p data-pilot-enter>Po schválení grafiky si domluvíme čas přistavení a vyzvednutí v Opavě. Rozvážíte každý den? Polep flotily naplánujeme postupně. S hotovou dodávkou odjedete a další u nás necháte.</p>
              <a className="arrow-link" data-pilot-enter href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
            </div>
          </div>
        </section>
        <section className={`container ${hub.questions}`} id="otazky" data-pilot-sequence="reading">
          <div className={detail.guides}>
            <SectionHead circleMotion title="Na co se ptáte před naceněním" />
            {guide.related.slice(1).map(item => (
              <Link key={item.href} href={item.href} className="arrow-link" data-pilot-enter><LinkLabel>{item.label}</LinkLabel></Link>
            ))}
            <Link href="/pruvodce#temata" className="arrow-link" data-pilot-enter><LinkLabel>Všechny články</LinkLabel></Link>
          </div>
          <CircleFaq name="cena-polepu" items={faq} inSequence />
        </section>
      </article>
      <WrapClosing />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        headline: guide.title + "?", description: guide.metaDescription, inLanguage: "cs",
        url: SITE_URL + path, image: SITE_URL + guide.cover.src, dateModified: "2026-12-27",
        mainEntityOfPage: SITE_URL + path, isPartOf: { "@id": SITE_URL + "/pruvodce" }, articleSection: guide.category,
        author: { "@type": "Organization", name: "Visibly", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Visibly", url: SITE_URL },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
    </CircleMotion>
  );
}
