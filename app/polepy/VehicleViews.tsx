"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { mountPhotoSwipe } from "@/components/photoSwipe";
import styles from "./polepy.module.css";

const views = [
  { id: "pred", label: "Před polepem", src: "pred", alt: "Modrá dodávka s výstražnými pruhy a původním značením" },
  { id: "po", label: "Po polepu", src: "hero", alt: "Stejná dodávka v matné černé fólii s bílým logem WIT WIT na boku" },
  { id: "logo", label: "Zezadu", src: "logo", alt: "Bílé logo z řezané fólie na zádi a boku černé dodávky" },
];

export function VehicleViews() {
  const fieldset = useRef<HTMLFieldSetElement>(null);
  useEffect(() => {
    if (fieldset.current) return mountPhotoSwipe(fieldset.current);
  }, []);

  return (
    <figure className={styles.transformation}>
      <fieldset ref={fieldset} data-photo-views="">
        <legend className="sr-only">Proměna rozvozové dodávky WIT WIT</legend>
        {views.map(({ id, label, src, alt }) => (
          <div key={id} className={styles.view}>
            <input type="radio" name="pohled" id={`vuz-${id}`} className="sr-only" defaultChecked={id === "po"} />
            <label htmlFor={`vuz-${id}`}><span>{label}</span></label>
            <Media
              media={{ label, alt, variant: "square", src: `/images/realizace-witwit-${src}-optimized.jpg` }}
              className={styles.shot}
              parallax={false}
              sizes="(max-width: 800px) 92vw, 48vw"
            />
          </div>
        ))}
      </fieldset>
      <figcaption>
        <Link href="/realizace/witwit" className="arrow-link">
          <LinkLabel>Projekt WIT WIT</LinkLabel>
        </Link>
      </figcaption>
    </figure>
  );
}
