import { LinkLabel } from "@/components/LinkLabel";
import { Suspense } from "react";
import { Accordion } from "@/components/Accordion";
import { Hero } from "@/components/Hero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { TextileContact } from "@/components/TextileContact";
import { MapCircle } from "@/components/MapCircle";
import { Process, SectionHead } from "@/components/Sections";
import { buildMetadata } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { allServices } from "@/lib/services";
import { OSTATNI_STRANKY, oblastSluzby, normalizeTextileProduct, type PoptavkaSluzba } from "@/lib/poptavka";
import {
  ADDRESS_FULL,
  COMPANY_BANK,
  COMPANY_DIC,
  COMPANY_ICO,
  COMPANY_LEGAL,
  EMAIL,
  EMAIL_HREF,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

export const metadata = buildMetadata({
  title: "Kontakt — poptávka tisku a reklamy | Visibly Opava",
  description:
    "Kontaktujte Visibly: nezávazná poptávka tisku, polepů a reklamy. Komárovská 2662/2, Opava · 603 750 631 · chci@visibly.cz. Stačí fotka nebo krátký popis.",
  path: "/kontakt",
});

const kontaktFaq = [
  {
    q: "Musím mít hotová tisková data?",
    a: "Ne. Pošlete, co máte — logo, fotku, náčrt na ubrousku. Grafiku připravíme my a před výrobou vám ji ukážeme ke schválení.",
  },
  {
    q: "Umíte poradit s materiálem?",
    a: "To je přesně naše práce. Popište, kde má výsledek fungovat a jak dlouho vydržet — materiál, dokončení i technologii doporučíme my.",
  },
  {
    q: "Děláte i montáž nebo aplikaci?",
    a: "Ano, polepy aplikujeme a reklamu montujeme v Opavě a okolí vlastními silami. Zakázku předáváme hotovou na místě.",
  },
  {
    q: "Působíte jen v Opavě?",
    a: "Vyrábíme v Opavě, montujeme po celém Moravskoslezském kraji a tisk posíláme po celé ČR. Vzdálenost není překážka.",
  },
  {
    q: "Jak rychle dokážete říct cenu?",
    a: "Běžné poptávky naceníme do 24–48 hodin. Když je zadání složitější, ozveme se s doplňujícími dotazy — ale vždy rychle.",
  },
  {
    q: "Co když přesně nevím, co potřebuji?",
    a: "Ideální výchozí stav! Napište, co řešíte — třeba „nová provozovna, potřebuji být vidět“. Návrh řešení je na nás.",
  },
];

/**
 * Mapa slug → co formulář předvyplní. Skládá se tady na serveru z dat
 * služeb, ne ručně: názvy tak nemůžou utéct od skutečných stránek a do
 * klienta putuje jen tahle drobná mapa, ne obsah pětadvaceti podstránek.
 */
const sluzbyProFormular: Record<string, PoptavkaSluzba> = {
  ...OSTATNI_STRANKY,
  ...Object.fromEntries(
    allServices.map((s) => [s.slug, { oblast: oblastSluzby(s.slug, s.hub), label: s.navLabel }]),
  ),
};

export default async function KontaktPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const product = normalizeTextileProduct(Array.isArray(query.produkt) ? query.produkt[0] : query.produkt);
  const service = Array.isArray(query.sluzba) ? query.sluzba[0] : query.sluzba;
  if (service === "reklamni-textil" || product) {
    return <><TextileContact product={product} sluzby={sluzbyProFormular} /><JsonLd data={localBusinessSchema} /></>;
  }
  return (
    <>
      <Breadcrumbs items={[{ label: "Kontakt", href: "/kontakt" }]} />

      <Hero
        variant="plain"
        displayClass="display-xl"
        eyebrow="Kontakt"
        title="Pojďme vyrobit něco, co bude vidět."
        titleLines={["Pojďme vyrobit něco,", "co bude vidět."]}
        sub="Stačí fotka, soubor nebo krátký popis."
        note="Nemusíte znát technologii ani přesný rozměr."
        primary={{ label: "Začít poptávku", href: "#poptavka" }}
        scroll={{ label: "Stačí začít tím, co už víte", href: "#poptavka" }}
      />

      <section className="section section--rule container" id="poptavka">
        <SectionHead
          title="Stačí začít tím, co už víte."
          text="Nevíte rozměr nebo materiál? Nevadí. Pošlete fotografii a napište, kde má výsledek fungovat."
        />
        {process.env.NEXT_PUBLIC_VISIBLY_PREVIEW === "1" && (
          <p>Testovací náhled. Pro zkušební poptávku použijte <strong>studiovisibly@gmail.com</strong> a zadejte smyšlené údaje.</p>
        )}
        <div className="lead-form">
          {/* Panel je v kódu před formulářem schválně: na mobilu je jednosloupcová
              sazba a kdo chce zavolat, nemá se prokousávat celým formulářem.
              Na desktopu ho vedle formuláře vrátí `order` v CSS. */}
          <aside className="contact-panel">
            <span className="eyebrow">Raději rovnou?</span>
            <a href={PHONE_HREF}>
              <strong>Zavolat</strong>
              <span className="val"><span className="link-label">{PHONE_DISPLAY}</span></span>
            </a>
            <a href={EMAIL_HREF}>
              <strong>Napsat e-mail</strong>
              <span className="val"><span className="link-label">{EMAIL}</span></span>
            </a>
            <a href={MAPS_URL} target="_blank" rel="noopener" data-contact-action="maps">
              <strong>Navštívit studio</strong>
              <span className="val"><LinkLabel>{ADDRESS_FULL}</LinkLabel></span>
            </a>
          </aside>

          {/* Formulář čte z URL ?sluzba= (odkud člověk přišel) a ?produkt=
              (výběr z katalogu textilu), což vyžaduje Suspense, aby stránka
              zůstala staticky generovaná. */}
          <Suspense fallback={null}>
            <LeadForm sluzby={sluzbyProFormular} />
          </Suspense>
          <noscript><p>Pro odeslání formuláře povolte JavaScript nebo napište na <a href={EMAIL_HREF}>{EMAIL}</a>.</p></noscript>
        </div>
      </section>

      <section className="section section--rule container">
        <SectionHead title="Co nám pomůže odhadnout řešení?" indent={1} />
        <Process
          steps={[
            { title: "Co chcete vyrobit" },
            { title: "Kde to bude použité" },
            { title: "Rozměr nebo počet" },
            { title: "Fotka nebo podklady" },
            { title: "Termín" },
          ]}
        />
      </section>

      <section className="section section--rule container">
        <SectionHead eyebrow="Časté dotazy" title="Než nám napíšete" />
        <Accordion items={kontaktFaq} />
      </section>

      <section className="section section--rule container">
        <div className="split">
          <div className="split__media" data-reveal>
            <MapCircle title="Mapa — Visibly, Komárovská 2662/2, Opava" />
          </div>
          <div className="split__copy" data-reveal>
            <h2 className="h2">Najdete nás v Opavě.</h2>
            <p>Dodáváme do Opavy, Ostravy, Moravskoslezského kraje i po celé republice.</p>
            <p className="split__sub">
              {ADDRESS_FULL} · {PHONE_DISPLAY} · {EMAIL}
            </p>
            <p>
              <a href={MAPS_URL} target="_blank" rel="noopener" className="btn" data-contact-action="maps">
                Navigovat
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Fakturační údaje patří sem, ne do patičky: hledá je účetní, když má
          co platit nebo zakládá dodavatele — a to je přesně ta chvíle, kdy
          je člověk na kontaktu. Do patičky jde jen IČ a DIČ, číslo účtu na
          každou stránku webu nepatří. */}
      <section className="section section--rule container">
        <SectionHead eyebrow="Pro účetní" title="Fakturační údaje" indent={1} />
        <dl className="fakturace">
          <div>
            <dt>Firma</dt>
            <dd>{COMPANY_LEGAL}</dd>
          </div>
          <div>
            <dt>Sídlo</dt>
            <dd>{ADDRESS_FULL}</dd>
          </div>
          <div>
            <dt>IČ</dt>
            <dd>{COMPANY_ICO}</dd>
          </div>
          <div>
            <dt>DIČ</dt>
            <dd>{COMPANY_DIC}</dd>
          </div>
          <div>
            <dt>Bankovní účet</dt>
            <dd>{COMPANY_BANK}</dd>
          </div>
        </dl>
      </section>

      <JsonLd data={localBusinessSchema} />
    </>
  );
}
