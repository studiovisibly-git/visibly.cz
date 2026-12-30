import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import style from "./UvStudy.module.css";

export function BoardApplications() {
  return (
    <section className="tech-section tech-frame" id="postup" aria-labelledby="process-choice" data-pilot-sequence="reading">
      <header className="tech-heading">
        <h2 id="process-choice" data-pilot-enter="heading">Přímý tisk, nebo polep?</h2>
        <p className={style.agency} data-pilot-enter>Na jedné ceduli se dá obojí spojit. Název prodejny vytiskneme na desku a otevírací dobu doplníme <RegionalLink href="/polepy/rezana-grafika">řezanou fólií</RegionalLink>.</p>
      </header>
      <div className={style.places}>
        <div data-pilot-enter>
          <h3>Stálé značení</h3>
          <p>V pražském RIBEN HOUSE jsme čísla a šipky vytiskli přímo na stříbrný Dibond. Mezi znaky zůstal vidět kartáčovaný hliník.</p>
          <RegionalLink href="/realizace/ribenhouse" className="arrow-link tech-link"><LinkLabel>Směrovky pro RIBEN HOUSE</LinkLabel></RegionalLink>
        </div>
        <div data-pilot-enter>
          <h3>Nabídka na sezonu</h3>
          <p>Když na jaře změníte nabídku, vyměníme jen fólii. Pokud už máte desku na fasádě, pošlete fotku povrchu. Ověříme, jestli ho můžeme znovu polepit.</p>
          <RegionalLink href="/pruvodce/uv-tisk-na-desku-nebo-polep" className="arrow-link tech-link"><LinkLabel>Kdy zvolit fólii</LinkLabel></RegionalLink>
        </div>
        <div data-pilot-enter>
          <h3>Série pro pobočky</h3>
          <p>Pro <RegionalLink href="/pro-agentury">agentury</RegionalLink> i firmy balíme desky pro každou prodejnu zvlášť. Podle rozpisu je rozvezeme nebo namontujeme přímo na místě.</p>
          <RegionalLink href="/moravskoslezsky-kraj" className="arrow-link tech-link"><LinkLabel>Rozvoz a montáž po kraji</LinkLabel></RegionalLink>
        </div>
      </div>
    </section>
  );
}
