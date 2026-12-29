import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { SectionHead, WorkCard } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import type { InteriorWrapDetailPage, LinkItem } from "@/lib/types";
import { getWork } from "@/lib/works";
import wrap from "../vehicle.module.css";
import { Compare } from "./Compare";
import { Planner } from "./Planner";
import s from "./Interior.module.css";

export function InteriorDetail({ page, crumbs }: { page: InteriorWrapDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: poptavkaUrl(page.slug) };
  const [hotel, studio] = page.interiorProjects.map(getWork);
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} wide={<Compare />}>
      <ProductIndex items={[
        { label: "Fólie na sklo", href: "#soukromi" },
        { label: "Realizace", href: "#realizace" },
        { label: "Rozměry a cena", href: "#zadani" },
        { label: "Montáž", href: "#montaz" },
        { label: "Časté dotazy", href: "#otazky" },
      ]} />

      <Planner quote={quote}>
        <section id="realizace" className={`container ${hub.handover}`} data-pilot-sequence="reading">
          <SectionHead title="Od vchodu až k recepci" circleMotion />
          <div className={`stagger-gallery ${wrap.projects}`}>
            <WorkCard href={`/realizace/${hotel.slug}`} media={page.heroMedia} eyebrow={`${hotel.client} · ${hotel.location}`}
              title="Podpis na recepčním pultu"
              text="Na tmavé čelo recepce jsme nalepili bílé logo. Stejný podpis na vstupních dveřích jsme vyřízli z fólie s pískovaným efektem." />
            <WorkCard href={`/realizace/${studio.slug}`} media={studio.sections.find(section => section.action === "primary")?.media ?? studio.hero} eyebrow={`${studio.client} · ${studio.location}`}
              title="Kudy na první lekci?"
              text="Velká fotografie upoutá pozornost už z dálky. Zblízka si návštěvník přečte nápisy na dveřích. Na výlohu navazuje značení uvnitř studia." />
          </div>
          <div className={wrap.region} data-pilot-enter>
            <p>Chcete na sklo jen název nebo otevírací dobu? Jednotlivá písmena vyřežeme z fólie. Mezi tahy zůstane sklo čiré.</p>
            <Link href="/polepy/rezana-grafika" className="arrow-link"><LinkLabel>Jak vypadá řezaná grafika</LinkLabel></Link>
          </div>
        </section>
      </Planner>

      <section id="montaz" className={`container ${hub.handover} ${s.install}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading">Jak polepíme prostor za provozu?</h2>
        <div>
          <p data-pilot-enter>Domluvíme se, které dveře musí zůstat průchozí a kdy se uvolní zasedačka. U recepce nám pomůže i fotka s nábytkem. Poznáme z ní, jestli se dostaneme až ke krajům.</p>
          <p data-pilot-enter>V Opavě připravíme jednotlivé díly podle zaměření. Na místě zkontrolujeme povrch, očistíme ho a nalepíme grafiku po částech. Nakonec s vámi projdeme spoje, hrany a péči o fólii.</p>
          <div className={hub.actions} data-pilot-enter>
            <Link href="/polepy-ostrava" className="arrow-link"><LinkLabel>Montáž v Ostravě</LinkLabel></Link>
            <Link href="/reklama/orientacni-systemy" className="arrow-link"><LinkLabel>Značení celé budovy</LinkLabel></Link>
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
