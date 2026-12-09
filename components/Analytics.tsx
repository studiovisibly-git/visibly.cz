"use client";

import Script from "next/script";
import { useEffect } from "react";
import { CONSENT_CHANGED, type Consent, useConsent } from "@/lib/consent";
import { isAnalyticsHost, reportContactClick } from "@/lib/contact-analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [disableFlag: `ga-disable-${string}`]: boolean | undefined;
  }
}

/**
 * Google Analytics 4. Načte se, až když k tomu dal návštěvník souhlas
 * v liště cookies — do té doby na něj nesahá žádný cizí skript.
 *
 * Pozor: `gaId` musí být měřicí ID datového proudu ve tvaru `G-XXXXXXXXXX`,
 * ne číslo služby. Číslo služby je jen interní identifikátor v účtu GA
 * a měření se s ním nespustí.
 */
export function Analytics({ gaId }: { gaId: string }) {
  const consent = useConsent();
  const enabled = consent?.analytics === true && isAnalyticsHost() && /^G-[A-Z0-9]+$/.test(gaId);

  useEffect(() => {
    if (!isAnalyticsHost()) return;
    const disabledKey = `ga-disable-${gaId}` as const;
    const disable = () => {
      window[disabledKey] = true;
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
    };
    const changed = (event: Event) => {
      if (!(event as CustomEvent<Consent>).detail.analytics) disable();
    };

    if (enabled) {
      window[disabledKey] = false;
      if (!window.gtag) {
        window.dataLayer ??= [];
        window.gtag = function () { window.dataLayer?.push(arguments); };
        window.gtag("consent", "default", {
          analytics_storage: "granted",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
        window.gtag("js", new Date());
        // The stream's enhanced measurement tracks page loads and history
        // changes. Sending page_view here as well would count navigation twice.
        window.gtag("config", gaId, {
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
        });
      } else {
        window.gtag("consent", "update", { analytics_storage: "granted" });
      }
      document.addEventListener("click", reportContactClick, true);
    } else {
      disable();
    }
    window.addEventListener(CONSENT_CHANGED, changed);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, changed);
      document.removeEventListener("click", reportContactClick, true);
    };
  }, [enabled, gaId]);

  return enabled
    ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
    : null;
}
