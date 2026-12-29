"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDateValidity } from "@/components/useDateValidity";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { giftPlan, giftInquiryUrl, type GiftOrder } from "@/lib/gift-order";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { registerProductInquiry } from "@/lib/product-inquiry";
import s from "./Gift.module.css";

type Product = NonNullable<GiftOrder["product"]>;
const empty: GiftOrder = { occasion: null, product: null, quantity: "", budget: "", delivery: null, date: "" };
const occasions = { klienti: "Pro klienty", tym: "Pro tým", akce: "Na akci" };
const gifts = {
  sada: {
    name: "Celá sada", title: "Zápisník, propiska a láhev", src: "/images/darky/sada.webp",
    alt: "Zápisník, propiska a láhev v tmavě zelené výplni krabice",
    text: "Zápisník a propisku si klient vezme na schůzku, láhev na cestu domů. K sadě můžeme přidat osobní poděkování.",
  },
  zapisnik: {
    name: "Zápisník", title: "Zápisník s věnováním", src: "/images/darky/zapisnik.webp",
    alt: "Zelený zápisník s motivem horských vrstevnic a měděnou záložkou",
    text: "Na deskách nechte jen malou značku. První stránka zůstane volná pro pár řádků psaných rukou.",
  },
  lahev: {
    name: "Láhev", title: "Láhev, kterou si poznáte", src: "/images/darky/lahev.webp",
    alt: "Detail tmavého znaku na kovové lahvi v barvě mědi",
    text: "Ve společné kuchyňce se hodí jméno vedle loga. U vybrané lahve ověříme, kde na jejím povrchu bude motiv dobře čitelný.",
  },
  propiska: {
    name: "Propiska", title: "Propiska na veletrh", src: "/images/potisk-predmetu-propisky.webp",
    alt: "Stejné logo na modrém a bílém klipu propisky",
    text: "Když si návštěvník zasune propisku do kapsy, venku zůstane klip. Právě tam patří krátký název nebo znak.",
  },
  privesek: {
    name: "Přívěsek", title: "Přívěsek na klíče", src: "/images/potisk-predmetu-privesky.webp",
    alt: "Čirý přívěsek na kovovém kroužku s barevným logem",
    text: "Předáváte klíče od bytu nebo auta? Na čirém přívěsku podložíme barvy bílou, aby se logo neztratilo ani na tmavém stole.",
  },
  metr: {
    name: "Metr", title: "Metr s kontaktem na dílnu", src: "/images/potisk-predmetu-metry.webp",
    alt: "Potisk značky na svinovacím a skládacím metru",
    text: "Na bok svinovacího metru se vedle značky může vejít i telefon. Zákazník ho má po ruce, když měří prostor pro další zakázku.",
  },
} satisfies Record<Product, { name: string; title: string; text: string; src: string; alt: string }>;

const money = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 2 });
const prague = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" });

