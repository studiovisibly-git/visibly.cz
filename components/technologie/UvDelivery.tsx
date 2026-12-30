import { LinkLabel } from "@/components/LinkLabel";
import { RegionalLink } from "@/components/RegionalLink";
import styles from "./UvStudy.module.css";

export function UvDelivery() {
  return (
    <section className="tech-section tech-frame" id="dodani" aria-labelledby="uv-delivery" data-pilot-sequence="reading">
      <header className="tech-heading">
        <h2 id="uv-delivery" data-pilot-enter="heading">Z Opavy až na místo.</h2>
        <p className={styles.agency} data-pilot-enter>U <RegionalLink href="/pro-agentury">tisku pro agentury</RegionalLink> nám stačí jeden rozpis pro celou sérii. Ke každému souboru připište rozměr, počet kusů a adresu.</p>
      </header>
      <div className={styles.places}>
        <div data-pilot-enter>
          <h3>Výroba v Opavě</h3>
          <p><RegionalLink href="/tisk/bannery-a-plachty">Bannery a plachty</RegionalLink> tiskneme už od jednoho kusu. V dílně zesílíme okraje a osadíme oka podle úchytů na vašem plotě.</p>
          <RegionalLink href="/tisk/velkoformatovy-tisk" className="arrow-link tech-link"><LinkLabel>Velkoformátový tisk</LinkLabel></RegionalLink>
        </div>
        <div data-pilot-enter>
          <h3>Montáž v Ostravě</h3>
          <p>Pošlete fotku fasády a vyznačte místo pro plachtu. Podle výšky a přístupu k budově navrhneme montáž <RegionalLink href="/reklama/venkovni-reklama">venkovní reklamy</RegionalLink>.</p>
          <RegionalLink href="/tiskarna-ostrava" className="arrow-link tech-link"><LinkLabel>Tisk pro Ostravu</LinkLabel></RegionalLink>
        </div>
        <div data-pilot-enter>
          <h3>Celý Moravskoslezský kraj</h3>
          <p>Kampaň pro víc poboček? Zakázku rozdělíme podle adres. Na balíky napíšeme název prodejny a místo instalace.</p>
          <RegionalLink href="/moravskoslezsky-kraj" className="arrow-link tech-link"><LinkLabel>Možnosti předání v kraji</LinkLabel></RegionalLink>
        </div>
      </div>
    </section>
  );
}
