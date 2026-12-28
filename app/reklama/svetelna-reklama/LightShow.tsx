"use client";

import { useEffect, useRef, useState } from "react";
import { InquiryButton } from "@/components/FinalCta";
import hub from "@/components/ServiceHub.module.css";
import { lightInquiryUrl, lightKinds, type LightKind } from "@/lib/light-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import type { LinkItem } from "@/lib/types";
import { Bakery } from "./Bakery";
import s from "./LightShow.module.css";

const kinds = Object.keys(lightKinds) as LightKind[];
const options = {
  pismena: {
    den: "Světlé čelo a tmavý bok vrhají na fasádu stín. Už za dne tak poznáte, že každé písmeno vystupuje ze zdi.",
    noc: "Svítí čelo každého písmene. Z protějšího chodníku přečtete název, mezi písmeny pořád vidíte fasádu.",
  },
  podsviceni: {
    den: "Tmavá písmena stojí kousek od světlé stěny. Právě do téhle mezery budeme večer svítit.",
    noc: "Čelo zůstává tmavé. Světlo se odrazí od zdi a obtáhne každé písmeno. Výsledek proto ovlivní i barva a struktura omítky.",
  },
  box: {
    den: "Znak a název mají společný podklad. Na členité fasádě je tak snadno oddělíte od spár, obkladu i barvy domu.",
    noc: "Svítí celá plocha za grafikou. Pokud lidé chodí podél domu, můžeme box otočit kolmo do ulice a osvítit obě strany.",
  },
};

function TimeIcon({ day }: { day: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      {day ? <>
        <circle cx="12" cy="12" r="4.25" />
        <path d="M12 2V4M19 5L17.6 6.4M22 12H20M19 19L17.6 17.6M12 22V20M5 19L6.4 17.6M2 12H4M5 5L6.4 6.4" />
      </> : <path d="M20.8 14.3A9 9 0 0 1 9.7 3.2A9 9 0 1 0 20.8 14.3Z" />}
    </svg>
  );
}

export function LightShow({ quote }: { quote: LinkItem }) {
  const firstKind = useRef<HTMLButtonElement>(null);
  const [picked, setPicked] = useState<LightKind | null>(null);
  const [time, setTime] = useState<"den" | "noc">("noc");
  const [touched, setTouched] = useState(false);
  const [off, setOff] = useState(false);
  const current = picked ?? "pismena";
  const href = picked && lightInquiryUrl(picked);
  useEffect(() => {
    if (href) return registerProductInquiry(href);
  }, [href]);

  return (
    <section id="ukazka" className={`container ${hub.handover} ${s.show}`} aria-labelledby="porovnani"
      data-inquiry-clearance="" data-pilot-controls="" data-pilot-sequence="reading">
      <div className={s.head}>
        <h2 className="h2" id="porovnani" data-pilot-enter="heading">Co se rozsvítí po setmění?</h2>
        <div className={s.times} role="group" aria-label="Denní doba" data-pilot-enter>
          {(["den", "noc"] as const).map(t =>
            <button type="button" key={t} data-light-time={t} aria-pressed={t === time}
              onClick={() => { setTouched(true); setTime(t); setOff(false); }}>
              <TimeIcon day={t === "den"} />{t === "den" ? "Den" : "Noc"}
            </button>
          )}
        </div>
      </div>
      <div className={s.kinds} role="group" aria-label="Provedení nápisu" data-pilot-enter>
        {kinds.map(id =>
          <button type="button" key={id} ref={id === "pismena" ? firstKind : undefined} data-light-kind={id} aria-pressed={id === current}
            onClick={() => { setTouched(true); setPicked(id); setOff(false); }}>
            {lightKinds[id]}
          </button>
        )}
      </div>
      <figure className={s.facade} data-kind={current} data-time={time} data-lit={time === "noc" && !off}
        data-intro={!touched} data-pilot-enter>
        <div className={s.viewport} role="img"
          aria-label={`Model kavárny Luna. ${lightKinds[current]}, ${time === "den" ? "ve dne" : off ? "v noci bez osvětlení" : "rozsvíceno v noci"}.`}>
          <Bakery />
        </div>
        <figcaption>
          <span>Modelová ukázka<span className={s.cafe}> · Kavárna Luna</span></span>
          {time === "noc" && <button type="button" onClick={() => { setTouched(true); setOff(!off); }}>
            <span className={s.bulb} aria-hidden="true" />{off ? "Rozsvítit nápis" : "Zhasnout nápis"}
          </button>}
        </figcaption>
      </figure>
      <div className={s.answer} data-pilot-enter data-inline-inquiry="">
        <div aria-live="polite" aria-atomic="true">
          <h3>{lightKinds[current]}</h3>
          <p>{off ? "Výloha svítí dál. Přečtete nad ní i název kavárny? Rozsviťte nápis a porovnejte rozdíl." : options[current][time]}</p>
        </div>
        <div className={s.action}>
          <InquiryButton href={href ?? quote.href} label={quote.label} />
          {picked && <button type="button" onClick={() => {
            setPicked(null);
            setOff(false);
            firstKind.current?.focus();
          }}>Zrušit výběr</button>}
        </div>
      </div>
    </section>
  );
}
