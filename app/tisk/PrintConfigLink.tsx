"use client";

import type { ComponentProps } from "react";
import { RegionalLink } from "@/components/RegionalLink";

// Při kliknutí během plynulého posunu může jeho poslední snímek posunout
// i cílovou stránku pod hlavičku. Dojezd ukončíme ještě před změnou trasy.
function stopPendingScroll() {
  window.scrollTo({ top: window.scrollY, behavior: "instant" });
}

export function PrintConfigLink(props: ComponentProps<typeof RegionalLink>) {
  return <RegionalLink {...props} onNavigate={stopPendingScroll} />;
}
