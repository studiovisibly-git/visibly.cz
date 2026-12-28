import type { Guide } from "@/lib/types";

export function editorialItem(guide: Guide) {
  return {
    href: `/pruvodce/${guide.slug}`,
    title: guide.title,
    eyebrow: guide.category,
    text: guide.excerpt,
    cover: guide.cover,
    cta: guide.layout === "wrap-budget" ? "Otevřít kalkulačku" : "Číst průvodce",
  };
}
