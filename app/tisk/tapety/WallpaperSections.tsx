import Image from "next/image";
import Link from "next/link";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { ProductIndex } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import type { LinkItem } from "@/lib/types";
import { WallpaperPlanner } from "./Wallpaper";
import s from "./Wallpaper.module.css";

function MeasuringWall() {
  return (
    <figure className={s.plan} data-pilot-enter>
      <svg viewBox="0 0 530 370" fill="none" stroke="currentColor" strokeWidth="1.5" role="img"
        aria-label="Příklad stěny 400 krát 260 centimetrů se dveřmi 90 krát 200 centimetrů a zásuvkou 60 centimetrů od levého okraje">
        <defs>
          <pattern id="ramecek" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <path d="M0 0V6" opacity=".42" />
          </pattern>
        </defs>
        <rect x="76" y="52" width="400" height="260" fill="var(--paper)" />
        <path d="M349 312V105h104v207Z" fill="url(#ramecek)" />
        <path d="M356 312V112h90v200M76 302h273m104 0h23" />
        <path d="M365 203h13" strokeWidth="3" strokeLinecap="round" />
        <path d="M365 208v3M128 275h16v16h-16zM315 196h12v14h-12z" />
        <circle cx="136" cy="283" r="4.5" />
        <g className={s.rulers} strokeWidth="1.2">
          <path pathLength="1" d="M76 44V16M476 44V16M76 30H236m80 0h160M70 36l12-12M470 36l12-12" />
          <path pathLength="1" d="M66 52H38m28 260H38M50 52v93m0 74v93M44 58l12-12M44 318l12-12" />
          <path pathLength="1" d="M76 320v30m60-55v55M76 337h60m-66 6 12-12m48 12 12-12M356 320v30m90-30v30M356 337h90m-96 6 12-12m78 12 12-12" />
        </g>
        <g stroke="none" fill="currentColor" textAnchor="middle" fontSize="18" fontWeight="600">
          <text x="276" y="36">400 cm</text>
          <text transform="translate(56 182) rotate(-90)">260 cm</text>
          <text x="106" y="365">60 cm</text>
          <text x="401" y="365">90 cm</text>
        </g>
      </svg>
      <figcaption>Příklad zaměření · 400 × 260 cm včetně dveří</figcaption>
    </figure>
  );
}

export function WallpaperSections({ quote }: { quote: LinkItem }) {
  return (
    <>
      <ProductIndex items={[
        { label: "Jak měřit", href: "#zamereni" },
        { label: "Náhled tapety", href: "#navrh" },
        { label: "Materiál a lepení", href: "#lepeni-tapety" },
        { label: "Cena podle plochy", href: "#cena" },
        { label: "Časté dotazy", href: "#otazky" },
      ]} />

      <section id="zamereni" className={hub.caseStudy} data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Jak změřit stěnu na tapetu?</h2>
          <MeasuringWall />
          <div className={hub.caseText}>
            <p data-pilot-enter>Změřte šířku nahoře, uprostřed i u podlahy. Výšku vezměte vlevo, uprostřed a vpravo. Do náhledu zadejte vždy největší rozměr v centimetrech.</p>
            <p data-pilot-enter>Vyfoťte celou stěnu zpředu. Do fotky připište rozměry dveří a oken i to, jak daleko jsou od kraje a podlahy. Stejně vyznačte zásuvky a vypínače. Otvory z plochy neodečítejte.</p>
            <div data-pilot-enter><InquiryButton href={quote.href} label="Nacenit tapetu na mou stěnu" /></div>
          </div>
        </div>
      </section>

      <section id="navrh" className={`container ${hub.handover}`} aria-labelledby="vyrez" data-pilot-sequence="reading">
        <h2 id="vyrez" className={`h2 ${s.title}`} data-pilot-enter="heading">Jak motiv sedne na vaši stěnu?</h2>
        <WallpaperPlanner />
      </section>

      <section id="lepeni-tapety" className={hub.caseStudy} data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid} ${s.material}`}>
          <h2 className="h2" data-pilot-enter="heading">Vliesová, nebo samolepicí?</h2>
          <figure className={s.photo} data-pilot-enter>
            <Image src="/images/tapety/detail.webp" width={1536} height={1024} sizes="(max-width: 800px) 94vw, 46vw"
              alt="Světlé květy na tmavě zelené tapetě, u okraje je vidět rub pruhu" />
            <figcaption>Návrh květinové tapety · detail tisku</figcaption>
          </figure>
          <div className={hub.caseText}>
            <p data-pilot-enter>Na malovanou zeď v pokoji nebo v zasedačce obvykle doporučíme vliesovou tapetu. Drobné nerovnosti schová. Na hladké, pevné ploše za recepcí můžeme vyzkoušet i samolepicí variantu.</p>
            <p data-pilot-enter>Přejeďte po zdi dlaní. Zůstal na ní prach nebo barva? Před lepením bude potřeba podklad zpevnit. Na hrubou omítku se hodí nejdřív zkouška na malém místě. Stěna musí být suchá, čistá a bez mastnoty.</p>
            <p data-pilot-enter>Před tiskem ukážeme, kde se pruhy potkají. Při lepení si srovnáme první pruh do svislice a na dalších hlídáme návaznost kresby. Otvory dořízneme na místě.</p>
            <Link href="/polepy/interierove-polepy" className="arrow-link" data-pilot-enter><LinkLabel>Jak vyřešit skleněnou příčku</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section id="cena" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Co rozhoduje o ceně tapety?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>400 × 260 cm je 10,4 m²</h3>
            <p>Na takové stěně mohou vedle sebe ležet čtyři metrové pruhy. I nad dveřmi potřebujeme navázat stejnou část obrazu. Proto počítáme celou plochu, materiál a rezervu na ořez.</p>
            <Link href="#navrh" className="arrow-link"><LinkLabel arrow="↑">Spočítat plochu mé stěny</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Samotný tisk nebo i lepení</h3>
            <p>K rozměrům přidejte fotku celé stěny, detail podkladu a odkaz na motiv, pokud ho máte. V Opavě vám připravíme očíslované pruhy s návodem. Pro montáž v Ostravě nebo jinde po kraji připište město a termín, kdy se do místnosti dostaneme.</p>
            <Link href="/technologie/solventni-tisk" className="arrow-link"><LinkLabel>Jak v Opavě tiskneme z role</LinkLabel></Link>
          </div>
        </div>
      </section>
    </>
  );
}
