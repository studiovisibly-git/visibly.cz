"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { lowestPrice, type MalfiniPrice } from "./malfini";

type Prices = MalfiniPrice[] | null;

// Stejnou variantu může současně chtít karta i otevřený detail.
// Po dokončení dotazu se o další použití stará HTTP cache prohlížeče.
const pending = new Map<string, Promise<Prices>>();

function loadPrices(url: string) {
  const running = pending.get(url);
  if (running) return running;
  const request = fetch(url)
    .then(async (response): Promise<Prices> => response.ok ? response.json() : null)
    .catch(() => null)
    .finally(() => pending.delete(url));
  pending.set(url, request);
  return request;
}

/** undefined při načítání, null při nedostupnosti ceníku. */
export function useMalfiniPrices(
  code: string,
  color: string,
  card?: RefObject<HTMLAnchorElement | null>,
  enabled = true,
): Prices | undefined {
  const [result, setResult] = useState<{ url: string; prices: Prices }>();
  const url = `/api/katalog/ceny?code=${encodeURIComponent(code.toLowerCase())}&color=${encodeURIComponent(color.toLowerCase())}`;

  useEffect(() => {
    if (!enabled || !code || !color) return;
    let active = true;
    const load = () => {
      loadPrices(url).then(prices => {
        if (active) setResult({ url, prices });
      });
    };
    let observer: IntersectionObserver | undefined;
    if (card?.current && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || !active) return;
        observer?.disconnect();
        load();
      }, { rootMargin: "200px 0px" });
      observer.observe(card.current);
    } else {
      load();
    }
    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [url, code, color, card, enabled]);

  // Už v prvním snímku po změně barvy skryj cenu předchozí varianty.
  if (!code || !color) return null;
  return enabled && result?.url === url ? result.prices : undefined;
}

export function useMalfiniPrice(code: string, color: string, enabled = true) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prices = useMalfiniPrices(code, color, ref, enabled);
  return { ref, price: prices === undefined ? undefined : lowestPrice(prices) };
}
