"use client";

import Link from "next/link";
import { useState } from "react";
import { PRIMARY_VIEW, productImage, productPath, type MalfiniProduct } from "@/lib/malfini";
import { useMalfiniPrice } from "@/lib/malfini-prices";
import { VariantToggle } from "./TextileSelection";
import { LinkLabel } from "./LinkLabel";
import s from "./TextileCard.module.css";

const czk = new Intl.NumberFormat("cs-CZ", { style: "currency", currency: "CZK" });
export const formatPrice = (value: number) => czk.format(value);

export function TextileCard({ product, color, colorName, brand, preview }: {
  product: MalfiniProduct; color: string; colorName: string; brand?: string; preview?: boolean;
}) {
  const [view, setView] = useState(PRIMARY_VIEW);
  const { ref, price } = useMalfiniPrice(product.code, color);
  const count = product.colors.length;

  return (
    <article className={s.item} data-pilot-enter={preview ? undefined : "card"}>
      <Link ref={ref} className={`cat-card ${s.card}`} prefetch={false} scroll={preview ? undefined : false}
        href={productPath(product.code, color)}>
        <span className={`cat-card__img ${s.image}`}>
          <strong className="cat-card__price">{price === undefined ? "Načítám cenu…" : price ? <>od {formatPrice(price.value)}</> : "Cena na dotaz"}</strong>
          <img src={productImage(product.code, color, view, 480)} alt={colorName}
            loading="lazy" decoding="async" width="480" height="480"
            onError={() => view === PRIMARY_VIEW && setView("a")} />
        </span>
        <span className={s.copy}>
          <span className="cat-card__sub">{product.subName}</span>
          <span className="cat-card__name">{product.name}</span>
          <span className="cat-card__meta">{brand && <>{brand} · </>}kód {product.code}</span>
          <span className="cat-card__meta">{colorName || color} · {count} {count === 1 ? "barva" : count < 5 ? "barvy" : "barev"}</span>
        </span>
        <span className={s.action}>
          <span className="arrow-link"><LinkLabel>Vybrat barvu</LinkLabel></span>
        </span>
      </Link>
      <VariantToggle compact product={product} color={color} colorName={colorName} />
    </article>
  );
}
