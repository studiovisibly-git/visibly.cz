import Link from "next/link";
import { MAPS_URL, ADDRESS_FULL } from "@/lib/site";
import type { LinkItem } from "@/lib/types";
import { InquiryButton } from "./FinalCta";
import { LinkLabel } from "./LinkLabel";
import { PhoneLink } from "./PhoneLink";
import { PosterStudy } from "./PosterStudy";
import { SectionHead } from "./Sections";
import { PrintPair, ProductIndex } from "./ServiceDetail";
import hub from "./ServiceHub.module.css";
import print from "./PrintDetailSections.module.css";
import styles from "./Posters.module.css";

export function PosterSections({ quote }: { quote: LinkItem }) {
  return (
    <div className={styles.posters}>
      <ProductIndex items={[
        { label: "Papír", href: "#papir" },
        { label: "Formáty", href: "#formaty" },
        { label: "Cena", href: "#cena" },
        { label: "Dodání", href: "#dodani" },
      ]} />

      <PosterStudy label={quote.label} />

      <PrintPair id="cena" title="Jak se mění cena za kus?" square items={[
        {
          title: "1 plakát A2 na matném papíru",
          src: "/images/plakaty/ram.webp",
          alt: "Jeden modrý plakát Jazz Ostrava v černém rámu na zdi kavárny",
          text: "Chcete si po koncertě pověsit plakát doma? Rádi vám vytiskneme jediný kus. Jeho cena zahrnuje kontrolu dat, přípravu stroje, papír, tisk a ořez.",
        },
        {
          title: "100 plakátů A2 na stejném papíru",
          src: "/images/plakaty/serie.webp",
          alt: "Stohy oranžových a modrých plakátů pro dvě města",
          text: "Stejný motiv připravíme k tisku jednou. Když ho vytiskneme stokrát, na každý plakát připadne jen setina ceny přípravy. U více verzí nám napište počty pro každou zvlášť.",
        },
      ]} />
      <div className={`container ${styles.pricing}`} data-inquiry-clearance="" data-pilot-sequence="reading">
        <p data-pilot-enter>Váháte mezi dvěma náklady? V nabídce uvidíte u obou cenu za kus i celkem.</p>
        <div className={hub.actions} data-pilot-enter>
          <InquiryButton {...quote} />
          <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Partnerský tisk pro agentury</LinkLabel></Link>
        </div>
      </div>

      <section id="dodani" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Kdy a kde mají plakáty viset?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Osobní odběr v Opavě</h3>
            <p>Chcete si papír před tiskem osahat? Zastavte se po domluvě v naší tiskárně. Ukážeme vám vzorky a na stejné adrese si pak můžete vyzvednout hotové plakáty.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>Dodání do Ostravy i po kraji</h3>
            <p>Plakáty pro Ostravu, Krnov nebo Frýdek-Místek vyřídíte i na dálku. Pošlete nám adresu a počet kusů pro každé místo. Náhled schválíte online a dopravu vám naceníme předem.</p>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Kam v Moravskoslezském kraji jezdíme</LinkLabel></Link>
            <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Jak dodáváme tisk do Ostravy</LinkLabel></Link>
          </div>
        </div>
        <aside className={`${hub.advice} ${print.partner}`} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Výlep v pondělí, koncert v pátek?</h3>
            <p>Napište nám už teď, kdy výlepová služba plakáty přebírá. Podle toho vám řekneme, do kdy potřebujeme schválenou grafiku. Pokud termín hoří, zavolejte.</p>
          </div>
          <div className={hub.actions} data-pilot-enter>
            <PhoneLink className="arrow-link" placement="plakaty-termin" />
          </div>
        </aside>
      </section>
    </div>
  );
}
