import Link from "next/link";
import type { LinkItem } from "@/lib/types";
import { InquiryButton } from "./FinalCta";
import { LinkLabel } from "./LinkLabel";
import { PhotoViews } from "./PhotoViews";
import { PrintPair, ProductIndex } from "./ServiceDetail";
import { StickerStudy } from "./StickerStudy";
import hub from "./ServiceHub.module.css";
import styles from "./Stickers.module.css";

const examples = [
  {
    title: "Tištěná samolepka",
    src: "/images/realizace-bbqart-polep-optimized.jpg",
    alt: "Černé logo BBQ Art s bílým lemem vytištěné na stříbrné fólii",
    text: "Pro fotku, barevné logo nebo etiketu. Motiv vytiskneme na fólii a ořízneme do tvaru. Na stříbrné fólii vynikne logo díky bílému lemu.",
    link: { label: "Jak tiskneme na fólie", href: "/technologie/solventni-tisk" },
  },
  {
    title: "Nápis z řezané fólie",
    src: "/images/realizace-witwit-logo-optimized.jpg",
    detail: styles.lettering,
    alt: "Bílá písmena WIT WIT z řezané fólie na černé dodávce",
    text: "Pro jednobarevné logo nebo otevírací dobu. Písmena vyřežeme přímo z barevné fólie. Přenesete je najednou a mezery mezi nimi zůstanou volné.",
    link: { label: "Řezaná grafika bez pozadí", href: "/polepy/rezana-grafika" },
  },
];

export function StickerSections({ quote }: { quote: LinkItem }) {
  return (
    <>
      <ProductIndex items={[
        { label: "Tisk a řez", href: "#varianty" },
        { label: "Rozměry", href: "#serie" },
        { label: "BBQ Art", href: "#realizace" },
        { label: "Montáž", href: "#montaz" },
      ]} />

      <PrintPair id="varianty" title="Kdy tisknout a kdy řezat?" items={examples} square />
      <StickerStudy label={quote.label} />

      <section className={hub.caseStudy} id="realizace" aria-labelledby="body-title">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" id="body-title" data-pilot-enter="heading">Burger za pět koleček</h2>
          <PhotoViews name="bbq" legend="Věrnostní program BBQ Art v Opavě" initial="karta"
            views={[
              { id: "karta", label: "Kartička", src: "/images/realizace-bbqart-vernostni-optimized.jpg",
                alt: "Věrnostní kartička bistra BBQ Art s pěti místy na samolepky" },
              { id: "arch", label: "Arch", src: "/images/realizace-bbqart-samolepky-optimized.jpg",
                alt: "Kulaté věrnostní body po vyříznutí na společném archu" },
            ]}
            project={{ href: "/realizace/bbq-art", label: "Celá realizace" }}
          />
          <div className={hub.caseText} data-pilot-sequence="reading">
            <p data-pilot-enter>V opavském bistru BBQ Art sbírají hosté místo razítek samolepky. Když zaplní všech pět políček na kartičce, mají burger zdarma.</p>
            <p data-pilot-enter>Navrhli jsme kartičku i barevné varianty bodů. Každé kolečko jsme vyřízli přesně na velikost políčka. Podklad zůstal vcelku, takže obsluha může body z archu odlepovat po jednom.</p>
            <div className={hub.actions} data-pilot-enter>
              <Link href="/technologie/rezaci-ploter" className="arrow-link"><LinkLabel>Jak řežeme po obrysu</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <aside className={`container ${hub.advice}`} id="montaz" data-pilot-sequence="reading">
        <p data-pilot-enter>Budete lepit sami? Dodáme vám samolepky na archu nebo nápis na přenosové fólii. Pokud chcete i montáž, vyberte si polep výlohy nebo auta.</p>
        <div className={hub.actions} data-pilot-enter>
          <InquiryButton {...quote} />
          <Link className="arrow-link" href="/polepy/polepy-vyloh"><LinkLabel>Polepy výloh</LinkLabel></Link>
          <Link className="arrow-link" href="/polepy/polepy-aut"><LinkLabel>Polepy aut</LinkLabel></Link>
        </div>
      </aside>
    </>
  );
}
