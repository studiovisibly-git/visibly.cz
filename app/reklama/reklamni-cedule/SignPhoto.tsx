"use client";

import Link from "next/link";
import { useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import type { SignDetailPage } from "@/lib/types";
import detail from "@/components/ServiceDetail.module.css";
import s from "./Sign.module.css";

export function SignPhoto({ media, project }: { media: SignDetailPage["heroMedia"]; project: string }) {
  const [detailView, setDetail] = useState(false);
  return (
    <figure className={detail.installation} data-pilot-enter>
      <button type="button" className={s.photo} aria-pressed={detailView} aria-label="Detail distančního úchytu"
        onClick={() => setDetail(!detailView)}>
        <Media media={media} priority parallax={false} sizes={detailView ? "1100px" : "(max-width: 800px) 96vw, 52vw"} />
        <span className={s.zoom} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="8" cy="8" r="6.5" /><path d="M13 13l6 6M4 8h8" />{!detailView && <path d="M8 4v8" />}
          </svg>
          {detailView ? "Celá cedule" : "Detail úchytu"}
        </span>
      </button>
      <figcaption className={s.caption}>
        <Link className="arrow-link" href={`/realizace/${project}`}><LinkLabel>{media.label}</LinkLabel></Link>
        <p>Čtyři distanční úchyty drží desku kousek od betonové stěny.</p>
      </figcaption>
    </figure>
  );
}
