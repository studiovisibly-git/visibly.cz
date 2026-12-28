import Link from "next/link";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import type { LinkItem } from "@/lib/types";
import { InquiryButton } from "./FinalCta";
import { LinkLabel } from "./LinkLabel";
import { PhoneLink } from "./PhoneLink";
import { PosKit } from "./PosKit";
import { PosStudy } from "./PosStudy";
import { SectionHead, WorkCard } from "./Sections";
import { PrintPair, ProductIndex } from "./ServiceDetail";
import hub from "./ServiceHub.module.css";
import print from "./PrintDetailSections.module.css";

export function PosSections({ quote }: { quote: LinkItem }) {
  return (
    <>
      <ProductIndex items={[
        { label: "Vzorky", href: "#ukazka" },
        { label: "Materiál", href: "#material" },
        { label: "Pobočky", href: "#sada" },
        { label: "Dodání", href: "#dodani" },
      ]} />

      <PosStudy />

      <PrintPair id="material" title="Na víkend, nebo na celou sezónu?" square items={[
        {
          title: "Novinka na regálu",
          src: "/images/pos/regal.webp",
          alt: "Kulatý žlutý wobbler KLIK na průhledném pásku před řadou plechovek",
          text: "Na víkendovou ochutnávku stačí lehký kartonový terčík na pružném pásku. Předsadíme ho před hranu police tak, aby z uličky zaujal a zblízka nezakrýval cenu. U chlazeného zboží ověříme, jak na povrchu drží lepidlo.",
          link: { label: "Etikety přímo na výrobek", href: "/tisk/samolepky-a-folie" },
        },
        {
          title: "Směrovka u vchodu",
          src: "/images/pos/plocha.webp",
          alt: "Modrá reklamní stojka s citronem a šipkou k regálu s limonádou KLIK",
          text: "Pro delší kampaň volíme podle místa pevnou desku s přímým UV tiskem. Při výběru podstavce potřebujeme vědět, kolik místa zbývá v uličce a jak často se stojka přesouvá. U opakované akce se vyplatí vyměnitelná grafika.",
          link: { label: "Jak tiskneme na desky", href: "/technologie/uv-tisk-na-desky" },
        },
      ]} />

      <PosKit />

      <section className={`container ${hub.handover}`} id="realizace" data-pilot-sequence="reading">
        <SectionHead title="U pokladny a na cestě k cíli" circleMotion />
        <div className="stagger-gallery">
          <WorkCard circleMotion href="/realizace/bbq-art" eyebrow="BBQ ART BISTRO · Opava"
            title="Pět burgerů na jednu kartičku"
            text="Na věrnostní kartičce přibude po nákupu další burger. Pro obsluhu bistra jsme vytiskli samolepky na fólii a vyřízli je do kruhu, aby šly u pokladny rychle odloupnout."
            media={{ label: "Věrnostní kartička BBQ ART", src: "/images/realizace-bbqart-vernostni-optimized.jpg",
              variant: "square", alt: "Věrnostní kartička BBQ ART s místy pro pět samolepek" }} />
          <WorkCard circleMotion href="/realizace/ribenhouse" eyebrow="Riben House · Praha"
            title="Dvě čísla a dvě šipky"
            text="V apartmánovém domě jsme směrovky umístili tam, kde se cesta rozděluje. Čísla a šipky jsme vytiskli přímo na stříbrný dibond se zaoblenými rohy. Stejný princip využijete u výdeje zboží nebo zkušebních kabinek."
            media={{ label: "Orientační systém Riben House", src: "/images/realizace-ribenhouse-cedulky-optimized.jpg",
              variant: "square", alt: "Stříbrná směrovka k apartmánům 102 a 103 s UV tiskem" }} />
        </div>
      </section>

      <section id="dodani" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead title="Jak dostaneme sady do prodejen?" circleMotion />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>První kus v Opavě</h3>
            <p>Vezměte k nám plné balení výrobku. U prvního displeje spolu ověříme, zda při doplňování nepřekáží bočnice a jestli přední hrana nezakrývá etiketu. Hotovou sérii si tu po domluvě můžete vyzvednout.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>Ostrava a Moravskoslezský kraj</h3>
            <p>Jedna zásilka do skladu v Ostravě, nebo zvlášť do prodejen v Havířově, Krnově a Frýdku-Místku? Podle vašeho seznamu rozdělíme sady, označíme balíky a předem potvrdíme cenu i termín dopravy.</p>
            <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Tisk pro Ostravu</LinkLabel></Link>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Dodání po kraji</LinkLabel></Link>
          </div>
        </div>
        <aside className={`${hub.advice} ${print.partner}`} data-pilot-sequence="reading" data-inquiry-clearance="">
          <div data-pilot-enter>
            <h3>Kdy musí být zboží na pultu?</h3>
            <p>Pošlete datum zahájení akce a čas, který prodejny potřebují na instalaci. Od něj odvodíme termín pro schválení vzorku, tisk i expedici.</p>
            <Link className="arrow-link" href="/tisk/roll-upy"><LinkLabel>Roll-up s nabídkou u vchodu</LinkLabel></Link>
            <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Kompletace pro agentury</LinkLabel></Link>
          </div>
          <div className={hub.actions} data-pilot-enter>
            <InquiryButton {...quote} />
            <PhoneLink className="arrow-link" placement="pos-termin" />
          </div>
        </aside>
      </section>
    </>
  );
}
