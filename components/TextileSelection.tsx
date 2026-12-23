"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CATALOG_PATH, productImage, type MalfiniProduct } from "@/lib/malfini";
import { registerProductInquiry } from "@/lib/product-inquiry";
import {
  MAX_TEXTILES, TEXTILE_SELECTION_HREF, addTextileItem, removeTextileItem,
  sameVariant, useTextileSelection,
} from "@/lib/textile-selection";
import { LinkLabel } from "./LinkLabel";
import s from "./TextileSelection.module.css";

export function VariantToggle({ product, color, colorName, compact = false }: {
  product: MalfiniProduct; color: string; colorName: string; compact?: boolean;
}) {
  const items = useTextileSelection();
  const name = `${product.subName} ${product.name}`.trim();
  const variant = { code: product.code, name, color, colorName };
  const selected = items.find(item => sameVariant(item, variant));
  const full = !selected && items.length >= MAX_TEXTILES;
  const label = selected ? "Odebrat z výběru" : full ? "Výběr je plný" : "Přidat do výběru";
  const title = `${label} – ${name}, ${colorName || color}`;
  return (
    <button type="button" className={compact ? s.plus : s.add} aria-label={title} title={title}
      aria-pressed={Boolean(selected)} disabled={full}
      onClick={() => selected ? removeTextileItem(selected) : addTextileItem(variant)}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d={selected ? "M3 10l5 5L17 5" : "M10 3v14M3 10h14"} />
      </svg>
      {!compact && label}
    </button>
  );
}

/** Stejný výběr na službě, v katalogu i po návratu z detailu modelu. */
export function TextileSelection({ children }: { children?: ReactNode }) {
  const items = useTextileSelection();
  const pathname = usePathname();
  const inModal = pathname.startsWith(CATALOG_PATH + "/");
  useEffect(() => {
    if (items.length && !inModal) return registerProductInquiry(TEXTILE_SELECTION_HREF);
  }, [items.length, inModal]);

  return (
    <div aria-live="polite">
      {!items.length ? children : (
        <div className={s.selection}>
          <div className={s.summary}>
            <strong>Váš výběr ({items.length})</strong>
            <span>{items.length === MAX_TEXTILES ? "Výběr je plný. " : ""}Počty a velikosti doplníte v poptávce.</span>
          </div>
          <ul className={s.items}>
            {items.map(item => (
              <li key={item.code + ":" + item.color}>
                <button type="button" onClick={() => removeTextileItem(item)}
                  aria-label={`Odebrat ${item.name}, ${item.colorName || item.color}`}
                  title={`Odebrat ${item.name}, ${item.colorName || item.color}`}>
                  <img src={productImage(item.code, item.color, "c", 80)} alt="" width="44" height="44" />
                  <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
          <Link className="btn btn--solid" prefetch={false} href={TEXTILE_SELECTION_HREF}>
            <LinkLabel>Poptat výběr</LinkLabel>
          </Link>
        </div>
      )}
    </div>
  );
}
