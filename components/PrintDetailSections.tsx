import Link from "next/link";
import { SectionHead, WorkCard } from "./Sections";
import { InquiryButton } from "./FinalCta";
import { LinkLabel } from "./LinkLabel";
import { ProductChoices } from "./ServiceDetail";
import { SizeStudy } from "./SizeStudy";
import { poptavkaUrl } from "@/lib/poptavka";
import hub from "./ServiceHub.module.css";
import type { LinkItem } from "@/lib/types";
import styles from "./PrintDetailSections.module.css";

const products = [
  { label: "Plachty", note: "Na plot nebo fasádu", href: "/tisk/bannery-a-plachty",
    src: "/images/realizace-andante-hero-optimized.jpg", alt: "Svislý banner na fasádě hotelu" },
  { label: "Fólie", note: "Na sklo výlohy i na auto", href: "/tisk/samolepky-a-folie",
    src: "/images/realizace-reformlab-polep-optimized.jpg", alt: "Tištěná fotografie na výloze studia ReformLab" },
  { label: "Plakáty", note: "Do rámu i na výlep", href: "/tisk/plakaty",
    src: "/images/visibly-service-fotoobrazy-optimized.jpg", alt: "Ukázka grafiky zarámované na stěně" },
  { label: "Cedule", note: "Na zeď nebo ke vchodu", href: "/reklama/reklamni-cedule",
    src: "/images/realizace-ribenhouse-cedulky-optimized.jpg", alt: "Čísla apartmánů vytištěná přímo na dibondu" },
];

export function LargeFormatSections({ quote }: { quote: LinkItem }) {
  return (
    <>
      <ProductChoices title="Co chcete vytisknout?" items={products}
        extra={{ label: "Tisk pro billboardy a citylighty", href: "/tisk/billboardy-a-citylighty" }} />

      <SizeStudy />

      <section className={`container ${hub.handover}`} id="realizace">
        <SectionHead circleMotion title="Zblízka i přes ulici" />
        <div className="stagger-gallery">
          <WorkCard circleMotion href="/realizace/rezani-betonu" eyebrow="Řezání betonu · Opava"
            title="Cedule u vchodu"
            text="Na betonové stěně vynikne černá deska s bílým písmem. Stejnou značku jsme pro opavskou firmu přenesli i na banner u silnice."
            media={{ label: "Řezání betonu", src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
              variant: "square", alt: "Černá cedule Řezání betonu na distančních úchytech na betonové zdi" }} />
          <WorkCard circleMotion href="/realizace/hotel-andante" eyebrow="Hotel Andante · Praha"
            title="Jedenáct metrů na nároží"
            text="Na úzký roh domu jsme navrhli svislý banner. Vyrobili jsme i držák na míru a plachtu zavěsili za provozu hotelu."
            media={{ label: "Hotel Andante", src: "/images/realizace-andante-hero-optimized.jpg",
              variant: "square", alt: "Hnědá reklamní plachta Hotelu Andante přes několik pater domu v Praze" }} />
        </div>
      </section>

      <section className={`container ${hub.handover}`} id="cena">
        <SectionHead circleMotion title="Kolik stojí velkoplošný tisk?" />
        <div className={hub.places} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Od plochy k hotovému kusu</h3>
            <p>U plachty 4 × 2 m na plot počítáme 8 m² tisku, 12 metrů zpevněného lemu a kovová oka. U stejného motivu na výloze naceníme fólii, ořez a nalepení.</p>
            <Link className="arrow-link" href="/tisk/bannery-a-plachty#uchyceni"><LinkLabel>Jak vybrat uchycení plachty</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Vyzvednutí, doprava a montáž</h3>
            <p>Tisk si vyzvednete v Opavě na Komárovské 2662/2. Dovezeme ho i do Ostravy a dalších měst v Moravskoslezském kraji. Grafiku, dopravu a montáž naceníme zvlášť.</p>
            <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Jak dodáváme tisk do Ostravy</LinkLabel></Link>
          </div>
        </div>
        <div className={styles.request} data-pilot-enter>
          <InquiryButton {...quote} />
        </div>
        <aside className={`${hub.advice} ${styles.partner}`} id="agentury" aria-labelledby="partner-title" data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3 id="partner-title">Tisk pro agentury a grafická studia</h3>
            <p>Pošlete nám tisková data. Hotovou zakázku můžeme doručit přímo vašemu klientovi v neutrálním balení s vaším dodacím listem.</p>
          </div>
          <div className={hub.actions} data-pilot-enter>
            <Link className="btn" href={poptavkaUrl("pro-agentury")}>Chci partnerský ceník</Link>
            <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Jak spolupráce funguje</LinkLabel></Link>
          </div>
        </aside>
      </section>
    </>
  );
}
