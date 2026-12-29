"use client";

import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { useEffect, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import hub from "@/components/ServiceHub.module.css";
import sizes from "@/components/SizeStudy.module.css";
import { bannerOrder, defaultBanner, readBannerConfig, type BannerConfig } from "@/lib/banner-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { bannerCount, printDimension } from "@/lib/print-size";
import { BannerPreview } from "./BannerPreview";
import s from "./Planner.module.css";

const fields = [["width", "Šířka v cm"], ["height", "Výška v cm"], ["quantity", "Počet kusů"]] as const;
const samples = [
  { title: "Plot 2 × 1 m", place: "plot", width: "200", height: "100", material: "plna" },
  { title: "Fasáda 4 × 2 m", place: "fasada", width: "400", height: "200", material: "plna" },
  { title: "Lešení 6 × 3 m", place: "leseni", width: "600", height: "300", material: "sitovina" },
] as const;

function Options<T extends string>({ name, label, options, value, onChange }: {
  name: string; label: string; options: Record<T, string>; value: T; onChange: (choice: T) => void;
}) {
  return (
    <fieldset className={s.options}>
      <legend>{label}</legend>
      {(Object.keys(options) as T[]).map(key => (
        <label key={key}>
          <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} />
          {options[key]}
        </label>
      ))}
    </fieldset>
  );
}

export function BannerPrice({ label }: { label: string }) {
  const [config, setConfig] = useState(defaultBanner);
  const [edited, setEdited] = useState(false);
  const [fromOstrava, setFromOstrava] = useState(false);
  const order = bannerOrder(config);
  const selected = edited && order?.href;
  const errors = {
    width: !printDimension(config.width), height: !printDimension(config.height),
    quantity: !bannerCount(config.quantity),
  };
  const invalid = fields.find(([name]) => errors[name])?.[0];

  const change = (patch: Partial<BannerConfig>) => {
    setConfig(prev => ({ ...prev, ...patch }));
    setEdited(true);
  };

  useEffect(() => {
    const incoming = readBannerConfig(new URLSearchParams(location.search));
    if (incoming) {
      setConfig(incoming);
      setFromOstrava(incoming.ostrava);
      setEdited(true);
    }
  }, []);
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  return (
    <section className={`container ${hub.handover}`} id="cena" aria-labelledby="cena-title" data-pilot-sequence="reading">
      <h2 className="h2" id="cena-title" data-pilot-enter="heading">Jak bude vypadat váš banner?</h2>
      <div className={s.planner} data-pilot-controls="" data-inquiry-clearance="">
        <div className={s.samples} data-pilot-enter>
          <span>Příklady</span>
          {samples.map(({ title, ...sample }) => <button key={title} type="button" onClick={() => change(sample)}>{title}</button>)}
        </div>

        <div className={s.display} data-pilot-enter>
          <BannerPreview config={config} order={order} />
        </div>

        <div className={s.fields} data-pilot-enter>
          <div className={s.dimensions}>
            {fields.map(([name, title]) =>
              <label key={name}>{title}
                <input inputMode={name === "quantity" ? "numeric" : "decimal"} value={config[name]} autoComplete="off"
                  aria-invalid={errors[name]} aria-describedby={invalid === name ? "chyba-plachty" : undefined}
                  onFocus={e => e.target.select()}
                  onChange={e => change({ [name]: e.target.value })} />
              </label>)}
          </div>
          {invalid && <p className={s.error} id="chyba-plachty" role="alert">
            {invalid === "quantity" ? "Počet kusů zadejte celým číslem od 1 do 9 999."
              : (invalid === "width" ? "Šířku" : "Výšku") + " zadejte od 0,1 do 99 999,9 cm s nejvýš jedním desetinným místem."}
          </p>}
          {config.distance && <div className={s.distance}>
            Čitelnost ze vzdálenosti {config.distance} m
            <button type="button" onClick={() => change({ distance: undefined })}>Odebrat vzdálenost</button>
          </div>}
          <Options name="umisteni" label="Kam plachtu pověsíte?" value={config.place}
            options={{ plot: "Plot", fasada: "Fasáda", leseni: "Lešení" }} onChange={place => change({ place })} />
          <Options name="material" label="Materiál" value={config.material}
            options={{ plna: "Plná plachta", sitovina: "Síťovina", poradit: "Poradit" }} onChange={material => change({ material })} />
          <Options name="uchyceni" label="Uchycení" value={config.finish}
            options={{ oka: "Lem s oky", tunel: "Tunel na tyč", poradit: "Poradit" }} onChange={finish => change({ finish })} />
          {config.finish === "oka" &&
            <Options name="roztec" label="Rozestup ok po obvodu" value={config.spacing}
              options={{ "25": "Do 25 cm", "50": "Do 50 cm", poradit: "Poradit" }} onChange={spacing => change({ spacing })} />}
          <Options name="predani" label="Předání" value={config.delivery}
            options={{ odber: "Odběr v Opavě", doprava: "Doprava", montaz: "S montáží" }} onChange={delivery => change({ delivery })} />
          {fromOstrava && <label className={s.city}>
            <input type="checkbox" checked={config.ostrava} onChange={e => change({ ostrava: e.target.checked })} />
            Plachta bude v Ostravě
          </label>}
          <div className={s.total}>
            <h3 className="sr-only">Souhrn zakázky</h3>
            <div aria-live="polite" aria-atomic="true">
              {order ? <>
                <dl className={s.figures}>
                  <div><dt>Počet</dt><dd>{order.count.toLocaleString("cs-CZ")} ks</dd></div>
                  <div><dt>Tisk celkem</dt><dd>{order.area} m²</dd></div>
                  {config.finish === "oka" && <div><dt>Lem celkem</dt><dd>{order.hem} m</dd></div>}
                </dl>
                <p>{order.eyelets
                  ? `Na jednu plachtu vychází přibližně ${order.eyelets.toLocaleString("cs-CZ")} ${order.eyelets === 4 ? "oka" : "ok"}.`
                  : config.finish === "tunel" ? "Připište do poptávky průměr tyče a stranu, na které má být tunel."
                  : config.finish === "oka" ? "Rozestup ok navrhneme podle místa a způsobu uchycení."
                  : "Pošlete fotku místa. Navrhneme, jak plachtu upevnit."}{" "}
                  {order.short > 320 ? "Před tiskem vám ukážeme, kudy povedou spoje." :
                    order.short === 320 ? "U šířky 3,2 m ověříme rezervu na zakončení." : ""}
                </p>
              </> : null}
            </div>
            {order ? <RegionalLink className="btn btn--solid btn--lg" prefetch={false} href={order.href}>{label}</RegionalLink>
              : <CorrectInquiry sectionId="cena" describedBy="chyba-plachty" />}
          </div>
        </div>
      </div>
      <div className={sizes.methods} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Z Opavy do Ostravy i po kraji</LinkLabel></Link>
          <p>Hotovou plachtu si můžete vyzvednout u nás na Komárovské 2662/2 v Opavě. Do Ostravy i po celém Moravskoslezském kraji domluvíme dopravu a montáž. Obojí v nabídce uvidíte zvlášť.</p>
        </div>
        <div data-pilot-enter>
          <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Tisk pro agentury a grafická studia</LinkLabel></Link>
          <p>Chystáte kampaň pro víc poboček? Pošlete PDF a rozpis motivů, kusů a adres. Plachty můžeme doručit přímo vašim klientům v neutrálním balení s vaším dodacím listem.</p>
        </div>
      </div>
    </section>
  );
}
