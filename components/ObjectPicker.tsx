"use client";

import { useEffect, useState } from "react";
import { objectInquiry, objectNames, type PrintObject } from "@/lib/print-objects";
import { registerProductInquiry } from "@/lib/product-inquiry";
import type { LinkItem } from "@/lib/types";
import { InquiryButton } from "./FinalCta";
import { Media } from "./Media";
import styles from "./ServiceDetail.module.css";

const examples: { id: PrintObject; src: string; alt: string; note: string }[] = [
  {
    id: "propisky", src: "/images/potisk-predmetu-propisky.webp",
    alt: "Modrá a bílá propiska s logem na klipu",
    note: "Logo na plochý klip, web na bok propisky.",
  },
  {
    id: "metry", src: "/images/potisk-predmetu-metry.webp",
    alt: "Logo na krytu svinovacího metru a přes bok složeného metru",
    note: "Číslo servisu na svinovací metr, dlouhý nápis na skládací.",
  },
  {
    id: "cedulky", src: "/images/potisk-predmetu-cedulky.webp",
    alt: "Modré kovové cedulky s bílými čísly 12 a 13",
    note: "Čísla na dveře, jména na stoly nebo značky na skříňky.",
  },
  {
    id: "privesky", src: "/images/potisk-predmetu-privesky.webp",
    alt: "Barevné logo s průhledným okrajem na přívěsku z plexiskla",
    note: "Číslo pokoje nebo poznávací značka firemního auta.",
  },
  {
    id: "elektronika", src: "/images/potisk-predmetu-elektronika.webp",
    alt: "Stejné logo na bílé powerbance a modrém USB disku",
    note: "Firemní logo na jedné straně, jméno kolegy na druhé.",
  },
  {
    id: "kryty", src: "/images/potisk-predmetu-kryty.webp",
    alt: "Oranžová kresba horských hřebenů na modrém krytu telefonu",
    note: "Fotka nebo ilustrace přes celou rovnou zadní plochu.",
  },
  {
    id: "plakety", src: "/images/potisk-predmetu-plakety.webp",
    alt: "Čirá plaketa s modrou jedničkou a dvoubarevnou kresbou hor",
    note: "Trasa závodu, čas a jméno každého vítěze.",
  },
  {
    id: "stitky", src: "/images/potisk-predmetu-stitky.webp",
    alt: "Hliníkové štítky s logem a sériovými čísly A-01 a A-02",
    note: "Na každý stroj jiné sériové číslo nebo QR kód k návodu.",
  },
];

export function ObjectPicker({ quote }: { quote: LinkItem }) {
  const [picked, setPicked] = useState<PrintObject[]>([]);
  const selected = objectInquiry(picked);
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  return (
    <>
      <fieldset className={`${styles.choices} ${styles.picker}`} data-pilot-sequence>
        <legend className="sr-only">Předměty k potisku</legend>
        {examples.map(({ id, src, alt, note }) => (
          <div className={styles.choice} key={id} data-pilot-enter="circle">
            <Media media={{ src, alt, variant: "circle", label: objectNames[id] }}
              sizes="(max-width: 760px) 42vw, (max-width: 1240px) 22vw, 270px" />
            <h3>
              <label>
                <input type="checkbox" value={id} checked={picked.includes(id)} className="sr-only"
                  aria-describedby={`napad-${id}`}
                  onChange={event => setPicked(event.target.checked ? [...picked, id] : picked.filter(key => key !== id))} />
                <span className={styles.check} aria-hidden="true" />
                {objectNames[id]}
              </label>
            </h3>
            <p id={`napad-${id}`}>{note}</p>
          </div>
        ))}
      </fieldset>
      <div className={styles.selection} data-pilot-enter data-inquiry-clearance="">
        <div aria-live="polite">
          {selected ? <><p>{picked.map(id => objectNames[id]).join(" · ")}</p>
            <button type="button" onClick={() => setPicked([])}>Zrušit výběr</button></>
            : <p>Máte jiný předmět? Stačí nám poslat fotku.</p>}
        </div>
        <InquiryButton {...quote} />
      </div>
    </>
  );
}
