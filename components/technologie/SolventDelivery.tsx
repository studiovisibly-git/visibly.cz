import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import styles from "./UvStudy.module.css";

export function SolventDelivery() {
  return (
    <section className="tech-section tech-frame" id="dodani" aria-labelledby="solvent-delivery" data-pilot-sequence="reading">
      <header className="tech-heading">
        <h2 id="solvent-delivery" data-pilot-enter="heading">Převzít v roli, nebo rovnou nalepit?</h2>
        <p data-pilot-enter className={styles.agency}>Máte vlastní montážní tým? Jednotlivé pásy označíme v pořadí, v jakém patří na sklo. Pro <RegionalLink href="/pro-agentury">agentury a grafická studia</RegionalLink> připravíme i neutrální balení.</p>
      </header>
      <div className={styles.places}>
        <div data-pilot-enter>
          <h3>Tisk v Opavě</h3>
          <p>Má nová fólie ladit s vedlejší výlohou? V opavské dílně si můžete vyzvednout nátisk a porovnat odstíny přímo na skle za denního světla.</p>
          <RegionalLink href="/tisk/velkoformatovy-tisk" className="arrow-link tech-link"><LinkLabel>Velkoformátový tisk</LinkLabel></RegionalLink>
        </div>
        <div data-pilot-enter>
          <h3>Polepy výloh v Ostravě</h3>
          <p>Pošlete čelní fotku prodejny a rozměry jednotlivých skel. Pohlídáme, aby rám nerozdělil logo. Domluvíme i zaměření a montáž.</p>
          <RegionalLink href="/polepy-ostrava" className="arrow-link tech-link"><LinkLabel>Výběr fólie na výlohu</LinkLabel></RegionalLink>
        </div>
        <div data-pilot-enter>
          <h3>Rozvoz po kraji</h3>
          <p>Pro <RegionalLink href="/tiskarna-ostrava">prodejnu v Ostravě</RegionalLink> dvě velká skla, pro pobočku v Havířově tři užší? Stačí jeden rozpis. Tisk rozdělíme a zabalíme podle adres.</p>
          <RegionalLink href="/moravskoslezsky-kraj" className="arrow-link tech-link"><LinkLabel>Moravskoslezský kraj</LinkLabel></RegionalLink>
        </div>
      </div>
    </section>
  );
}
