"use client";

import { useEffect } from "react";
import { reducedNow } from "@/lib/motion-pref";
import { usePathname } from "next/navigation";

/** Tints the joins cycle through: brand blue, violet, sky. */
const TONES = ["#8fa2ff", "#a98bff", "#6fd0ff"];

/**
 * A thin light line draws across the top of each section the first time it arrives on screen,
 * with a soft wash of colour settling under it (the CSS is under "Section joins" in
 * globals.css). This marks the sections and sets each one's tint; it never adds elements.
 *
 * Skipped for the first section on a page, for sections that opt out with data-no-join (an
 * arched or overlapped top edge), for sections that aren't already positioned (making them
 * positioned would change how they stack) and for sections that draw their own ::before/::after.
 * With reduced motion the line is simply there, still.
 */
export function SectionJoins() {
  const path = usePathname();

  useEffect(() => {
    const reduce = reducedNow();
    // Sections sit straight under <main> or under the page-transition wrapper (app/template.tsx).
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section, main > div > section")).slice(1);
    const marked: HTMLElement[] = [];
    const io = reduce
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              (e.target as HTMLElement).dataset.join = "in";
              io?.unobserve(e.target);
            }
          },
          { rootMargin: "0px 0px -12% 0px" },
        );
    sections.forEach((el, i) => {
      if (el.hasAttribute("data-no-join")) return;
      if (getComputedStyle(el).position === "static") return;
      if (getComputedStyle(el, "::before").content !== "none" || getComputedStyle(el, "::after").content !== "none") return;
      el.style.setProperty("--join", TONES[i % TONES.length]);
      el.dataset.join = reduce ? "in" : "wait";
      marked.push(el);
      io?.observe(el);
    });
    return () => {
      io?.disconnect();
      marked.forEach((el) => {
        delete el.dataset.join;
        el.style.removeProperty("--join");
      });
    };
  }, [path]);

  return null;
}
