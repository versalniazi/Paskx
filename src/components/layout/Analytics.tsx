"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, readConsent, type ConsentState } from "@/lib/consent";

/**
 * Loads Google Analytics 4 only when NEXT_PUBLIC_GA_ID is set AND the visitor
 * has accepted analytics cookies. Nothing is loaded otherwise.
 */
export function Analytics({ gaId }: { gaId: string }) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAllowed(Boolean(readConsent()?.analytics)), 0);
    const onChange = (e: Event) => {
      const state = (e as CustomEvent<ConsentState>).detail;
      setAllowed(state.analytics);
      if (!state.analytics) {
        // Withdraw consent: remove GA cookies set on this domain.
        document.cookie.split("; ").forEach((c) => {
          const name = c.split("=")[0];
          if (name.startsWith("_ga")) {
            document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${location.hostname.replace(/^www\./, "")}`;
            document.cookie = `${name}=; Max-Age=0; Path=/`;
          }
        });
      }
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => {
      clearTimeout(t);
      window.removeEventListener(CONSENT_EVENT, onChange);
    };
  }, []);

  if (!gaId || !allowed) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
