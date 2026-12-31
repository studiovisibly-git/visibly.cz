import type { CSSProperties } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import type { MediaSpec } from "@/lib/types";
import styles from "./project.module.css";

/** Úvod galerie na realizaci i na detailu služby. Oba výřezy otevírají vlastní snímek. */
export function ProjectCover({ cover, detail, crop, label }: {
  cover: MediaSpec;
  detail?: Pick<MediaSpec, "src" | "label" | "alt">;
  crop?: CSSProperties;
  label: string;
}) {
  return (
    <div className={styles.cover} data-pilot-sequence=""
      style={cover.aspect ? { "--photo-ratio": Math.max(.8, cover.aspect) } as CSSProperties : undefined}>
      <a data-picture="" href={cover.src} aria-haspopup="dialog" data-pilot-enter
        aria-label={`Otevřít galerii – ${cover.label}`}>
        <Media priority media={{ ...cover, variant: "square" }} sizes="(max-width: 760px) 90vw, 46vw" parallax={false} />
        <span className={styles.plus} aria-hidden="true" />
      </a>
      {detail && <a className={styles.lens} style={crop} data-picture="" href={detail.src} data-pilot-enter="circle"
        aria-haspopup="dialog" aria-label={`Zvětšit detail – ${detail.label}`}>
        <Media priority media={{ ...detail, variant: "circle" }}
          sizes={crop ? "(max-width: 760px) 90vw, 46vw" : "(max-width: 760px) 26vw, 14vw"} />
      </a>}
      <a className="arrow-link" data-picture="" href={cover.src} aria-haspopup="dialog" data-pilot-enter>
        <LinkLabel>{label}</LinkLabel>
      </a>
    </div>
  );
}
