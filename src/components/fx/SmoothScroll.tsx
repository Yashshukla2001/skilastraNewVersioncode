"use client";

import Lenis from "lenis";
import { reducedNow } from "@/lib/motion-pref";
import { cancelFrame, frame, type FrameData } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Lenis inertial scrolling. Native scroll position is kept, so sticky sections, Motion's
 * useScroll and keyboard scrolling keep working. Disabled for reduced motion and touch
 * devices (which already have native momentum).
 *
 * - Lerp-based easing (not a fixed duration), so the page follows the wheel closely instead
 *   of drifting on for a second after you stop.
 * - Driven from Motion's frame loop, so the scroll position and every scroll-linked
 *   animation update in the same frame (no one-frame lag between them, which reads as jitter).
 * - Anchor links use the page's scroll-padding-top, so headings land below the header.
 *
 * Other components lock scrolling by dispatching `scroll-lock` with detail true/false, and
 * can request a smooth jump with `scroll-to` (detail: a y position in px).
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduce = reducedNow();
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;
    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: true,
      stopInertiaOnNavigate: true,
      autoRaf: false,
      // Menus, dialogs and anything marked data-lenis-prevent scroll natively.
      prevent: (node) => Boolean(node.closest?.("[data-lenis-prevent], [role=dialog]")),
    });
    lenisRef.current = lenis;
    const update = (data: FrameData) => lenis.raf(data.timestamp);
    frame.update(update, true);

    const onLock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
    const onTo = (e: Event) => lenis.scrollTo((e as CustomEvent<number>).detail ?? 0, { lerp: 0.09 });
    window.addEventListener("scroll-lock", onLock);
    window.addEventListener("scroll-to", onTo);
    return () => {
      cancelFrame(update);
      window.removeEventListener("scroll-lock", onLock);
      window.removeEventListener("scroll-to", onTo);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page → start at the top (unless navigating to a hash)
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}

export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  window.dispatchEvent(new CustomEvent("scroll-lock", { detail: locked }));
}
