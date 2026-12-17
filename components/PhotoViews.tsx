"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { mountPhotoSwipe } from "@/components/photoSwipe";
import styles from "./ServiceHub.module.css";

type PhotoViewsProps = {
  name: string;
  legend: string;
  views: { id: string; label: string; src: string; alt: string }[];
  initial: string;
  project?: { href: string; label: string };
};

export function PhotoViews({ name, legend, views, initial, project }: PhotoViewsProps) {
  const fieldset = useRef<HTMLFieldSetElement>(null);
  useEffect(() => {
    if (fieldset.current) return mountPhotoSwipe(fieldset.current);
  }, []);

  return (
    <figure className={styles.gallery} data-pilot-enter>
      <fieldset ref={fieldset} data-photo-views="">
        <legend className="sr-only">{legend}</legend>
        {views.map(({ id, label, src, alt }) => (
          <div key={id} className={styles.view}>
            <input type="radio" name={name} id={`${name}-${id}`} className="sr-only" defaultChecked={id === initial} />
            <label htmlFor={`${name}-${id}`}><span>{label}</span></label>
            <Media
              media={{ label, alt, variant: "square", src }}
              className={styles.shot}
              parallax={false}
              sizes="(max-width: 800px) 92vw, 48vw"
            />
          </div>
        ))}
      </fieldset>
      {project && <figcaption>
        <Link href={project.href} className="arrow-link">
          <LinkLabel>{project.label}</LinkLabel>
        </Link>
      </figcaption>}
    </figure>
  );
}
