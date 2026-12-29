"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleMotion } from "./CircleMotion";
import { LeadForm } from "./LeadForm";
import { LinkLabel } from "./LinkLabel";
import { invalidTextileQuantity, selectedModels, textileQuantityPattern } from "./textile-order";
import { CATALOG_PATH, productImage } from "@/lib/malfini";
import {
  clearTextileSelection, MAX_TEXTILES, removeTextileItem, updateTextileItem,
  useTextileSelection, type TextileItem,
} from "@/lib/textile-selection";
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { poptavkaUrl, type PoptavkaSluzba } from "@/lib/poptavka";
import styles from "./TextileContact.module.css";

function TextileCount({ item }: { item: TextileItem }) {
  const invalid = invalidTextileQuantity(item.quantity);
  const errorId = `pocet-${item.code}-${item.color}-chyba`;
  return (
    <label className="field">
      <span>Počet kusů</span>
      <input inputMode="numeric" pattern={textileQuantityPattern} title="Celé číslo od 1 do 99 999"
        value={item.quantity} placeholder="12" autoComplete="off"
        aria-invalid={invalid} aria-describedby={invalid ? errorId : undefined}
        onChange={event => updateTextileItem(item, { quantity: event.currentTarget.value })} />
      {invalid && <small id={errorId} role="alert">Zadejte celé číslo od 1 do 99 999, nebo pole nechte prázdné.</small>}
    </label>
  );
}

function SelectionEditor({ items }: { items: readonly TextileItem[] }) {
  if (!items.length) return (
    <div role="status" className={styles.empty}>
      <h3>Výběr je prázdný.</h3>
      <p>Výběr se ukládá jen v této kartě prohlížeče. Přidejte modely z katalogu nebo nám popište, jaký textil hledáte.</p>
      <Link href={CATALOG_PATH} className="btn btn--solid">Vybrat textil v katalogu</Link>
      <Link href={poptavkaUrl("reklamni-textil")} className="arrow-link"><LinkLabel>Poptat bez výběru</LinkLabel></Link>
    </div>
  );

  return (
    <div className={styles.selection}>
      <p>Doplňte počet kusů. U oblečení můžete rozepsat i velikosti.</p>
      {items.map(item => (
        <fieldset key={`${item.code}-${item.color}`} className={styles.item}>
          <legend className="sr-only">{item.name}, {item.code}, {item.colorName} {item.color}</legend>
          <div className={styles.variant}>
            <img src={productImage(item.code, item.color, undefined, 160)} alt="" width={64} height={72} loading="lazy"
              onError={event => { event.currentTarget.style.visibility = "hidden"; }} />
            <div>
              <strong>{item.name}</strong>
              <small>Kód {item.code} · {item.colorName} {item.color}</small>
            </div>
            <button type="button" className="underline-slide"
              aria-label={`Odebrat ${item.name}, ${item.colorName} ${item.color}`}
              onClick={() => removeTextileItem(item)}>Odebrat</button>
          </div>
          <div className={styles.breakdown}>
            <TextileCount item={item} />
            <label className="field">
              <span>Velikosti a počty</span>
              <input maxLength={120} value={item.sizes} placeholder="S 2×, M 6×, L 4×" autoComplete="off"
                onChange={event => updateTextileItem(item, { sizes: event.currentTarget.value })} />
            </label>
          </div>
        </fieldset>
      ))}
      {items.length < MAX_TEXTILES
        ? <Link className="arrow-link" href={CATALOG_PATH}><LinkLabel>Přidat další z katalogu</LinkLabel></Link>
        : <p role="status">Do jedné poptávky se vejde nejvýše {MAX_TEXTILES} variant.</p>}
    </div>
  );
}

/** Kontextová varianta Kontaktu; odeslání obstarává stejný LeadForm jako jiné služby. */
export function TextileContact({ product, sluzby }: {
  product: string;
  sluzby: Record<string, PoptavkaSluzba>;
}) {
  const params = useSearchParams();
  const fromSelection = params.get("sluzba") === "reklamni-textil" && params.get("vyber") === "1" && !params.has("produkt");
  const items = useTextileSelection();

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
          <p data-pilot-enter className={`hero__sub ${styles.intro}`}>Napište, co už víte. Stačí druh textilu, počet kusů a místo pro potisk.</p>
        </section>
      </CircleMotion>

      <section id="poptavka" tabIndex={-1} className={styles.layout} aria-label="Zadání textilní poptávky">
        <aside>
          <CircleMotion className={styles.context} sequence="reading">
            <p data-pilot-enter className="eyebrow">Reklamní textil</p>
            <h2 data-pilot-enter="heading" className="h2">{product || fromSelection ? "Váš výběr z katalogu" : "Model vybereme spolu."}</h2>
            {fromSelection ? (
              <p data-pilot-enter>V nabídce vám spočítáme cenu textilu i potisku. Pokud ještě neznáte velikosti, doplníme je spolu později.</p>
            ) : (
              <>
                <p data-pilot-enter className={product ? styles.product : undefined}>
                  {product || "Napište, pro koho je textil a jak ho budete používat. Doporučíme model i způsob potisku."}
                </p>
                <Link data-pilot-enter className="arrow-link" href={CATALOG_PATH}>
                  {product ? "Zpět do katalogu" : "Prohlédnout katalog"} <span aria-hidden="true">↗</span>
                </Link>
              </>
            )}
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
          <LeadForm key={fromSelection ? "selection" : product || "textile"} sluzby={sluzby} textile
            textileSelection={fromSelection ? {
              models: selectedModels(items),
              editor: <SelectionEditor items={items} />,
              onAccepted: clearTextileSelection,
            } : undefined}
          />
          <noscript><p>Pro odeslání formuláře povolte JavaScript nebo napište na <a href={EMAIL_HREF}>{EMAIL}</a>.</p></noscript>
        </div>
      </section>
    </div>
  );
}
