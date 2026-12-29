"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { InquiryButton } from "@/components/FinalCta";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import type { LinkItem } from "@/lib/types";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { interiorWrapUrl, wrapArea, wrapCm, wrapCount, type InteriorWrap } from "@/lib/interior-wrap";
import { Office } from "./Office";
import { Privacy, films } from "./Privacy";
import s from "./Interior.module.css";
import art from "./Office.module.css";

type Surface = InteriorWrap["surface"];
const surfaces = {
  sklo: {
    title: "Sklo", label: "Jak změřit pás na skle?",
    help: "Změřte šířku mezi rámy a výšku požadovaného polepu. Do fotky vyznačte, jak vysoko nad podlahou má začínat. Skla různých velikostí rozepište v poptávce.",
  },
  stena: {
    title: "Stěna", label: "Bude fólie držet na malbě?",
    help: "Vyfoťte povrch zblízka a napište, kdy jste malovali. U zrnité stěny ověříme přilnavost na malém vzorku. Změřte prostor pro celý nápis včetně mezer.",
  },
  dvere: {
    title: "Dveře", label: "Kam přijde označení?",
    help: "Vyfoťte celé dveře i s klikou. Připište materiál, stranu dveří a velikost nápisu. Při více číslech stačí připojit seznam místností.",
  },
};
const initial: InteriorWrap = {
  surface: "sklo", film: "mlecna", width: "", height: "", count: "1", access: "domluva", rented: false,
};

function Application({ surface, film }: Pick<InteriorWrap, "surface" | "film">) {
  const panel = useRef<HTMLDivElement>(null);
  const [replay, setReplay] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= .35) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: .35 });
    observer.observe(panel.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={art.demo}>
      <div ref={panel} data-pilot-enter>
        <div key={`${surface}-${film}-${replay}`} data-apply={surface} data-running={visible} className={art.installation}>
          <Office focus={surface} film={film} />
          <span className={art.roll} aria-hidden="true" />
        </div>
        <div className={art.under}>
          <span>Vizualizace polepu</span>
          <button type="button" className={art.replay} onClick={() => setReplay(n => n + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 11a9 9 0 1 1 2.4 7M3 4v7h7" />
            </svg>
            Přehrát lepení
          </button>
        </div>
      </div>
      <div className={s.tip} data-pilot-enter>
        <h3 className="h3">{surfaces[surface].label}</h3>
        <p>{surfaces[surface].help}</p>
      </div>
    </div>
  );
}

export function Planner({ quote, children }: { quote: LinkItem; children: ReactNode }) {
  const [order, setOrder] = useState(initial);
  const [changed, setChanged] = useState(false);
  const { surface, width, height, count, film } = order;
  const badWidth = !!width && !wrapCm(width);
  const badHeight = !!height && !wrapCm(height);
  const badCount = !!count && !wrapCount(count);
  const invalid = badWidth || badHeight || badCount;
  const total = wrapArea(width, height, count);
  const href = interiorWrapUrl(order);
  useEffect(() => changed && !invalid ? registerProductInquiry(href) : undefined, [changed, href, invalid]);
  function update(patch: Partial<InteriorWrap>) {
    setChanged(true);
    setOrder(prev => ({ ...prev, ...patch }));
  }

  return (
    <>
      <Privacy film={film} choose={next => update({ surface: "sklo", film: next })} />
      {children}
      <section id="zadani" className={`container ${hub.handover}`} data-pilot-sequence="reading"
        data-inquiry-clearance="" data-pilot-controls="">
        <SectionHead title="Co chcete polepit?" circleMotion />
        <div className={s.order}>
          <div className={s.pills} role="group" aria-label="Povrch pro polep" data-pilot-enter>
            {(Object.keys(surfaces) as Surface[]).map(key =>
              <button type="button" key={key} aria-pressed={surface === key}
                onClick={() => update({ surface: key })}>{surfaces[key].title}</button>)}
          </div>
          <Application surface={surface} film={film} />
          <div className={s.fields}>
            <div className={s.inputs} data-pilot-enter>
              {surface === "sklo" &&
                <label>Provedení na skle
                  <select name="film" value={film} onChange={event => update({ film: event.target.value as InteriorWrap["film"] })}>
                    <option value="mlecna">{films.mlecna.name}</option>
                    <option value="pruhy">Čiré pásy v mléčné fólii</option>
                    <option value="motiv">Řezaný motiv z mléčné fólie</option>
                  </select>
                </label>}
              <fieldset>
                <legend>Rozměry jednoho polepu</legend>
                <div className={s.trio}>
                  <label>Šířka v cm
                    <input name="width" value={width} inputMode="decimal" placeholder="např. 120" aria-invalid={badWidth} aria-describedby={badWidth ? "chyba-rozmeru" : undefined}
                      onChange={event => update({ width: event.target.value })} />
                  </label>
                  <label>Výška v cm
                    <input name="height" value={height} inputMode="decimal" placeholder="např. 80" aria-invalid={badHeight} aria-describedby={badHeight ? "chyba-rozmeru" : undefined}
                      onChange={event => update({ height: event.target.value })} />
                  </label>
                  <label>Počet kusů
                    <input name="count" value={count} inputMode="numeric" aria-invalid={badCount} aria-describedby={badCount ? "chyba-poctu" : undefined}
                      onChange={event => update({ count: event.target.value })} />
                  </label>
                </div>
                {(badHeight || badWidth) && <p role="alert" id="chyba-rozmeru">Zadejte rozměr od 0,1 do 9 999,9 cm s nejvýše jedním desetinným místem.</p>}
                {badCount && <p role="alert" id="chyba-poctu">Zadejte celý počet od 1 do 999 kusů.</p>}
              </fieldset>
              <div className={s.total}>
                <span>Celková plocha</span>
                <output>{total || "—"}</output>
              </div>
              <label>Čas montáže
                <select name="access" value={order.access} onChange={event => update({ access: event.target.value as InteriorWrap["access"] })}>
                  <option value="domluva">Domluvíme se</option>
                  <option value="provoz">Za provozu</option>
                  <option value="mimo">Mimo provozní dobu</option>
                </select>
              </label>
              <label className={s.check}>
                <input type="checkbox" checked={order.rented} onChange={event => update({ rented: event.target.checked })} />
                Prostor mám v pronájmu
              </label>
            </div>
            <div data-pilot-enter>
              <p>{order.rented ? "Připište, kdy budete polep sundávat a v jakém stavu musíte prostor vrátit." : "Neznáte přesné míry? Stačí odhad. Cenu ovlivní i členitost grafiky a přístup na místo."} V dalším kroku můžete přidat odkaz na fotky.</p>
              {invalid ? <CorrectInquiry sectionId="zadani" describedBy={badWidth || badHeight ? "chyba-rozmeru" : "chyba-poctu"} />
                : <InquiryButton label={quote.label} href={href} />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
