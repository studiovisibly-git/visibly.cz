"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ProductView } from "./ProductView";
import type { MalfiniColor, MalfiniDetail, MalfiniProduct } from "@/lib/malfini";

/** Zachycená trasa zachová filtr a pozici katalogu; nativní dialog zajistí focus trap. */
export function ProductModal({ product, colors, brand, color, detail }: {
  product: MalfiniProduct;
  colors: Record<string, MalfiniColor>;
  brand?: string;
  color: string;
  detail: MalfiniDetail | null;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    router.back();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="catalog-dialog" aria-label={`${product.subName} ${product.name}`}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
      }}>
      <div className="catalog-dialog__top"><span>Vybraný model</span><button ref={closeRef} type="button" onClick={close} aria-label="Zavřít detail modelu">Zavřít <span aria-hidden="true">×</span></button></div>
      <div className="catalog-dialog__body prod">
        <ProductView key={product.code} product={product} colors={colors} brand={brand} initialColor={color} initialDetail={detail} onContinue={close} />
      </div>
    </dialog>
  );
}
