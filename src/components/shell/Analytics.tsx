import Script from "next/script";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { gaId, vercelAnalytics } from "@/lib/analytics-config";
import { AnalyticsEvents } from "./AnalyticsEvents";

/**
 * Visitor analytics, only when configured (see lib/analytics-config.ts). Google Analytics
 * runs with Google signals and ad personalisation off and ad storage denied, and stays off
 * for visitors whose browser sends Global Privacy Control. Page views on client-side
 * navigation come from GA4's enhanced measurement (browser history events), on by default.
 */
export function Analytics() {
  if (!gaId && !vercelAnalytics) return null;
  const init = gaId
    ? [
        "window.dataLayer=window.dataLayer||[];",
        "window.gtag=function(){window.dataLayer.push(arguments)};",
        `if(navigator.globalPrivacyControl){window['ga-disable-${gaId}']=true}`,
        "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});",
        "gtag('js',new Date());",
        `gtag('config','${gaId}',{allow_google_signals:false,allow_ad_personalization_signals:false});`,
      ].join("")
    : "";
  return (
    <>
      {gaId ? (
        <>
          <Script id="ga-init" strategy="afterInteractive">
            {init}
          </Script>
          <Script id="ga-lib" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <AnalyticsEvents />
        </>
      ) : null}
      {vercelAnalytics ? <VercelAnalytics /> : null}
    </>
  );
}
