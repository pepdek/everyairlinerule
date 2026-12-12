"use client";
import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

const ID = process.env.NEXT_PUBLIC_GA_ID || "G-KWSZT8L4NP"; // public id, safe in code
// EEA, UK and Switzerland: no analytics cookies without consent. There is no banner, so they stay off there.
const NO_COOKIES = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

export function Analytics() {
  useEffect(() => {
    // Any element with data-event="name" reports a click. data-label says where it was.
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-event]") as HTMLElement | null;
      if (el) track(el.dataset.event!, el.dataset.label ? { label: el.dataset.label } : {});
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  if (process.env.NODE_ENV !== "production" || !/^G-[A-Z0-9]+$/.test(ID)) return null;
  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        var off = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
        gtag('consent', 'default', Object.assign({analytics_storage:'denied', region:${JSON.stringify(NO_COOKIES)}}, off));
        gtag('consent', 'default', Object.assign({analytics_storage:'granted'}, off));
        gtag('js', new Date());
        gtag('config', '${ID}', /[?&]session_id=/.test(location.search) ? {page_location: location.origin + location.pathname} : {});
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" />
    </>
  );
}
