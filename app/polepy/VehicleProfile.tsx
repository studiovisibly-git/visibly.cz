import Image from "next/image";
import type { CSSProperties } from "react";
import type { VehicleScope } from "@/lib/poptavka";
import styles from "./vehicle.module.css";

const descriptions = {
  logo: "s logem Visibly na bílém laku",
  castecny: "s logem Visibly a duhovou fólií na zadní části vozu",
  celopolep: "s logem Visibly a duhovým polepem celé karoserie",
};

export function VehicleProfile({ van, scope }: { van: boolean; scope: VehicleScope }) {
  const src = `/images/polepy/${van ? "ford-transit" : "skoda-octavia"}-${scope}.webp`;
  return (
    <span className={styles.lane}>
      <span className={styles.vehicle} data-van={van || undefined}
        style={{ "--photo": `url("${src}")` } as CSSProperties}>
        <Image src={src} width={van ? 780 : 1024} height={van ? 410 : 472}
          alt={`${van ? "Ford Transit" : "Škoda Octavia Combi"} ${descriptions[scope]}`}
          unoptimized loading="eager" fetchPriority="low"
          onLoad={event => { event.currentTarget.dataset.ready = ""; }}
          onError={event => { event.currentTarget.dataset.ready = "error"; }} />
        <span className={styles.mark} aria-hidden="true" />
      </span>
    </span>
  );
}
