import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { signInquiryUrl } from "@/lib/sign-order";
import type { LinkItem, SignDetailPage } from "@/lib/types";
import { SignPhoto } from "./SignPhoto";
import { SignPlanner } from "./SignPlanner";
import { Material } from "./Material";
import { Street } from "./Street";
import s from "./Sign.module.css";

export function SignDetail({ page, crumbs }: { page: SignDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: signInquiryUrl(null) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote}
      aside={<SignPhoto media={page.heroMedia} project={page.signProject} />}>
      <ProductIndex items={[
        { label: "Čitelnost", href: "#citelnost" },
        { label: "Materiály", href: "#materialy" },
        { label: "Cena cedule", href: "#zadani" },
        { label: "Montáž", href: "#montaz" },
      ]} />

      <SignPlanner street={<Street />}>
        <section className={`container ${hub.handover}`} id="materialy">
          <SectionHead title="Co vydrží venku a co patří ke dveřím?" circleMotion />
          <div className={s.boards} data-pilot-sequence="reading">
            <article data-pilot-enter>
              <Material kind="dibond" />
              <h3>Dibond na fasádu</h3>
              <p>Mezi dvěma tenkými vrstvami hliníku je lehké jádro. Deska drží tvar i na větší ploše, proto ji volíme pro dlouhodobé označení provozovny nebo vjezdu do areálu.</p>
              <p>Barvu tiskneme přímo na desku. Když chcete místo obdélníku siluetu loga, vyfrézujeme ji podle obrysu.</p>
            </article>
            <article data-pilot-enter>
              <Material kind="pvc" />
              <h3>PVC na sezónu</h3>
              <p>Na sezónní výdejní místo nebo do prodejny často stačí lehčí a levnější pěněné PVC. Snadno ho vyměníte, až se nabídka změní.</p>
              <p>Venku ho používáme krátkodobě. Na velký plot vystavený větru nejdřív prověříme, kde má deska oporu.</p>
            </article>
            <article data-pilot-enter>
              <Material kind="plexi" />
              <h3>Plexi ke dveřím</h3>
              <p>Chcete nechat vyniknout cihlu nebo dřevo za logem? Na čirém plexiskle zůstane stěna mezi písmeny vidět. Mléčné plexi naopak zklidní pestrý podklad.</p>
              <p>Na distančních úchytech se mezi cedulí a zdí objeví tenká linka stínu.</p>
            </article>
          </div>
          <div className={hub.actions} data-pilot-enter>
            <Link href="/technologie/uv-tisk-na-desky" className="arrow-link"><LinkLabel>Jak tiskneme na desky</LinkLabel></Link>
            <Link href="/pruvodce/jaky-material-na-reklamni-ceduli" className="arrow-link"><LinkLabel>Porovnat materiály</LinkLabel></Link>
          </div>
        </section>

        <section className={hub.caseStudy} id="realizace" data-inquiry-clearance="">
          <div className={`container ${hub.caseGrid}`}>
            <h2 className="h2" data-pilot-enter="heading">Na rozcestí stačí dvě čísla.</h2>
            <figure className={hub.gallery} data-pilot-enter>
              <Media media={{
                src: "/images/realizace-ribenhouse-cedulky-optimized.jpg",
                alt: "Stříbrná směrovka RIBEN HOUSE ukazuje doprava k apartmánu 102 a rovně k apartmánu 103",
                label: "RIBEN HOUSE", variant: "square",
              }} />
              <figcaption className={s.caption}>
                <Link className="arrow-link" href="/realizace/ribenhouse"><LinkLabel>RIBEN HOUSE · Praha</LinkLabel></Link>
              </figcaption>
            </figure>
            <div className={hub.caseText} data-pilot-sequence="reading">
              <p data-pilot-enter>Host s kufrem hledá apartmán 102. Na chodbě pražského RIBEN HOUSE ho šipka pošle doprava. K apartmánu 103 se jde rovně.</p>
              <p data-pilot-enter>Značce jsme nechali jen malou část plochy. Směrovky jsme vyfrézovali ze stříbrného Dibondu, zaoblili rohy a čísla se šipkami vytiskli přímo na desku UV tiskem.</p>
              <Link href="/reklama/orientacni-systemy" className="arrow-link" data-pilot-enter><LinkLabel>Orientační systémy do budov</LinkLabel></Link>
            </div>
          </div>
        </section>
      </SignPlanner>

      <section className={`container ${hub.handover}`} id="montaz">
        <SectionHead title="Od fotky ulice po montáž" circleMotion />
        <div className={hub.places} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Návrh a výroba v Opavě</h3>
            <p>Vyfoťte vchod z místa, odkud vás zákazník poprvé hledá. Druhý snímek udělejte zblízka, ať vidíme povrch i původní otvory. Připište šířku jednoho prvku na fotce, třeba dveří. Podle ní zasadíme návrh do snímku.</p>
            <p>Po schválení rozměru a grafiky desku v Opavě potiskneme, ořízneme a připravíme otvory pro uchycení.</p>
            <Link className="arrow-link" href="/reklama/svetelna-reklama"><LinkLabel>Když má být nápis vidět i večer</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Zaměření a montáž v Ostravě i po kraji</h3>
            <p>Na rušné ulici v Ostravě bývá pod cedulí chodník nebo markýza. U haly zase do prostoru pod nápisem zajíždějí dodávky. Při zaměření ověříme podklad i to, kam se dostaneme s technikou.</p>
            <p>Termín domluvíme podle provozu u vás. Z Opavy vyrážíme na montáže po celém Moravskoslezském kraji.</p>
            <Link href="/reklama-ostrava" className="arrow-link"><LinkLabel>Výroba reklamy pro Ostravu</LinkLabel></Link>
            <Link href="/moravskoslezsky-kraj" className="arrow-link"><LinkLabel>Montáže v Moravskoslezském kraji</LinkLabel></Link>
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
