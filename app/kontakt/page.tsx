import { Suspense } from "react";
import { CircleFaq } from "@/components/CircleFaq";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { LinkLabel } from "@/components/LinkLabel";
import { MapCircle } from "@/components/MapCircle";
import { Media } from "@/components/Media";
import { ScrollCta } from "@/components/ScrollCta";
import { TextileContact } from "@/components/TextileContact";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS_ID, localBusinessSchema, POSTAL_CODE } from "@/lib/schema";
import { allServices } from "@/lib/services";
import { OSTATNI_STRANKY, oblastSluzby, normalizeTextileProduct, type PoptavkaSluzba } from "@/lib/poptavka";
import {
  ADDRESS_CITY, ADDRESS_FULL, ADDRESS_STREET, COMPANY_BANK, COMPANY_DIC, COMPANY_ICO,
  COMPANY_LEGAL, COMPANY_SEAT, EMAIL, EMAIL_HREF, MAPS_URL, PHONE_DISPLAY, PHONE_HREF, SITE_URL,
} from "@/lib/site";
import styles from "./kontakt.module.css";
import "./contact-motion.css";

const title = "Kontakt Visibly Opava | Tisk, polepy a reklamní výroba";
export const metadata = buildMetadata({
  title,
  description: `Visibly, ${ADDRESS_FULL}. Zavolejte na ${PHONE_DISPLAY}, napište na ${EMAIL} nebo pošlete nezávaznou poptávku. Stačí krátký popis.`,
  path: "/kontakt",
});

const questions = [
  {
    q: "Jak vám pošlu fotku z telefonu?",
    a: "Přiložte ji k odpovědi na potvrzovací e-mail. Pokud už máte fotky v úložišti, vložte do poptávky odkaz a povolte nám přístup.",
  },
  {
    q: "Co když nemám hotovou grafiku?",
    a: "Pošlete nám text, logo nebo náčrt. Grafiku připravíme a před výrobou vám pošleme náhled ke schválení.",
  },
  {
    q: "Pomůžete mi vybrat materiál?",
    a: "Ano. Napište, kde bude reklama umístěná, jak dlouho má vydržet a na co ji chcete upevnit. Podle toho doporučíme materiál i způsob uchycení.",
  },
];

const sluzbyProFormular: Record<string, PoptavkaSluzba> = {
  ...OSTATNI_STRANKY,
  ...Object.fromEntries(
    allServices.map((s) => [s.slug, { oblast: oblastSluzby(s.slug, s.hub), label: s.navLabel }]),
  ),
};

function Opening() {
  return (
    <CircleMotion className="contact-opening" sequence="reading" fullViewport>
      <Breadcrumbs items={[{ label: "Kontakt", href: "/kontakt" }]} />
      <section className={`${styles.page} ${styles.opening}`} aria-labelledby="kontakt">
        <h1 className="display-xl" id="kontakt" data-pilot-drift="hero"><span data-pilot-line>Kontakt</span></h1>
        <address className={styles.direct}>
          <a data-pilot-enter href={PHONE_HREF} data-contact-placement="contact_panel" aria-label={`Zavolat do studia ${PHONE_DISPLAY}`}>{PHONE_DISPLAY}</a>
          <a data-pilot-enter href={EMAIL_HREF} data-contact-placement="contact_panel">{EMAIL}</a>
          <a data-pilot-enter href="#studio" className="arrow-link"><LinkLabel arrow="↓">{ADDRESS_FULL}</LinkLabel></a>
        </address>
        <div className={styles.start}>
          <p data-pilot-enter className="hero__sub">
            Chcete znát cenu tisku, polepu nebo reklamy? Stačí krátce popsat, co potřebujete.
          </p>
          <div className={styles.actions} data-pilot-enter>
            <a className="btn btn--solid btn--lg" href="#poptavka">Začít poptávku</a>
            <ScrollCta href="#fakturace">Fakturační údaje</ScrollCta>
          </div>
        </div>
        <a data-pilot-enter="circle" data-pilot-sequence="reading" className={styles.pin} href="#studio" aria-label="Kde najdete studio Visibly v Opavě">
          <div className={styles.marker}>
            <Media
              media={{ label: "Vzorník Visibly", alt: "", variant: "circle", src: "/images/visibly-home-hero-colors.jpg" }}
              sizes="(max-width: 700px) 20vw, (max-width: 1440px) 34vw, 480px"
              priority
            />
          </div>
        </a>
      </section>
    </CircleMotion>
  );
}

