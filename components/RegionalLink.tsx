"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ComponentProps } from "react";
import { useProductInquiry } from "@/lib/product-inquiry";
import { cityForOrder, printPurpose, withRegion } from "@/lib/region-order";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

// Na mapě je Ostrava výchozí ukázkou. Do dalších kroků patří až výslovný výběr.
export function MapLink(props: Props) {
  const request = useProductInquiry();
  const city = request?.startsWith("/kontakt?misto=")
    ? new URLSearchParams(request.split("?")[1].split("#")[0]).get("misto") : null;
  return <Link {...props} href={withRegion(props.href, city)} />;
}

// Statická stránka má i bez JS plnohodnotný odkaz. Město cestuje jen
// v odkazech na další krok, mimo tuto cestu se k jiným zakázkám nepřidá.
export function RegionalLink(props: Props) {
  return <Suspense fallback={<Link {...props} />}><OrderLink {...props} /></Suspense>;
}

function OrderLink(props: Props) {
  const params = useSearchParams();
  return <Link {...props} href={withRegion(props.href, cityForOrder(params), printPurpose(params))} />;
}
