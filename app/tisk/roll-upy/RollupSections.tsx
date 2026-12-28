import Image from "next/image";
import Link from "next/link";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { ProductIndex } from "@/components/ServiceDetail";
import { SectionHead, WorkCard } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import type { LinkItem } from "@/lib/types";
import { ReadingTest } from "./ReadingTest";
import { RollupPlanner } from "./RollupPlanner";
import s from "./Rollup.module.css";

export function RollupSections({ quote }: { quote: LinkItem }) {
  return (
    <>
      <ProductIndex items={[
        { label: "Výběr sestavy", href: "#vyber" },
        { label: "Zkouška čitelnosti", href: "#citelnost" },
        { label: "Výměna grafiky", href: "#kazeta" },
        { label: "Realizace", href: "#realizace" },
        { label: "Cena a dodání", href: "#dodani" },
      ]} />

      <RollupPlanner />
      <ReadingTest />

      <section id="kazeta" className={hub.caseStudy} data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Nová kampaň ve staré kazetě?</h2>
          <figure className={s.closeup} data-pilot-enter>
            <Image src="/images/rollupy/kazeta.webp" alt="Pás s motivem lesa vede úzkou štěrbinou do hliníkové základny s otočnou nožkou"
              width={1254} height={1254} sizes="(max-width: 800px) 94vw, (max-width: 1440px) 44vw, 636px" />
            <figcaption>Detail kazety a výklopné nožky. Měřte šířku samotného tisku.</figcaption>
          </figure>
          <div className={hub.caseText}>
            <p data-pilot-enter>Vytáhněte pás a pusťte ho pomalu zpátky. Stáčí se k jedné straně, nebo se na kraji mačká? Ukažte nám to na krátkém videu. Kazetu nemusíte rozebírat.</p>
            <p data-pilot-enter>V Opavě zkontrolujeme navíjení, lištu i tyč. Když je vše v pořádku, na našem Epsonu vytiskneme nový motiv, osadíme ho a vyzkoušíme celý stojan.</p>
            <p data-pilot-enter>Bude stát před oknem? Doporučíme neprůsvitný materiál s krycí vrstvou, aby za světlými místy na fotografii neprosvítala podpěrná tyč.</p>
            <Link href="/technologie/solventni-tisk" className="arrow-link" data-pilot-enter><LinkLabel>Jak tiskneme z role v Opavě</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section id="realizace" className={`container ${hub.handover}`} data-inquiry-clearance="" data-pilot-sequence="reading">
        <SectionHead title="Co je vidět z ulice a co až zblízka?" circleMotion />
        <div className={`stagger-gallery ${s.work}`}>
          <WorkCard circleMotion href="/realizace/hotel-andante" eyebrow="Hotel Andante · Praha" title="Jméno přes několik pater"
            media={{ label: "Fasádní banner hotelu", src: "/images/realizace-andante-hero-optimized.jpg",
              variant: "square", alt: "Jedenáctimetrový svislý banner hotelu Andante na fasádě v Praze" }}
            text="Na jedenáctimetrový banner jsme dali název hotelu na výšku. Jemný podpis čeká na hosty až na skle vstupních dveří. Stejně vybíráme, co na roll-upu musí být vidět už od vchodu." />
          <WorkCard circleMotion href="/realizace/ps-green" eyebrow="PS GREEN · Opava" title="Stejná značka do ruky i na záda"
            media={{ label: "Tiskoviny a oblečení PS GREEN", src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg",
              variant: "square", alt: "Zelená a bílá trička s potiskem PS GREEN vedle firemních tiskovin" }}
            text="Pro opavský tým jsme potiskli oblečení a vytiskli firemní tiskoviny. Na veletrhu funguje podobná dvojice. Značku poznáte na dálku, kontakt si odnesete na vizitce." />
        </div>
      </section>

      <section id="dodani" className={`container ${hub.handover}`} data-inquiry-clearance="" data-pilot-sequence="reading">
        <SectionHead title="Co zahrnuje cena roll-upu?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Jedna sestava k vyzvednutí v Opavě</h3>
            <p>U roll-upu 85 × 200 cm k recepci počítáme jednu kazetu, jeden potištěný pás, sestavení a tašku. Máte vlastní stojan? Porovnáme s vámi cenu výměny grafiky a nového kompletu.</p>
            <p>Na jednu konferenci obvykle stačí lehká konstrukce. Pokud každý týden stavíte stánek jinde, vybereme odolnější základnu pro časté převážení.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
            <Link href="/tisk/pos-materialy" className="arrow-link"><LinkLabel>Stojánky na prezentační pult</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Roll-upy pro Ostravu a Moravskoslezský kraj</h3>
            <p>Na veletrh v Ostravě potřebujete dva oboustranné stojany? Do nabídky dáme dvě konstrukce a čtyři tisky. Připište, jestli se motiv opakuje, nebo máme připravit různé směrovky.</p>
            <p>Stavíte stánek den před zahájením? Napište, kdy tým vyráží. Podle toho domluvíme předání v Opavě nebo dodání na adresu. Pro více poboček v kraji stačí seznam míst a počty kusů.</p>
            <Link href="/tiskarna-ostrava" className="arrow-link"><LinkLabel>Jak doručíme tisk do Ostravy</LinkLabel></Link>
            <Link href="/moravskoslezsky-kraj" className="arrow-link"><LinkLabel>Rozdělit zakázku po kraji</LinkLabel></Link>
          </div>
        </div>
        <aside className={`${hub.advice} ${s.booth}`} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Co si lidé odnesou od stánku?</h3>
            <p>Na roll-up dáme pozvánku, program vytiskneme na leták. Značku můžeme přenést i na láhev nebo zápisník.</p>
            <div className={s.actions}>
              <Link href="/tisk/letaky" className="arrow-link"><LinkLabel>Tisk letáků</LinkLabel></Link>
              <Link href="/reklama/reklamni-predmety" className="arrow-link"><LinkLabel>Dárky s logem</LinkLabel></Link>
            </div>
          </div>
          <div data-pilot-enter data-inline-inquiry=""><InquiryButton {...quote} /></div>
        </aside>
      </section>
    </>
  );
}