export function GiftPlanner() {
  const [order, setOrder] = useState(empty);
  const [today, setToday] = useState("");
  useEffect(() => { setToday(prague.format(new Date())); }, []);
  const edit = (values: Partial<GiftOrder>) => setOrder(previous => ({ ...previous, ...values }));
  const { occasion, product, quantity, budget, date, delivery } = order;
  const { incompleteDate, resetDate, dateProps, dateKey } = useDateValidity();
  const { wrongCount, wrongBudget, wrongDate, href, each } = giftPlan(order, today, incompleteDate);
  useEffect(() => {
    if (href && href !== giftInquiryUrl(null)) return registerProductInquiry(href);
  }, [href]);

  // Tip je námět pro výběr. Pouhé zobrazení obrázku nic do poptávky nepřidá.
  const idea = occasion === "akce" ? "propiska" : occasion === "tym" ? "lahev"
    : occasion === "klienti" ? "sada" : "zapisnik";
  const current = product ?? idea;
  const gift = gifts[current];

  return (
    <section className={`container ${hub.handover}`} id="vyber" data-pilot-sequence="reading" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Co dáte klientům a co vlastnímu týmu?" circleMotion />
      <div className={s.planner}>
        <div className={s.start} data-pilot-enter>
          <fieldset>
            <legend>Komu uděláte radost?</legend>
            <div className={s.options}>
              {(Object.keys(occasions) as (keyof typeof occasions)[]).map(id => (
                <label key={id}>
                  <input type="radio" name="prilezitost" value={id} checked={occasion === id}
                    onChange={() => edit({ occasion: id })} />
                  <span>{occasions[id]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className={s.pair}>
            <label htmlFor="pocet">Počet dárků
              <input id="pocet" type="text" inputMode="numeric" placeholder="např. 50" value={quantity}
                aria-invalid={wrongCount} aria-describedby="vypocet" onChange={event => edit({ quantity: event.target.value })} />
            </label>
            <label htmlFor="rozpocet">Rozpočet celkem
              <span className={s.currency}>
                <input id="rozpocet" type="text" inputMode="numeric" placeholder="15 000" value={budget}
                  aria-invalid={wrongBudget} aria-describedby="vypocet" onChange={event => edit({ budget: event.target.value })} />
                <span>Kč</span>
              </span>
            </label>
          </div>
          <div className={s.limit}>
            <span>Na jeden dárek bez DPH</span>
            <output id="na-kus" htmlFor="pocet rozpocet" aria-live="polite">
              {each !== null ? (each < .01 ? "< 0,01" : money.format(each)) + " Kč" : "—"}
            </output>
          </div>
          <p id="vypocet" className={s.note} aria-live="polite">
            {wrongCount ? "Zadejte celý počet dárků od 1 do 999 999, nebo pole nechte prázdné."
              : wrongBudget ? "Zadejte rozpočet v celých korunách od 1 do 999 999 999, nebo pole nechte prázdné."
              : each !== null ? "Z této částky má vyjít předmět, potisk i balení. Skutečnou cenu ověříme v nabídce."
              : "Zadejte počet a celkový rozpočet bez DPH. Spočítáme, kolik můžete dát za jeden dárek."}
          </p>
        </div>

        <figure className={s.preview} data-pilot-enter>
          <div className={s.frame}>
            <Image key={current} src={gift.src} alt={gift.alt} width={920} height={920}
              sizes="(max-width: 800px) 90vw, (max-width: 1360px) 43vw, 560px" />
          </div>
          <figcaption aria-live="polite" aria-atomic="true">
            <h3>{gift.title}</h3>
            <p>{gift.text}</p>
          </figcaption>
        </figure>

        <div className={s.finish} data-pilot-enter>
          <fieldset>
            <legend>Co chcete nacenit?</legend>
            <div className={s.options}>
              {(Object.keys(gifts) as Product[]).map(id => (
                <label key={id}>
                  <input type="radio" name="darek" value={id} checked={product === id} onChange={() => edit({ product: id })} />
                  <span>{gifts[id].name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="button" className={s.advice} disabled={!product} onClick={() => edit({ product: null })}>
            {product ? "Nechat výběr na Visibly" : "Bez výběru vám navrhneme vhodný dárek."}
          </button>
          <div className={s.pair}>
            <label htmlFor="termin">Datum předání
              <input key={dateKey} id="termin" type="date" min={today} max="9999-12-31" value={date}
                {...dateProps}
                onChange={event => edit({ date: event.target.value })}
                aria-invalid={wrongDate} aria-describedby="termin-info" />
            </label>
            <label htmlFor="predani">Místo předání
              <select id="predani" value={delivery ?? ""} onChange={event => edit({ delivery: event.target.value as GiftOrder["delivery"] || null })}>
                <option value="">Upřesním později</option>
                <option value="opava">Opava</option>
                <option value="ostrava">Ostrava</option>
                <option value="kraj">Jinde v kraji</option>
                <option value="jinde">Mimo kraj</option>
              </select>
            </label>
          </div>
          <p id="termin-info" className={s.note} aria-live="polite">{wrongDate
            ? "Vyberte dnešní nebo pozdější datum, nebo nechte termín prázdný."
            : "Vše je volitelné. Dostupnost i termín vám potvrdíme."}</p>
          <div className={s.actions} data-inline-inquiry="">
            {href ? <InquiryButton href={href} label="Poptat dárky" />
              : <CorrectInquiry sectionId="vyber" describedBy={wrongCount || wrongBudget ? "vypocet" : "termin-info"} />}
            <button type="button" data-reset="" onClick={() => {
              setOrder(empty);
              resetDate();
            }}>Smazat výběr</button>
          </div>
        </div>
      </div>
      <Link href="/tisk/potisk-predmetu" className={`arrow-link ${s.own}`} data-pilot-enter>
        <LinkLabel>Už máte vlastní předměty? Přejít na potisk</LinkLabel>
      </Link>
    </section>
  );
}
