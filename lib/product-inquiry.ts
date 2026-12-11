"use client";

import { useSyncExternalStore } from "react";

// Produkt zůstává jediným zdrojem poslední zvolené barvy. Hlavička a mobilní
// lišta přebírají jeho přesnou poptávku i při změně URL přes replaceState.
let selection: { owner: symbol; href: string } | null = null;
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

export function registerProductInquiry(href: string) {
  const owner = Symbol();
  selection = { owner, href };
  notify();
  return () => {
    if (selection?.owner === owner) {
      selection = null;
      notify();
    }
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

const snapshot = () => selection?.href ?? null;
const serverSnapshot = () => null;

export function useProductInquiry() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
