/**
 * Analytics events, sent to Google Analytics when NEXT_PUBLIC_GA_ID is set (see
 * components/shell/Analytics.tsx) and dropped silently when it isn't. Never pass names,
 * phone numbers or emails: Google's terms forbid personal data in events, and nobody
 * needs them in a dashboard.
 */

type Value = string | number | boolean | null | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Record<string, Value> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === null || v === undefined || v === "") continue;
    clean[k] = typeof v === "string" ? v.slice(0, 100) : v;
  }
  try {
    window.gtag("event", event, clean);
  } catch {
    // Analytics must never break the page.
  }
}
