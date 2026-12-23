"use client";

import { useSyncExternalStore } from "react";

export type TextileItem = {
  code: string;
  color: string;
  name: string;
  colorName: string;
  quantity: string;
  sizes: string;
};

export const MAX_TEXTILES = 12;
export const TEXTILE_SELECTION_HREF = "/kontakt?sluzba=reklamni-textil&vyber=1#poptavka";
const key = "visibly-textil-v1";
const empty: readonly TextileItem[] = [];
let items: readonly TextileItem[] | undefined;
const listeners = new Set<() => void>();

function isItem(value: unknown): value is TextileItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.code === "string" && /^[a-z0-9-]{1,20}$/i.test(item.code)
    && typeof item.color === "string" && /^[a-z0-9]{1,6}$/i.test(item.color)
    && typeof item.name === "string" && typeof item.colorName === "string"
    && typeof item.quantity === "string" && item.quantity.length <= 5
    && typeof item.sizes === "string" && item.sizes.length <= 120;
}

// V jedné kartě prohlížeče přežije výběr návrat na katalog i obnovení stránky.
// Kontaktní údaje sem nepatří.
function snapshot(): readonly TextileItem[] {
  if (items) return items;
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    if (Array.isArray(saved) && saved.every(isItem)) return items = saved.slice(0, MAX_TEXTILES);
  } catch { /* Bez úložiště zůstane výběr v paměti. */ }
  return items = empty;
}

function save(next: readonly TextileItem[]) {
  items = next;
  try {
    if (items.length) sessionStorage.setItem(key, JSON.stringify(items));
    else sessionStorage.removeItem(key);
  } catch { /* Pro přechod přes Next.js postačí stav v paměti. */ }
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useTextileSelection() {
  return useSyncExternalStore(subscribe, snapshot, () => empty);
}

export function sameVariant(a: TextileItem, b: Pick<TextileItem, "code" | "color">) {
  return a.code === b.code && a.color === b.color;
}

export function addTextileItem(item: Omit<TextileItem, "quantity" | "sizes">) {
  const current = snapshot();
  if (current.length >= MAX_TEXTILES || current.some(i => sameVariant(i, item))) return;
  save([...current, { ...item, quantity: "", sizes: "" }]);
}

export function updateTextileItem(item: TextileItem, changes: Partial<Pick<TextileItem, "quantity" | "sizes">>) {
  save(snapshot().map(i => sameVariant(i, item) ? { ...i, ...changes } : i));
}

export function removeTextileItem(item: TextileItem) {
  save(snapshot().filter(i => !sameVariant(i, item)));
}

export function clearTextileSelection() {
  save(empty);
}