function Inquiry() {
  return (
    <section className={styles.inquiry} id="poptavka" aria-label="Nezávazná poptávka" tabIndex={-1}>
      <div>
        {process.env.NEXT_PUBLIC_VISIBLY_PREVIEW === "1" && (
          <p>Testovací náhled. Pro zkušební poptávku použijte <strong>studiovisibly@gmail.com</strong> a zadejte smyšlené údaje.</p>
        )}
        <Suspense fallback={<p>Načítáme formulář…</p>}>
          <LeadForm sluzby={sluzbyProFormular} />
        </Suspense>
        <noscript><p>Pro odeslání formuláře povolte JavaScript nebo napište na <a href={EMAIL_HREF}>{EMAIL}</a>.</p></noscript>
      </div>
      <CircleMotion className={styles.next} sequence="reading">
        <h2 className="h2" data-pilot-enter="heading">Co bude dál?</h2>
        <p data-pilot-enter>Do e-mailu vám přijde číslo poptávky. Projdeme zadání a ozveme se s nabídkou nebo se doptáme na podrobnosti.</p>
        <CircleFaq items={questions} name="kontakt" inSequence />
      </CircleMotion>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className={styles.studio} aria-labelledby="navsteva">
      <div data-pilot-sequence="reading">
        <h2 className="h2" id="navsteva" data-pilot-enter="heading">Studio v Opavě</h2>
        <address className="lead" data-pilot-enter>Visibly<br />{ADDRESS_STREET}<br />{POSTAL_CODE} {ADDRESS_CITY}</address>
        <p data-pilot-enter>Chcete probrat zakázku osobně nebo si vyzvednout hotový tisk? Zavolejte nám předem a domluvíme si čas.</p>
        <div className={styles.actions} data-pilot-enter>
          <a href={MAPS_URL} target="_blank" rel="noopener" className="btn" data-contact-action="maps">
            <LinkLabel>Navigovat do studia</LinkLabel>
          </a>
          <a className="arrow-link" href={PHONE_HREF}><LinkLabel>Zavolat do studia</LinkLabel></a>
        </div>
        <p data-pilot-enter>Tiskoviny posíláme po celém Česku. Na montáž nebo polep výlohy přijedeme po domluvě i do Ostravy a dalších měst v Moravskoslezském kraji.</p>
      </div>
      <div className={styles.map} data-pilot-enter="circle">
        <MapCircle title={`Mapa studia Visibly, ${ADDRESS_FULL}`} />
      </div>
    </section>
  );
}

function Billing() {
  return (
    <section id="fakturace" className={styles.billing} aria-labelledby="udaje" data-pilot-sequence="reading">
      <h2 className="h2" id="udaje" data-pilot-enter="heading">Fakturační údaje</h2>
      <dl className="fakturace">
        <div data-pilot-enter><dt>Firma</dt><dd>{COMPANY_LEGAL}</dd></div>
        <div data-pilot-enter><dt>Sídlo</dt><dd>{COMPANY_SEAT}<br />{POSTAL_CODE} {ADDRESS_CITY}</dd></div>
        <div data-pilot-enter><dt>IČO</dt><dd>{COMPANY_ICO}</dd></div>
        <div data-pilot-enter><dt>DIČ</dt><dd>{COMPANY_DIC}</dd></div>
        <div data-pilot-enter><dt>Bankovní účet</dt><dd>{COMPANY_BANK}</dd></div>
      </dl>
    </section>
  );
}

export default async function KontaktPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const product = normalizeTextileProduct(Array.isArray(query.produkt) ? query.produkt[0] : query.produkt);
  const service = Array.isArray(query.sluzba) ? query.sluzba[0] : query.sluzba;
  const textile = service === "reklamni-textil" || product;
  return (
    <>
      {textile ? (
        <TextileContact product={product} sluzby={sluzbyProFormular} />
      ) : (
        <>
          <Opening />
          <div className={styles.page}>
            <Inquiry />
            <CircleMotion className="contact-location">
              <Studio />
              <Billing />
            </CircleMotion>
          </div>
          <JsonLd data={{
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: title,
            url: `${SITE_URL}/kontakt`,
            mainEntity: { "@id": BUSINESS_ID },
          }} />
        </>
      )}
      <JsonLd data={localBusinessSchema} />
    </>
  );
}
