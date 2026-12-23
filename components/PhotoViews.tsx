"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { mountPhotoSwipe } from "@/components/photoSwipe";
import styles from "./ServiceHub.module.css";

type PhotoViewsProps<Id extends string> = {
  name: string;
  legend: string;
  views: { id: Id; label: string; src: string; alt: string }[];
  initial: Id;
  project?: { href: string; label: string };
  onViewChange?: (id: Id) => void;
  children?: ReactNode;
};

export function PhotoViews<Id extends string>({ name, legend, views, initial, project, onViewChange, children }: PhotoViewsProps<Id>) {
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
            <input type="radio" name={name} id={`${name}-${id}`} className="sr-only" defaultChecked={id === initial}
              onChange={() => onViewChange?.(id)} />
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
      {(project || children) && <figcaption>
        {project ? <Link href={project.href} className="arrow-link">
          <LinkLabel>{project.label}</LinkLabel>
        </Link> : children}
      </figcaption>}
    </figure>
  );
}
