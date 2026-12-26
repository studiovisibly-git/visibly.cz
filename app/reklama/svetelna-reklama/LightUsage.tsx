"use client";

import { useState } from "react";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import shared from "@/components/SizeStudy.module.css";
import styles from "./LightUsage.module.css";

const number = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 3 });
const money = new Intl.NumberFormat("cs-CZ", { style: "currency", currency: "CZK" });

function decimal(input: string, min: number, max: number) {
  const text = input.trim();
  if (!/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.]\d{1,2})?$/.test(text)) return null;
  const value = Number(text.replace(/\s/g, "").replace(",", "."));
  return value >= min && value <= max ? value : null;
}

export function LightUsage() {
  const [power, setPower] = useState("100");
  const [hours, setHours] = useState(6);
  const [price, setPrice] = useState("");
  const watts = decimal(power, 1, 100000);
  const rate = decimal(price, 0, 1000);
  const invalidPrice = price.trim() !== "" && rate === null;
  const kWh = watts === null ? null : watts * hours * 30 / 1000;
  const usage = kWh === null ? "–" : number.format(kWh);

  return (
    <section id="spotreba" className={`container ${hub.handover}`} data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Kolik elektřiny spotřebuje nápis?" circleMotion
        text="Upravte modelový příklad podle své provozovny. Počítejte s příkonem celé sestavy včetně napájecího zdroje." />
      <div className={`${hub.places} ${styles.grid}`} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <div className={`${shared.pair} ${styles.inputs}`}>
            <label>Příkon sestavy (W)
              <input id="prikon" inputMode="decimal" autoComplete="off" value={power}
                aria-invalid={watts === null} aria-describedby={watts === null ? "chyba-prikon" : undefined}
                onFocus={e => e.currentTarget.select()} onChange={e => setPower(e.currentTarget.value)} />
            </label>
            <label>Cena za kWh (Kč)
              <input id="cena-kwh" inputMode="decimal" autoComplete="off" value={price} placeholder="Volitelně"
                aria-invalid={invalidPrice} aria-describedby={invalidPrice ? "chyba-cena" : undefined}
                onChange={e => setPrice(e.currentTarget.value)} />
            </label>
          </div>
          {watts === null && <small className={styles.error} id="chyba-prikon">Zadejte příkon od 1 do 100 000 W, nejvýše na dvě desetinná místa.</small>}
          {invalidPrice && <small className={styles.error} id="chyba-cena">Zadejte cenu od 0 do 1 000 Kč, nejvýše na dvě desetinná místa.</small>}
          <div className={styles.time}>
            <label htmlFor="doba-sviceni">Doba svícení denně</label>
            <strong>{number.format(hours)} h</strong>
            <input id="doba-sviceni" type="range" min="0" max="24" step="0.5" value={hours}
              aria-valuetext={`${number.format(hours)} h`} onChange={e => setHours(e.currentTarget.valueAsNumber)} />
            <span aria-hidden="true">0 h</span><span aria-hidden="true">24 h</span>
          </div>
        </div>
        <div className={styles.result} data-pilot-enter>
          <h3>Spotřeba za 30 dní</h3>
          <output htmlFor="prikon doba-sviceni cena-kwh" aria-atomic="true" aria-label="Spotřeba a cena za 30 dní">
            <strong className={usage.length > 6 ? styles.wide : undefined}>{usage} kWh</strong>
            {kWh !== null && rate !== null && <span>Za elektřinu přibližně <b>{money.format(kWh * rate)}</b></span>}
          </output>
          {kWh !== null && !invalidPrice && <p>{rate === null
            ? "Doplňte cenu za kilowatthodinu z vyúčtování a uvidíte i náklady na svícení."
            : "Odhad vychází ze stálého příkonu po celou dobu svícení. Měsíční paušál za odběrné místo nezahrnuje."}</p>}
        </div>
      </div>
    </section>
  );
}
