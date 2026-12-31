import Link from "next/link";
import { VectorStudy } from "@/app/pruvodce/VectorStudy";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { PrintPair, ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { PortfolioLink, projectByline } from "@/components/ServiceProjects";
import { SectionHead, WorkCard } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import type { CutDetailPage, LinkItem } from "@/lib/types";
import { realizaceProSluzbu } from "@/lib/works";
import wrap from "../vehicle.module.css";
import { CutFilm } from "./CutFilm";
import s from "./CutDetail.module.css";
import { CutPlanner } from "./CutPlanner";

const examples: Record<string, { title: string; text: string }> = {
  "hotel-andante": {
    title: "Podpis na obou křídlech dveří",
    text: "Před řezáním jsme upravili tenké tahy a mezery mezi hvězdami. Z fólie s pískovaným efektem jsme pak vyřízli stejný podpis na každé sklo.",
  },
  ribenhouse: {
    title: "Název mezi dvěma monogramy",
    text: "Hosté hledají vchod z ulice. Název domu jsme proto nalepili na sklo nad dveřmi. Do kamenného portálu kolem nich jsme nemuseli zasahovat.",
  },
};

export function CutDetail({ page, crumbs }: { page: CutDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: poptavkaUrl(page.slug) };
  const projects = realizaceProSluzbu(page.slug, []).filter(work => work.slug !== page.cutProject);
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={<CutFilm />}>
      <ProductIndex items={[
        { label: "Řez a tisk", href: "#varianty" },
        { label: "Podklady", href: "#podklady" },
        { label: "Cena", href: "#cena" },
        { label: "Realizace", href: "#realizace" },
      ]} />

      <div data-inquiry-clearance="">
        <PrintPair id="varianty" title="Kdy fólii řežeme a kdy tiskneme?" square linkPhotos items={[
          {
            src: page.heroMedia.src, alt: page.heroMedia.alt, detail: s.van,
            title: "Písmena z barevné fólie",
            text: "Bílou barvu má už samotná fólie. Na zadní sklo dodávky WIT WIT jsme přenesli šest písmen a tenký rámeček. Mezi nimi prosvítá tmavé sklo.",
            link: { label: "Prohlédnout dodávku WIT WIT", href: `/realizace/${page.cutProject}` },
          },
          {
            src: "/images/technologie/arch-po-vyrezu.webp", alt: "Černé kruhové samolepky BBQ Art se zlatým a měděným motivem na bílém archu",
            title: "Tištěná samolepka s ořezem",
            text: "Etikety BBQ Art jsme nejdřív vytiskli. Plotr pak vyřízl kruh kolem každého motivu. Stejný postup se hodí pro fotografie a barevné přechody.",
            link: { label: "Tisk samolepek do tvaru", href: "/tisk/samolepky-a-folie" },
          },
        ]} />
        <div className={`container ${wrap.region}`} data-inline-inquiry="" data-pilot-enter>
          <p>Chcete na výlohu fotku i otevírací dobu? Hodiny vyřežeme zvlášť. Až je změníte, fotografie může zůstat na místě.</p>
          <InquiryButton {...quote} />
        </div>
      </div>

      <section id="podklady" data-pilot-sequence="reading" className={hub.caseStudy}>
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Proč potřebujeme logo v křivkách?</h2>
          <div className={s.vector}><VectorStudy /></div>
          <div className={hub.caseText}>
            <p data-pilot-enter>Zvětšete si špičku znaku. U obrázku v JPG se hrana rozpadne na čtverečky. Ve vektoru vede nůž po hladké křivce až do špičky.</p>
            <p data-pilot-enter>Pošlete vektorové PDF, SVG, AI nebo EPS s písmem převedeným do křivek. V cílové velikosti zkontrolujeme, jestli mezi tahy zbývá dost místa na vybrání přebytečné fólie.</p>
            <p data-pilot-enter>Na plotru Roland CAMM-1 GR2-640 v Opavě prořízneme jen fólii. Podkladový papír drží všechny díly na místě, dokud je nespojíme přenosovou fólií.</p>
            <div className={hub.actions} data-pilot-enter>
              <Link className="arrow-link" href="/technologie/rezaci-ploter"><LinkLabel>Jak řeže náš plotr</LinkLabel></Link>
              <Link className="arrow-link" href="/pruvodce/jaky-format-loga-poslat-do-tiskarny"><LinkLabel>Jaký soubor poslat</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <CutPlanner quote={quote} />

      <section id="realizace" data-pilot-sequence="reading" data-inquiry-clearance="" className={`container ${hub.handover}`}>
        <SectionHead title="Řezaná grafika na skle" circleMotion />
        <div className={`stagger-gallery ${wrap.projects}`}>
          {projects.map(work => {
            const example = examples[work.slug];
            return (
              <WorkCard key={work.slug} circleMotion href={`/realizace/${work.slug}`}
                eyebrow={projectByline(work)} media={work.hero}
                title={example?.title ?? work.previewTitle ?? work.title} text={example?.text ?? work.summary} />
            );
          })}
        </div>
        <div className={wrap.region} data-pilot-enter>
          <p>Máte vchod mezi dvěma výlohami? Vyfoťte ho i s rámy a klikou. Před řezáním vám ukážeme, na které sklo se vejde celý nápis.</p>
          <div className={hub.actions}>
            <Link className="arrow-link" href="/polepy/polepy-vyloh"><LinkLabel>Vybrat polep výlohy</LinkLabel></Link>
            <PortfolioLink slug={page.slug} />
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
