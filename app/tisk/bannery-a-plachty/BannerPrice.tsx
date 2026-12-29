"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import hub from "@/components/ServiceHub.module.css";
import sizes from "@/components/SizeStudy.module.css";
import { bannerOrder, defaultBanner, readBannerConfig, type BannerConfig } from "@/lib/banner-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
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
                  maxLength={name === "quantity" ? 4 : 7} onFocus={e => e.target.select()}
                  onChange={e => change({ [name]: e.target.value })} />
              </label>)}
          </div>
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
        </div>
        <div className={s.total} data-pilot-enter>
          <div aria-live="polite" aria-atomic="true">
            {order ? <>
              <h3>{order.count} ks{order.count > 1 ? " celkem" : ""} · {order.area} m² tisku{config.finish === "oka" && ` · ${order.hem} m lemu`}</h3>
              <p>{order.eyelets ? `Na jednu plachtu počítáme přibližně ${order.eyelets} ${order.eyelets === 4 ? "oka" : "ok"}. Polohu doladíme podle úchytů.` :
                config.finish === "tunel" ? "V poptávce uveďte průměr tyče a stranu, na které má být tunel." :
                "Pošlete fotku místa. Navrhneme, jak plachtu upevnit."}{" "}
                {order.short > 320 ? "Plachtu rozdělíme na díly a před tiskem ukážeme polohu spojů." :
                  order.short === 320 ? "U šířky 3,2 m ověříme rezervu na zakončení." : ""}
              </p>
            </> : <p role="alert">Vyplňte šířku a výšku od 0,1 do 99 999,9 cm s nejvýš jedním desetinným místem a celý počet kusů od 1 do 9 999.</p>}
          </div>
          {order && <Link className="btn btn--solid btn--lg" prefetch={false} href={order.href}>{label}</Link>}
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
