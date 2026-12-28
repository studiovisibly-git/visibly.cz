import Image from "next/image";
import type { CSSProperties } from "react";
import type { VehicleScope } from "@/lib/poptavka";
import car from "@/app/polepy/vehicle.module.css";
import s from "./WrapBudget.module.css";

// Všechny tři snímky mají shodnou perspektivu a polohu kol. Bílý vůz
// zůstává na místě, další dvě vrstvy odkrývají jen nově polepenou část.
export function WrapPreview({ van, scope, intro }: { van: boolean; scope: VehicleScope; intro: boolean }) {
  const model = van ? "Ford Transit" : "Škoda Octavia Combi";
  const finish = { logo: "logo na bílém laku", castecny: "fólie na zadní části vozu", celopolep: "fólie přes celou karoserii" };
  const path = `/images/polepy/${van ? "ford-transit" : "skoda-octavia"}`;
  return (
    <div className={s.stage} role="img" aria-label={`Vizualizace polepu · ${model} · ${finish[scope]}`}>
      <div className={`${car.lane} ${s.lane}`}>
        <div className={`${car.vehicle} ${car.driving} ${s.vehicle}`} data-van={van || undefined}
          data-scope={scope} data-intro={intro || undefined} style={{ "--photo": `url("${path}-logo.webp")` } as CSSProperties}>
          {(["logo", "castecny", "celopolep"] as const).map(id => (
            <Image key={id} src={`${path}-${id}.webp`} alt="" unoptimized
              width={van ? 780 : 1024} height={van ? 410 : 472}
              loading="eager" fetchPriority={id === "castecny" ? "low" : "high"}
              className={id === "logo" ? undefined : id === "castecny" ? s.partial : s.full}
              onLoad={event => { event.currentTarget.dataset.ready = ""; }}
              onError={event => { event.currentTarget.dataset.ready = "error"; }} />
          ))}
          <span className={car.mark} />
          <span key={scope} className={s.glint} />
        </div>
      </div>
    </div>
  );
}
