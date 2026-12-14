import Link from "next/link";
import { Suspense } from "react";
import { CircleMotion } from "./CircleMotion";
import { LeadForm } from "./LeadForm";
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
      <CircleMotion className="contact-opening" sequence="reading" fullViewport>
        <section aria-label="Poptávka textilu s potiskem">
          <nav className={styles.crumb} aria-label="Drobečková navigace"><ol>
            <li><Link href="/reklama/reklamni-textil">Potisk textilu</Link></li>
            <li aria-current="page">Poptávka</li>
          </ol></nav>
          <h1 className={styles.heading} data-pilot-drift="hero" data-pilot-inline="">
            <span data-pilot-line>Textil s vaším</span>{" "}<span data-pilot-line>logem.</span>
          </h1>
          <p data-pilot-enter className={`hero__sub ${styles.intro}`}>Napište, co už víte. Stačí druh oblečení, počet kusů a místo pro potisk.</p>
        </section>
      </CircleMotion>

      <section id="poptavka" tabIndex={-1} className={styles.layout} aria-label="Zadání textilní poptávky">
        <aside>
          <CircleMotion className={styles.context} sequence="reading">
            <p data-pilot-enter className="eyebrow">Reklamní textil</p>
            <h2 data-pilot-enter="heading" className="h2">{product ? "Váš výběr z katalogu" : "Model vybereme spolu."}</h2>
            <p data-pilot-enter className={product ? styles.product : undefined}>
              {product || "Popište, kdo bude oblečení nosit a při jaké práci. Pomůžeme doplnit výběr oděvu i provedení potisku."}
            </p>
            <Link data-pilot-enter className="arrow-link" href={CATALOG}>
              {product ? "Zpět do katalogu" : "Prohlédnout katalog"} <span aria-hidden="true">↗</span>
            </Link>
            <div className={styles.direct} data-pilot-enter>
              <p>Raději přímo?</p>
              <a href={PHONE_HREF} data-contact-placement="contact_panel">{PHONE_DISPLAY}</a>
              <a href={EMAIL_HREF} data-contact-placement="contact_panel">{EMAIL}</a>
            </div>
          </CircleMotion>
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
