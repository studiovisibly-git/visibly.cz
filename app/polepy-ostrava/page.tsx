import { Hero } from "@/components/Hero";
import { Accordion } from "@/components/Accordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Band, Directory, FinalCta, Process, ProofStrip, SectionHead } from "@/components/Sections";
import { ostravaAreaServed, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { poptavkaUrl } from "@/lib/poptavka";

export const metadata = buildMetadata({
  title: "Polepy Ostrava — auta, dodávky, výlohy | Visibly",
  description:
    "Auta a dodávky pro firmy z Ostravy polepíme v dílně v Opavě. Porovnejte ceny a dobu polepu. Na výlohy a interiéry přijedeme přímo do Ostravy.",
  path: "/polepy-ostrava",
});

const polepyFaq = [
  {
    q: "Kde probíhá polep auta?",
    a: "V kryté dílně v Opavě. Na logo a kontakt obvykle stačí několik hodin, na částečný polep jeden den. U celopolepu dodávky počítejte se dvěma až třemi dny.",
  },
  {
    q: "Musím kvůli návrhu jezdit z Ostravy do Opavy?",
    a: "Návrh připravíme na fotkách vašeho auta. Pošlete oba boky a záď, připište model a rok výroby. Náhled schválíte na dálku a předem si domluvíme přistavení i vyzvednutí vozu.",
  },
  {
    q: "Polepíte výlohu přímo v Ostravě?",
    a: "Ano. Přijedeme na zaměření, grafiku navrhneme a vyrobíme u nás a vrátíme se s hotovou fólií. Aplikace proběhne na místě, obvykle během pár hodin.",
  },
  {
    q: "Zvládnete jednotný polep pro celou flotilu?",
    a: "Ano. U každého modelu upravíme velikost a polohu grafiky podle dveří, oken a lišt. Podle vašich tras domluvíme, které vozy přistavíte do Opavy jako první.",
  },
  {
    q: "Kolik polep auta stojí?",
    a: "Od nižších tisíců za řezané logo na dveře po desítky tisíc za celopolep. Cenu ovlivňuje rozsah, typ fólie a tvar karoserie — pošlete fotku auta a vrátíme konkrétní nabídku.",
  },
];

export default function PolepyOstravaPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Polepy Ostrava", href: "/polepy-ostrava" }]} />

      <Hero
        variant="media"
        eyebrow="Polepy · Ostrava"
        title="Polepy pro Ostravu. Od jednoho auta po flotilu."
        sub="Auta a dodávky polepíme v naší dílně v Opavě. U flotily rozložíme termíny podle vašeho provozu. Na výlohy a interiéry přijedeme za vámi do Ostravy."
        primary={{ label: "Poptat polep", href: poptavkaUrl("polepy-ostrava") }}
        scroll={{ label: "Vybrat polep", href: "#sluzby" }}
        media={{
          label: "Polep firemního vozu",
          variant: "circle",
          src: "/images/realizace-ps-green-polep-optimized.jpg",
          alt: "Bílý pick-up PS GREEN s logem na dveřích a zeleným lesem na boku",
        }}
      />

      <ProofStrip
        items={[
          { title: "Aplikace u vás nebo u nás", text: "Auta v krytém zázemí, výlohy a interiéry na místě v Ostravě." },
          { title: "Vlastní tisk a ploter", text: "Fólie tiskneme a řežeme u sebe — kvalitu neměníme podle subdodávek." },
          { title: "Flotily a série", text: "Jednotný styl pro všechna auta, termíny podle vašeho provozu." },
        ]}
      />

      <section className="section container" id="sluzby">
        <SectionHead
          title="Co pro Ostravu polepujeme"
          text="U aut a dodávek si podle rozsahu polepu porovnejte orientační ceny a čas v dílně."
          indent={1}
        />
        <Directory
          items={[
            { title: "Polepy aut", text: "Od loga na dveřích přes grafiku na boku až po celopolep osobního vozu.", href: "/polepy/polepy-aut#varianty", cta: "Ceny a doba polepu auta" },
            { title: "Polepy dodávek", text: "U jedné dodávky naplánujte odstávku, u flotily postupné předání vozů.", href: "/polepy/polepy-dodavek#varianty", cta: "Ceny a doba polepu dodávky" },
            { title: "Polepy výloh", text: "Skla výlohy a vstupních dveří zaměříme i polepíme přímo u vás v Ostravě.", href: "/polepy/polepy-vyloh#varianty", cta: "Porovnat fólie na výlohu" },
            { title: "Interiérové polepy", text: "Stěny, sklo a navigace v kancelářích a provozovnách.", href: "/polepy/interierove-polepy", cta: "Interiéry" },
          ]}
        />
      </section>

      <section className="section section--rule container">
        <SectionHead
          title="Jak probíhá polep, když jste z Ostravy"
          text="Zadání i náhled vyřešíme na dálku. Výlohu u vás před výrobou zaměříme."
          indent={1}
        />
        <Process
          steps={[
            { title: "Fotka a zadání", text: "Pošlete fotku auta nebo výlohy a představu, co má polep říct." },
            { title: "Návrh na míru", text: "V náhledu uvidíte, kde budou kliky, spáry dveří nebo rámy skel." },
            { title: "Výroba fólií", text: "Tisk, laminace a řez ve vlastní dílně v Opavě." },
            { title: "Aplikace", text: "Vůz přistavíte do Opavy, výlohy a interiéry polepíme u vás v Ostravě." },
          ]}
        />
      </section>

      <section className="section--tight container">
        <Band
          eyebrow="Flotily"
          title="Kolik dodávek můžete uvolnit najednou?"
          text="Pošlete seznam modelů, počet vozů od každého a termíny, kdy se bez nich obejdete. Navrhneme pořadí a čas předání v Opavě."
          cta={{ label: "Probrat polep flotily", href: poptavkaUrl("polepy-dodavek") }}
        />
      </section>

      <section className="section section--rule container">
        <SectionHead eyebrow="Časté dotazy" title="Než objednáte polep v Ostravě" />
        <Accordion items={polepyFaq} />
      </section>

      <FinalCta
        title="Co pro vás polepíme?"
        text="Pošlete fotku auta nebo výlohy — vrátíme návrh řešení s cenou."
        cta={{ label: "Poslat poptávku", href: poptavkaUrl("polepy-ostrava") }}
        secondary={{ label: "Tiskárna pro Ostravu", href: "/tiskarna-ostrava" }}
      />

      {/* Structured data: Service (Ostrava) + FAQ */}
      <JsonLd
        data={serviceSchema({
          name: "Polepy Ostrava — auta, dodávky a výlohy",
          description:
            "Polepy aut a dodávek pro firmy z Ostravy v naší opavské dílně. Výlohy a interiéry polepíme přímo v Ostravě.",
          url: `${SITE_URL}/polepy-ostrava`,
          area: ostravaAreaServed,
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: polepyFaq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
