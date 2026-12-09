"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { track } from "@/lib/track";

const WHATSAPP = /^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//;
const MAPS = /^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/;

/**
 * The events worth counting, from one click listener instead of a handler on every button:
 * WhatsApp, call, email and directions taps anywhere on the site, plus any element with
 * data-track="Label" (key calls to action). Also reports Core Web Vitals.
 */
export function AnalyticsEvents() {
  useReportWebVitals((m) => {
    track("web_vitals", {
      metric_name: m.name,
      value: Math.round(m.name === "CLS" ? m.value * 1000 : m.value),
      metric_id: m.id,
      metric_rating: m.rating,
    });
  });

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a[href], [data-track]");
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      const text = (el.getAttribute("data-track") || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
      const base = { link_text: text, page_path: window.location.pathname };
      if (WHATSAPP.test(href)) track("contact_whatsapp", base);
      else if (href.startsWith("tel:")) track("contact_call", base);
      else if (href.startsWith("mailto:")) track("contact_email", base);
      else if (MAPS.test(href)) track("get_directions", base);
      else if (el.hasAttribute("data-track")) track("cta_click", { ...base, link_url: href || undefined });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
