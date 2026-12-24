import { LinkLabel } from "@/components/LinkLabel";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Accordion } from "@/components/Accordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Band, Directory, FinalCta, ProofStrip, SectionHead } from "@/components/Sections";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { INQUIRY_URL, SITE_URL } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Tisk a reklama pro Moravskoslezský kraj | Visibly",
  description:
    "Tisk a reklama pro Moravskoslezský kraj. Auta a dodávky polepíme v Opavě. Na polepy výloh a interiérů i montáž cedulí přijedeme k vám.",
  path: "/moravskoslezsky-kraj",
});

const krajFaq = [
  {
    q: "Účtujete dopravu po kraji?",
    a: "Dopravu vidíte v nabídce předem — u větších zakázek a montáží bývá v ceně. Výjezdy spojujeme s dalšími zakázkami v okolí, což drží cenu dole.",
  },
  {
    q: "Jak probíhá zakázka na dálku?",
    a: "Podklady nám pošlete online. Po schválení náhledu domluvíme dodání tiskovin, montáž u vás nebo termín, kdy vůz přistavíte do dílny v Opavě.",
  },
  {
    q: "Montujete i mimo Opavu a Ostravu?",
    a: "Ano — cedule, polepy výloh i světelnou reklamu montujeme po celém kraji, od Krnova po Třinec. Termín výjezdu domluvíme v nabídce.",
  },
  {
    q: "Můžu si zakázku vyzvednout osobně?",
    a: "Samozřejmě. Výroba je v Opavě na Komárovské 2662/2 — vyzvednutí domluvíme na čas, který vám sedí.",
  },
  {
    q: "Jezdíte i za hranice kraje?",
    a: "Po domluvě ano. Tiskoviny a menší zakázky posíláme přepravcem po celé ČR, montáže mimo kraj řešíme individuálně.",
  },
];

const regiony = [
  { title: "Ostravsko", text: "Ostrava, Hlučín, Bohumín, Orlová — nejčastější směr našich výjezdů." },
  { title: "Opavsko", text: "Opava, Kravaře, Vítkov, Fulnek — domácí region, kde sídlí výroba." },
  { title: "Karvinsko", text: "Karviná, Havířov, Český Těšín — dodání i montáž na místě." },
  { title: "Frýdecko-Místecko", text: "Frýdek-Místek, Třinec, Frýdlant nad Ostravicí." },
  { title: "Novojičínsko", text: "Nový Jičín, Kopřivnice, Bílovec, Studénka, Odry." },
  { title: "Krnovsko a Bruntálsko", text: "Krnov, Bruntál, Rýmařov — kousek za kopcem." },
];

export default function MoravskoslezskyKrajPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Moravskoslezský kraj", href: "/moravskoslezsky-kraj" }]} />

      <Hero
        variant="media"
        eyebrow="Působnost · MS kraj"
        title="Tisk a reklama pro celý Moravskoslezský kraj."
        sub="Tiskoviny dovezeme po celém kraji. Výlohy a interiéry polepíme u vás, auta a dodávky v naší dílně v Opavě."
        primary={{ label: "Poslat poptávku", href: INQUIRY_URL }}
        scroll={{ label: "Kam jezdíme", href: "#regiony" }}
        media={{
          label: "Barvy z výroby Visibly",
          variant: "circle",
          src: "/images/visibly-home-hero-colors.jpg",
          alt: "Tisk a reklamní výroba Visibly pro Moravskoslezský kraj",
        }}
      />

      <ProofStrip
        items={[
          { title: "Jedna výroba v Opavě", text: "Tisk, řez, laminace i kompletace pod jednou střechou." },
          { title: "Dodání po celém kraji", text: "Termín i dopravu potvrzujeme předem v nabídce." },
          { title: "Montáž u vás", text: "Polepíme výlohy a interiéry, namontujeme cedule i světelnou reklamu." },
        ]}
      />

      <section className="section container" id="regiony">
        <SectionHead
          title="Kraj známe. Většinu z něj máme do hodiny."
          text="Výjezdy plánujeme po regionech — proto je doprava rychlá a levná."
          indent={1}
        />
        <div className="directory directory--3">
          {regiony.map((r, i) => (
            <article className="dir-card" key={r.title} data-reveal>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              {r.title === "Ostravsko" && (
                <Link href="/tiskarna-ostrava" className="dir-card__link dir-card--link">
                  <LinkLabel>Tiskárna pro Ostravu</LinkLabel>
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section section--rule container">
        <div className="section-head" data-reveal>
          <h2 className="h2">Co zařídíme u vás a co v Opavě?</h2>
          <p>
            <Link href="/polepy/polepy-aut" className="arrow-link"><LinkLabel>Polepy aut</LinkLabel></Link>{" "}
            i <Link href="/polepy/polepy-dodavek" className="arrow-link"><LinkLabel>polepy dodávek</LinkLabel></Link>{" "}
            děláme v Opavě. U každé varianty uvádíme, kolik přibližně stojí a jak dlouho vůz zůstane v dílně.
          </p>
          <p>
            Na <Link href="/polepy/polepy-vyloh" className="arrow-link"><LinkLabel>polepy výloh</LinkLabel></Link>{" "}
            přijedeme k vám. Před zaměřením si můžete porovnat čtyři fólie a spočítat plochu skel.
          </p>
          <p>
            Chystáte akci ve více městech? U <Link href="/tisk/plakaty" className="arrow-link"><LinkLabel>tisku plakátů</LinkLabel></Link>{" "}
            si vyberete papír a porovnáte formáty. Přidáme i <Link href="/tisk/letaky" className="arrow-link"><LinkLabel>letáky s programem</LinkLabel></Link>{" "}
            a pro každé město zabalíme správný počet kusů.
          </p>
          <p>
            Objednáváte <Link href="/tisk/tiskoviny" className="arrow-link"><LinkLabel>vizitky pro celý tým</LinkLabel></Link>?
            {" "}Spočítejte si náklad podle počtu jmen. Stejně vám rozdělíme i <Link href="/tisk/pos-materialy" className="arrow-link"><LinkLabel>stojánky a wobblery pro prodejny</LinkLabel></Link>.
          </p>
        </div>
        <Directory
          cols={2}
          items={[
            { title: "Tisk", text: "Bannery, samolepky, plakáty, roll-upy i firemní tiskoviny.", href: "/tisk", cta: "Prohlédnout tisk" },
            { title: "Polepy", text: "Auta a dodávky u nás, výlohy a interiéry u vás.", href: "/polepy", cta: "Prohlédnout polepy" },
            { title: "Reklama", text: "Cedule, světelná reklama a 3D loga včetně montáže.", href: "/reklama", cta: "Prohlédnout reklamu" },
            { title: "Potisk textilu", text: "Firemní trička, mikiny a tašky s logem dodáme po celém kraji. Náhled schválíte online.", href: "/reklama/reklamni-textil", cta: "Vybrat textil k potisku" },
          ]}
        />
      </section>

      <section className="section--tight container">
        <Band
          eyebrow="Nejčastější směr"
          title="Nejčastěji jezdíme do Ostravy."
          text="Návrh schválíte na dálku. Tiskoviny vám dovezeme a na montáž reklamy domluvíme termín."
          cta={{ label: "Tiskárna pro Ostravu", href: "/tiskarna-ostrava" }}
        />
      </section>

      <section className="section section--rule container">
        <SectionHead eyebrow="Časté dotazy" title="Než pošlete poptávku z kraje" />
        <Accordion items={krajFaq} />
      </section>

      <FinalCta
        title="Vyrábíme v Opavě. Fungujeme po celém kraji."
        text="Napište, co potřebujete a odkud jste — vrátíme nabídku s termínem i dopravou."
        cta={{ label: "Poslat poptávku", href: INQUIRY_URL }}
        secondary={{ label: "Prohlédnout realizace", href: "/realizace" }}
      />

      {/* Structured data: Service (celý kraj) + FAQ */}
      <JsonLd
        data={serviceSchema({
          name: "Tisk, polepy a reklama — Moravskoslezský kraj",
          description:
            "Tisk a reklamní výroba pro firmy z Moravskoslezského kraje. Auta a dodávky polepíme v Opavě, výlohy a interiéry přímo u vás.",
          url: `${SITE_URL}/moravskoslezsky-kraj`,
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: krajFaq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
