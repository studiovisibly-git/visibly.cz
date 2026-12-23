"use client";

import { useEffect, useState } from "react";
import { InquiryButton } from "@/components/FinalCta";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { vehicleInquiryUrl, type VehicleScope } from "@/lib/poptavka";
import type { LinkItem, VehicleDetailPage } from "@/lib/types";
import type { WrapOption } from "@/lib/vehicle-wrap";
import { VehicleProfile } from "./VehicleProfile";
import styles from "./vehicle.module.css";

type SelectorProps = {
  slug: VehicleDetailPage["slug"];
  options: WrapOption[];
  quote: LinkItem;
};

export function VehicleSelector({ slug, options, quote }: SelectorProps) {
  const [scope, setScope] = useState<VehicleScope | null>(null);
  const selected = options.find(item => item.id === scope);
  const href = scope ? vehicleInquiryUrl(slug, scope) : quote.href;

  useEffect(() => {
    if (scope) return registerProductInquiry(href);
  }, [scope, href]);

  return (
    <>
      <fieldset className={styles.options} data-pilot-sequence="">
        <legend className="sr-only">Rozsah polepu pro nezávaznou poptávku</legend>
        {options.map(({ id, label, price, time, text }) => (
          <label key={id} className={styles.option} data-pilot-enter>
            <input type="radio" name="rozsah" value={id} className="sr-only"
              checked={id === scope} onChange={() => setScope(id)} />
            <VehicleProfile van={slug === "polepy-dodavek"} scope={id} />
            <span className={styles.name}>{label}<span aria-hidden="true" /></span>
            <span className={styles.cost}>
              <span><span>Orientační cena</span> {price}</span>
              <span><span>Čas v dílně</span> {time}</span>
            </span>
            <span className={styles.note}>{text}</span>
          </label>
        ))}
      </fieldset>
      <div className={styles.selection} data-inquiry-clearance="" data-inline-inquiry="" data-pilot-enter>
        <div>
          <p aria-live="polite">
            {selected ? <>{selected.label} přeneseme do poptávky.</> : "Rozsah můžete vybrat teď nebo si nechat poradit."}
          </p>
          {selected && <button type="button" onClick={() => setScope(null)}>Zrušit výběr</button>}
        </div>
        <InquiryButton label={quote.label} href={href} />
      </div>
    </>
  );
}
