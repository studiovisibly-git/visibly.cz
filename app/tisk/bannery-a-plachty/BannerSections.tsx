import { PhotoViews } from "@/components/PhotoViews";
import { PrintPair, ProductIndex } from "@/components/ServiceDetail";
import hub from "@/components/ServiceHub.module.css";
import type { LinkItem } from "@/lib/types";
import { MaterialStudy } from "./MaterialStudy";
import { BannerPrice } from "./BannerPrice";
import "./banner.css";

const finishes = [
  {
    title: "Lem s oky", src: "/images/technologie/vzorek-oko.webp", alt: "Kovové oko v rohu plachty se zesíleným okrajem",
    text: "Na plot nebo do rámu. Svařený lem zpevní okraj plachty. Kovovými oky protáhnete úvazy a banner vypnete.",
  },
  {
    title: "Tunel na tyč", src: "/images/technologie/vzorek-tunel.webp", alt: "Tyč protažená tunelem na okraji banneru",
    text: "Pro zavěšení na tyč. Okraj přehneme a svaříme do tunelu. Napište nám průměr tyče, ať se do něj pohodlně vejde.",
  },
];

export function BannerSections({ quote }: { quote: LinkItem }) {
  return (
    <div className="banner-page">
      <ProductIndex items={[
        { label: "Materiál", href: "#material" },
        { label: "Uchycení", href: "#uchyceni" },
        { label: "Cena", href: "#cena" },
        { label: "Montáž", href: "#realizace" },
      ]} />

      <MaterialStudy />

      <PrintPair id="uchyceni" title="Jak banner upevníte?" items={finishes} />

      <BannerPrice label={quote.label} />

      <section className={hub.caseStudy} id="realizace" aria-labelledby="montaz-title">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" id="montaz-title" data-pilot-enter="heading">Jedenáct metrů na nároží</h2>
          <PhotoViews name="andante" legend="Montáž banneru na hotelu Andante v Praze" initial="drzak"
            views={[
              { id: "drzak", label: "Držák", src: "/images/realizace-andante-drzak-optimized.jpg",
                alt: "Detail kovového držáku na nároží hotelu Andante" },
              { id: "montaz", label: "Montáž", src: "/images/realizace-andante-montaz-optimized.jpg",
                alt: "Lešení pod držákem na fasádě při montáži v centru Prahy" },
              { id: "hotovo", label: "Výsledek", src: "/images/realizace-andante-hero-optimized.jpg",
                alt: "Hotový banner přes několik pater hotelu Andante" },
            ]}
            project={{ href: "/realizace/hotel-andante", label: "Celá realizace" }}
          />
          <div className={hub.caseText} data-pilot-sequence="reading">
            <p data-pilot-enter>Na úzké nároží pražského hotelu Andante jsme navrhli svislý banner. Písmena názvu hotelu vedou mezi okny přes několik pater.</p>
            <p data-pilot-enter>Držák jsme vyrobili na míru fasádě a doplnili ho rameny pro osvětlení. Plachtu jsme zavěsili z lešení za provozu hotelu.</p>
            <dl>
              <div data-pilot-enter>
                <dt>Máte už vlastní držák?</dt>
                <dd>Pošlete rozměr a detail úchytů. Podle nich navrhneme, kam umístit oka nebo jak široký má být tunel.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
