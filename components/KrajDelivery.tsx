"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { citiesByRegion, regionInquiryUrl, withRegion } from "@/lib/region-order";
import { INQUIRY_URL } from "@/lib/site";
import { LinkLabel } from "./LinkLabel";
import { RegionMap, destinationFor } from "./RegionMap";
import sheet from "./SheetFields.module.css";
import styles from "./KrajDelivery.module.css";

const products = [
  { title: "Reklamní plachta", detail: "Rozměr a uchycení", photo: "technologie/vzorek-oko", href: "/tisk/bannery-a-plachty#cena" },
  { title: "Samolepicí fólie", detail: "Rozměr a laminace", photo: "technologie/solvent-role-media", href: "/technologie/solventni-tisk#kalkulace" },
  { title: "Tisk na desku", detail: "Materiál a tloušťka", photo: "technologie/vzorek-sendvicove-desky", href: "/technologie/uv-tisk-na-desky#kalkulace" },
  { title: "Více výrobků pro pobočky", detail: "Ruční zadání nebo vložení z Excelu", photo: "agentury/zasilky", href: "/pro-agentury#zadani" },
];

export function KrajDelivery() {
  const [choice, setChoice] = useState<string | null>(null);
  const city = choice ?? "Ostrava";
  const destination = destinationFor(city);
  const href = choice ? regionInquiryUrl("moravskoslezsky-kraj", choice) : INQUIRY_URL;

  useEffect(() => {
    if (choice) return registerProductInquiry(href);
  }, [choice, href]);

  return (
    <div className={styles.delivery} data-pilot-controls="" data-inquiry-clearance="">
      <div data-pilot-enter className={styles.chart}>
        <RegionMap selected={choice} onSelect={setChoice} preview="Ostrava" />
        <p className={styles.caption}>
          {choice ? "Rozvoz" : "Ukázka rozvozu"}
          <strong>{city === "Opava" ? "Po Opavě" : `Opava → ${city}`}</strong>
        </p>
      </div>
      <div className={styles.details} data-pilot-enter>
        <label className={sheet.stock}>
          Město dodání nebo montáže
          <select value={choice ?? ""} onChange={event => setChoice(event.target.value || null)}>
            <option value="">Vyberte město</option>
            {citiesByRegion.map(region => (
              <optgroup key={region.name} label={region.name}>
                {region.cities.map(name => <option key={name} value={name}>{name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <p aria-live="polite" aria-atomic="true">
          {!choice ? "Zvolte město na mapě nebo v seznamu. Přidáme ho k zadání tisku."
            : city === "Opava" ? "Zakázku rozvezeme po Opavě. Vyzvednout si ji můžete i u nás v dílně."
            : `Zajistíme dopravu ${destination} i montáž na místě. Způsob předání si vyberete u výrobku.`}
        </p>
        <nav className={styles.products} aria-label="Vybrat výrobek a zadat rozměry">
          {products.map(({ title, detail, photo, href }) => (
            <Link key={href} href={withRegion(href, choice)} prefetch={false}>
              <Image src={`/images/${photo}.webp`} alt="" width={54} height={54} />
              <span>
                <span className="link-label">{title}</span>
                <small>{detail}</small>
              </span>
              <span className="arr" aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <div className={styles.actions}>
          <Link className="btn btn--solid btn--lg" href={href} prefetch={false}>Poptat dopravu nebo montáž</Link>
          <Link className="arrow-link" href={INQUIRY_URL}><LinkLabel>Jiná obec? Napište nám kam.</LinkLabel></Link>
        </div>
      </div>
    </div>
  );
}
