"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useDateValidity } from "@/components/useDateValidity";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { InquiryButton } from "@/components/FinalCta";
import { outdoorCm, outdoorCount, outdoorDate, outdoorUrl, type OutdoorOrder } from "@/lib/outdoor-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { Campaign } from "./Campaign";
import s from "./Outdoor.module.css";

const presets = [
  { kind: "billboard", label: "Billboard", width: "510", height: "240", material: "blueback" },
  { kind: "citylight", label: "Citylight", width: "118,5", height: "175", material: "backlit" },
  { kind: "jiny", label: "Jiná plocha", width: "", height: "", material: "nevim" },
] as const;
const cm = (n: number) => String(n).replace(".", ",");

function Artwork({ width, height, kind }: {
  width: number | null; height: number | null; kind: OutdoorOrder["kind"];
}) {
  const ratio = width && height ? width / height : 1.5;
  const vertical = ratio < 1;
  const original = vertical ? 118.5 / 175 : 510 / 240;
  const dimensions = {
    "--w": `${Math.min(100, 100 * ratio / 1.65)}%`,
    "--h": `${Math.min(100, 165 / ratio)}%`,
  } as CSSProperties;
  return (
    <div className={s.spec}>
      <div className={s.proof} data-pilot-enter>
        <div className={s.board} aria-hidden="true">
          {width && height ? (
            <div className={s.sheet} style={dimensions}>
              <span>{cm(width)} cm</span>
              <span>{cm(height)} cm</span>
              <div className={s.cut}>
                <Campaign vertical={vertical} crop />
              </div>
            </div>
          ) : <p>Doplňte oba rozměry pro náhled výřezu.</p>}
        </div>
      </div>
      <div className={s.paperSize} data-pilot-enter>
        <h3 className="h3" aria-live="polite">{width && height
          ? `PDF 1 ∶ 10 · ${cm(width / 10)} × ${cm(height / 10)} cm`
          : "Rozměr PDF podle zadání"}</h3>
        <p>Ukázka před přidáním spadávky. Rozměr, měřítko a přesahy vždy ověřte v technickém listu {kind === "citylight" ? "vitríny" : "plochy"}.</p>
        {width && height && Math.abs(ratio / original - 1) > .035 &&
          <p>Výřez se změnil. Před tiskem upravíme sazbu a polohu motivu podle šablony.</p>}
      </div>
    </div>
  );
}

export function Order() {
  const [order, setOrder] = useState<OutdoorOrder>({
    ...presets[0], count: "1", date: "", delivery: "nevim",
  });
  const { incompleteDate, dateProps } = useDateValidity();
  const [changed, setChanged] = useState(false);
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" }).format(new Date()));
  }, []);

  function update(next: Partial<OutdoorOrder>) {
    setChanged(true);
    setOrder(prev => ({ ...prev, ...next }));
  }

  const width = outdoorCm(order.width);
  const height = outdoorCm(order.height);
  const badWidth = !!order.width && !width;
  const badHeight = !!order.height && !height;
  const badCount = !!order.count && !outdoorCount(order.count);
  const badDate = incompleteDate || (!!order.date && (!outdoorDate(order.date) || order.date < today));
  const invalid = badWidth || badHeight || badCount || badDate;
  const href = outdoorUrl({ ...order, date: badDate ? "" : order.date });
  useEffect(() => changed && !invalid ? registerProductInquiry(href) : undefined, [changed, href, invalid]);

  return (
    <div className={s.order} data-pilot-controls="">
      <div className={s.choices} role="group" aria-label="Typ reklamní plochy" data-pilot-enter>
        {presets.map(preset => (
          <button type="button" key={preset.kind} aria-pressed={order.kind === preset.kind}
            onClick={() => { if (order.kind !== preset.kind) update(preset); }}>{preset.label}</button>
        ))}
      </div>
      <Artwork width={width} height={height} kind={order.kind} />
      <div className={s.fields}>
        <div className={s.pair} data-pilot-enter>
          <label>Šířka v cm
            <input name="width" inputMode="decimal" value={order.width} aria-invalid={badWidth} aria-describedby={badWidth ? "chyba-rozmeru" : undefined}
              onChange={event => update({ width: event.target.value })} />
          </label>
          <label>Výška v cm
            <input name="height" inputMode="decimal" value={order.height} aria-invalid={badHeight} aria-describedby={badHeight ? "chyba-rozmeru" : undefined}
              onChange={event => update({ height: event.target.value })} />
          </label>
          {(badWidth || badHeight) && <p role="alert" id="chyba-rozmeru">Zadejte kladný rozměr do 99 999,9 cm s nejvýše jedním desetinným místem.</p>}
        </div>
        <label data-pilot-enter>Materiál
          <select name="material" value={order.material} onChange={event => update({ material: event.target.value as OutdoorOrder["material"] })}>
            {order.kind !== "citylight" && <option value="blueback">Papír blueback pro výlep</option>}
            {order.kind !== "billboard" && <option value="backlit">Backlit pro podsvícení</option>}
            <option value="nevim">Podle zadání provozovatele</option>
          </select>
        </label>
        <div className={`${s.pair} ${s.when}`} data-pilot-enter>
          <label>Počet kusů
            <input name="count" inputMode="numeric" value={order.count} aria-invalid={badCount} aria-describedby={badCount ? "chyba-poctu" : undefined}
              onChange={event => update({ count: event.target.value })} />
          </label>
          <label>Datum výlepu
            <input type="date" name="date" value={order.date} min={today} aria-invalid={badDate}
              aria-describedby={badDate ? "chyba-vylep" : undefined} {...dateProps}
              onChange={event => update({ date: event.target.value })} />
          </label>
          {badCount && <p role="alert" id="chyba-poctu">Zadejte počet od 1 do 999 999 kusů.</p>}
          {badDate && <p id="chyba-vylep" role="alert">Vyplňte celé dnešní nebo budoucí datum výlepu, nebo nechte termín prázdný.</p>}
        </div>
        <label data-pilot-enter>Předání tisku
          <select name="delivery" value={order.delivery} onChange={event => update({ delivery: event.target.value as OutdoorOrder["delivery"] })}>
            <option value="nevim">Domluvíme se</option>
            <option value="vyroba">Vyzvednu v Opavě</option>
            <option value="vylep">Předat výlepové firmě</option>
          </select>
        </label>
        <p data-pilot-enter>Co zatím nevíte, nechte prázdné. V dalším kroku přidejte odkaz na požadavky provozovatele a tisková data.</p>
        <div data-pilot-enter>
          {invalid ? <CorrectInquiry sectionId="zadani" />
            : <InquiryButton label="Poptat tisk na reklamní plochu" href={href} />}
        </div>
      </div>
    </div>
  );
}
