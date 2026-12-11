import Link from "next/link";
import { Suspense } from "react";
import { LeadForm } from "./LeadForm";
import { ParallaxHeading } from "./ParallaxHeading";
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import type { PoptavkaSluzba } from "@/lib/poptavka";
import styles from "./TextileContact.module.css";

const CATALOG = "/reklama/reklamni-textil/katalog-malfini";

/** Kontextová varianta Kontaktu; odeslání obstarává stejný LeadForm jako jiné služby. */
export function TextileContact({ product, sluzby }: {
  product: string;
  sluzby: Record<string, PoptavkaSluzba>;
}) {
  return (
    <div className={styles.page}>
      <section className={styles.opening} aria-label="Poptávka textilu s potiskem">
        <nav className={styles.crumb} aria-label="Drobečková navigace"><ol>
          <li><Link href="/reklama/reklamni-textil">Potisk textilu</Link></li>
          <li aria-current="page">Poptávka</li>
        </ol></nav>
        <ParallaxHeading text="Textil s vaším logem." lines={["Textil s vaším", "logem."]} className={styles.heading} fromTop />
        <p className={styles.intro}>Napište, co už víte. Stačí druh oblečení, počet kusů a místo pro potisk.</p>
      </section>

      <section id="poptavka" className={styles.layout} aria-label="Zadání textilní poptávky">
        <aside className={styles.context}>
          <p className="eyebrow">Reklamní textil</p>
          <h2>{product ? "Váš výběr z katalogu" : "Model vybereme spolu."}</h2>
          <p className={product ? styles.product : undefined}>
            {product || "Popište, kdo bude oblečení nosit a při jaké práci. Pomůžeme doplnit výběr oděvu i provedení potisku."}
          </p>
          <Link className="arrow-link" href={CATALOG}>
            {product ? "Zpět do katalogu" : "Prohlédnout katalog"} <span aria-hidden="true">↗</span>
          </Link>
          <div className={styles.direct}>
            <p>Raději přímo?</p>
            <a href={PHONE_HREF} data-contact-placement="contact_panel">{PHONE_DISPLAY}</a>
            <a href={EMAIL_HREF} data-contact-placement="contact_panel">{EMAIL}</a>
          </div>
        </aside>
        <div>
          {process.env.NEXT_PUBLIC_VISIBLY_PREVIEW === "1" && (
            <p className={styles.preview}>Testovací náhled. Pro zkušební poptávku použijte <strong>studiovisibly@gmail.com</strong> a zadejte smyšlené údaje. Zadání se uloží do testovací databáze; e-maily se v tomto náhledu neposílají.</p>
          )}
          <Suspense fallback={<p>Načítáme formulář…</p>}>
            <LeadForm key={product || "textile"} sluzby={sluzby} textile />
          </Suspense>
          <noscript><p>Pro odeslání formuláře povolte JavaScript nebo napište na <a href={EMAIL_HREF}>{EMAIL}</a>.</p></noscript>
        </div>
      </section>
    </div>
  );
}
