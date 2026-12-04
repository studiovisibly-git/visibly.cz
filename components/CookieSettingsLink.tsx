"use client";

import { openConsent } from "@/lib/consent";

/** Otevře nastavení ze stránky Cookies i po dřívějším rozhodnutí. */
export function CookieSettingsButton() {
  return (
    <button type="button" className="btn" onClick={openConsent}>
      Změnit nastavení cookies
    </button>
  );
}
