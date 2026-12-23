import Link from "next/link";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import type { LinkItem } from "@/lib/types";
import { InquiryButton } from "./FinalCta";
import { FlyerStudy } from "./FlyerStudy";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { PhoneLink } from "./PhoneLink";
import { SectionHead } from "./Sections";
import { PrintPair, ProductIndex } from "./ServiceDetail";
import hub from "./ServiceHub.module.css";
import print from "./PrintDetailSections.module.css";
import styles from "./Flyers.module.css";

export function FlyerSections({ quote }: { quote: LinkItem }) {
  return (
    <div className={styles.flyers}>
      <ProductIndex items={[
        { label: "Skládání", href: "#skladani" },
        { label: "Papír", href: "#papir" },
        { label: "Cena", href: "#cena" },
        { label: "Dodání", href: "#dodani" },
      ]} />

      <FlyerStudy label={quote.label} />

      <PrintPair id="cena" title="Kdy se vyplatí tisknout víc?" square items={[
        {
          title: "50 pozvánek do ruky",
          src: "/images/letaky/ruka.webp",
          alt: "Ruka drží malou růžovou pozvánku na trhy v Opavě",
          text: "Zvete stálé zákazníky na sobotní trh? Na A6 stačí datum, místo a jedna fotka. U malé série se na ceně za kus víc projeví příprava tisku. I tak může vyjít levněji vytisknout jen tolik pozvánek, kolik do soboty rozdáte.",
        },
        {
          title: "5 000 letáků pro dvě města",
          src: "/images/letaky/serie.webp",
          alt: "Oddělené balíčky žlutých a růžových letáků pro Ostravu a Opavu",
          text: "Na líci stejná nabídka, na rubu jiná mapa. Napište nám třeba 2 000 kusů pro Opavu a 3 000 pro Ostravu. V ceně zohledníme dvě verze grafiky a rozdělení do balíků. U velké série se vyplatí porovnat i cenu dvou papírů.",
        },
      ]} />
      <div className={`container ${styles.pricing}`} data-pilot-sequence="reading" data-inquiry-clearance="">
        <p data-pilot-enter>Vybíráte mezi 500 a 1 000 kusy stejného letáku? U obou množství vám spočítáme cenu za kus i za celou sérii.</p>
        <div className={hub.actions} data-pilot-enter>
          <InquiryButton {...quote} />
          <a className="arrow-link" href="#zadani"><LinkLabel arrow="↑">Porovnat dvě množství</LinkLabel></a>
        </div>
      </div>

      <section id="realizace" className={`container ${hub.caseStudy} ${hub.caseGrid}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading">Skládaný leták pro hotely</h2>
        <Link className={hub.gallery} href="/realizace/witwit" data-pilot-enter>
          <Media media={{
            src: "/images/realizace-witwit-letaky-optimized.jpg", variant: "square",
            label: "Letáky WIT WIT", alt: "Vytištěný leták prádelny WIT WIT s fotkami prádelny a ceníkem",
          }} sizes="(max-width: 800px) 92vw, 48vw" parallax={false} />
        </Link>
        <div className={hub.caseText}>
          <p data-pilot-enter>Kolik stojí vyprat povlečení a kam zavolat pro svoz? Na recepci potřebují obě odpovědi najít během pár vteřin.</p>
          <p data-pilot-enter>Pro pražskou prádelnu WIT WIT jsme navrhli a vytiskli skládaný leták pro hotely a apartmány. Vedle fotek z provozu jsme vysázeli ceník po jednotlivých kusech prádla. Kontakt na svoz najdete hned pod ním.</p>
          <div className={hub.actions} data-pilot-enter>
            <Link className="arrow-link" href="/realizace/witwit"><LinkLabel>Od letáku po dodávku WIT WIT</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section id="dodani" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Kam letáky doručíme?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Osobní odběr v Opavě</h3>
            <p>Máte v prodejně stojánek? Vezměte ho s sebou nebo nám pošlete jeho vnitřní rozměry. V Opavě s vámi vybereme formát i papír. Na stejné adrese si po domluvě vyzvednete hotové letáky.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>Ostrava a Moravskoslezský kraj</h3>
            <p>První balík na recepci v Ostravě, druhý na pobočku v Krnově a zbytek do Frýdku-Místku? Pošlete adresy a počty. Náhled schválíte online, termín a cenu dopravy vám potvrdíme předem.</p>
            <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Dodání do Ostravy</LinkLabel></Link>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Kam v kraji jezdíme</LinkLabel></Link>
          </div>
        </div>
        <aside className={`${hub.advice} ${print.partner}`} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Kdy začíná roznos?</h3>
            <p>Pokud máte domluvenou distribuci, zjistěte si čas předání a počet kusů v jednom balíku. Podle toho naplánujeme výrobu. U těsného termínu nám raději zavolejte.</p>
          </div>
          <div className={hub.actions} data-pilot-enter>
            <PhoneLink className="arrow-link" placement="letaky-termin" />
            <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Tisk pro agentury</LinkLabel></Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
