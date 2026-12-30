import type { CSSProperties } from "react";
import type { BoardConfig } from "@/lib/board-order";
import styles from "./BoardFace.module.css";

export function BoardFace({ material = "poradit", className = "" }: {
  material?: BoardConfig["material"]; className?: string;
}) {
  return (
    <div className={`${styles.face} ${className}`} style={material === "poradit" ? undefined : {
      "--panel-photo": `url("/images/desky-uv/${material}.webp")`,
    } as CSSProperties}>
      <img src="/images/desky-uv/lednacek.webp" alt="" loading="lazy" decoding="async" />
    </div>
  );
}
