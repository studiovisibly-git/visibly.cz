import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { SectionHead } from "@/components/Sections";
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
      <nav className="container product-index" aria-label="Na této stránce">
        <Link className="arrow-link" href="#material"><LinkLabel arrow="↓">Materiál</LinkLabel></Link>
        <Link className="arrow-link" href="#uchyceni"><LinkLabel arrow="↓">Uchycení</LinkLabel></Link>
        <Link className="arrow-link" href="#cena"><LinkLabel arrow="↓">Cena</LinkLabel></Link>
        <Link className="arrow-link" href="#realizace"><LinkLabel arrow="↓">Montáž</LinkLabel></Link>
      </nav>

      <MaterialStudy />

      <section className={`container finish-gallery ${hub.handover}`} id="uchyceni" data-pilot-sequence>
        <SectionHead title="Jak banner upevníte?" circleMotion />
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
        <p className="photo-credit">Detaily lemu a tunelu jsou ilustrace vytvořené pomocí AI.</p>
      </section>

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
