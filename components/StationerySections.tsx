import Link from "next/link";
import { flyerOrder } from "@/lib/flyer-order";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import { stationeryExamples } from "@/lib/stationery-order";
import type { LinkItem } from "@/lib/types";
import { CardStudy } from "./CardStudy";
import { InquiryButton } from "./FinalCta";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { PhoneLink } from "./PhoneLink";
import { SectionHead } from "./Sections";
import { PrintPair, ProductIndex } from "./ServiceDetail";
import hub from "./ServiceHub.module.css";
import print from "./PrintDetailSections.module.css";
import styles from "./Stationery.module.css";

const leaflet = flyerOrder("297", "210", "500", "", "matny", "2", "z");

export function StationerySections({ quote }: { quote: LinkItem }) {
  const { brozury, poukazy } = stationeryExamples;
  return (
    <div className={styles.stationery}>
      <ProductIndex items={[
        { label: "Vizitky", href: "#vizitky" },
        { label: "Brožury", href: "#brozury" },
        { label: "Poukazy", href: "#poukazy" },
        { label: "Letáky", href: "#letaky" },
      ]} />

      <CardStudy />

      <PrintPair id="nabidka" title="Brožury a poukazy pro hosty" square items={[
        {
          id: "brozury",
          title: "Brožura na celý víkend",
          src: "/images/tiskoviny/brozura.webp",
          alt: "Ukázková brožura hotelu LUNO s oranžovou obálkou a otevřenou dvoustranou",
          text: "Kam dát mapu s tipy na výlety? Doprostřed brožury, kde může trasa plynule přejít přes přehyb na druhou stranu. Pro ukázkový hotel LUNO jsme zvolili formát A5, 16 stran včetně obálky, matnou křídu a vazbu V1 se dvěma skobkami ve hřbetu.",
          link: { label: `Upravit poptávku na ${brozury.pocet} brožur`, href: brozury.href },
        },
        {
          id: "poukazy",
          title: "Dárkový poukaz na pobyt",
          src: "/images/tiskoviny/poukaz.webp",
          alt: "Ukázka zeleného dárkového poukazu LUNO zasunutého do krémové obálky",
          text: "Jméno hosta a platnost dopíše recepční až při prodeji. Proto bychom vybrali pevný nenatíraný papír. Poukaz o rozměru 210 × 99 mm potiskneme z jedné strany a ořízneme tak, aby se vešel do obálky DL.",
          link: { label: `Upravit poptávku na ${poukazy.pocet} poukazů`, href: poukazy.href },
        },
      ]} />

      <section id="letaky" className={`container ${hub.caseStudy} ${hub.caseGrid}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading">Skládané letáky do stojánku</h2>
        <Link className={hub.gallery} href="/realizace/witwit" data-pilot-enter>
          <Media media={{
            src: "/images/realizace-witwit-letaky-optimized.jpg", variant: "square",
            label: "Letáky pro WIT WIT", alt: "Skládané letáky s ceníkem prádelny WIT WIT pro hotely",
          }} sizes="(max-width: 800px) 92vw, 48vw" parallax={false} />
        </Link>
        <div className={hub.caseText}>
          <p data-pilot-enter>Prádelně WIT WIT jsme na letáku pro hotely spojili fotky z provozu s ceníkem. Když se změní ceny, může prádelna nechat přetisknout jen leták a dál používat stejné vizitky.</p>
          <p data-pilot-enter>Do úzkého stojánku se hodí třeba oboustranná A4 na matné křídě. Po dvou přehybech do harmoniky měří 99 × 210 mm. V ukázce si můžete změnit formát, papír i počet kusů.</p>
          <div className={hub.actions} data-pilot-enter>
            <Link className="arrow-link" href="/tisk/letaky"><LinkLabel>Vyzkoušet skládání letáků</LinkLabel></Link>
            {leaflet && <Link className="arrow-link" href={leaflet.href} prefetch={false}><LinkLabel>Upravit poptávku na 500 letáků</LinkLabel></Link>}
          </div>
        </div>
      </section>

      <PrintPair id="realizace" title="Tiskoviny pro firmy z Opavy" square linkPhotos items={[
        {
          title: "Vizitky pro PS GREEN",
          src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg",
          alt: "Vizitky a firemní tiskoviny PS GREEN vedle zeleného a bílého trička",
          text: "Na autě poznáte PS GREEN podle siluety lesa. Na vizitce jsme dali nejvíc místa kontaktu. S ostatními tiskovinami ji spojují drobné červené stromky z loga.",
          link: { label: "Od vizitky po firemní auto", href: "/realizace/ps-green" },
        },
        {
          title: "Poukazy pro BBQ ART BISTRO",
          src: "/images/realizace-bbqart-poukazka-optimized.jpg",
          alt: "Černý potisk na stříbrném papíru dárkového poukazu BBQ ART BISTRO",
          text: "Jak dostat zrcadlový povrch food trucku na papír? Vybrali jsme stříbrný arch a tiskli jen černou. Všude, kde jsme papír nechali volný, se poukaz při naklonění rozzáří.",
          link: { label: "Celá zakázka pro BBQ ART", href: "/realizace/bbq-art" },
        },
      ]} />

      <section id="dodani" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Jedna objednávka pro víc poboček" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Výběr papíru a odběr v Opavě</h3>
            <p>Máte poslední vizitku z původní série? Vezměte ji s sebou. Porovnáme tloušťku papíru, povrch i odstín. Po domluvě si tu vyzvednete i hotové tiskoviny.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>Ostrava a Moravskoslezský kraj</h3>
            <p>Vizitky pro obchodníky do Ostravy, brožury na recepci do Frýdku-Místku a poukazy do Krnova? Pošlete rozpis podle adres. Náhledy schválíte online, cenu a termín dodání potvrdíme před tiskem.</p>
            <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Tisk pro Ostravu</LinkLabel></Link>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Dodání po kraji</LinkLabel></Link>
          </div>
        </div>
        <aside className={`${hub.advice} ${print.partner}`} data-pilot-sequence="reading" data-inquiry-clearance="">
          <div data-pilot-enter>
            <h3>Kolik vizitek pro každého?</h3>
            <p>Obchodník potřebuje 500 vizitek, nový kolega zatím jen 50? Pošlete tabulku se jmény, funkcemi, kontakty a počty. Před tiskem zkontrolujeme spadávku, umístění laku i to, jestli se do návrhu vejde nejdelší jméno. Ke schválení dostanete náhled každé verze.</p>
          </div>
          <div className={hub.actions} data-pilot-enter>
            <InquiryButton {...quote} />
            <PhoneLink className="arrow-link" placement="tiskoviny-tym" />
          </div>
        </aside>
      </section>
    </div>
  );
}
