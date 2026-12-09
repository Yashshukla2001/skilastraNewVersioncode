"use client";

import { useEffect } from "react";
import { reducedNow } from "@/lib/motion-pref";

/** Most a card leans, in degrees (smaller for wide cards, so their far edge doesn't swing). */
const TILT = 4;

/**
 * Pointer effects for `.card-hover` cards, wired once for the whole site instead of per card:
 *  - a soft glow follows the pointer (or a finger held on a card),
 *  - with a mouse, the card leans a few degrees towards it.
 * The effect itself is CSS (see .card-hover in globals.css); this only reports where the
 * pointer is, as --gx/--gy (px inside the card) and --rx/--ry (tilt). Writes are batched to one
 * per frame, and nothing runs for reduced motion.
 */
export function CardFx() {
  useEffect(() => {
    const reduce = { get matches() { return reducedNow(); } };
    let card: HTMLElement | null = null;
    let last: PointerEvent | null = null;
    let raf = 0;

    const apply = () => {
      raf = 0;
      if (!card || !last) return;
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = last.clientX - r.left;
      const y = last.clientY - r.top;
      card.style.setProperty("--gx", `${x.toFixed(1)}px`);
      card.style.setProperty("--gy", `${y.toFixed(1)}px`);
      if (last.pointerType === "mouse") {
        const t = TILT * Math.min(1, 380 / Math.max(r.width, r.height));
        card.style.setProperty("--rx", `${(-(y / r.height - 0.5) * 2 * t).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((x / r.width - 0.5) * 2 * t).toFixed(2)}deg`);
      }
    };
    const track = (e: PointerEvent, next: HTMLElement | null) => {
      card = next;
      last = e;
      if (next && !raf) raf = requestAnimationFrame(apply);
    };
    const cardOf = (e: Event) => (e.target instanceof Element ? e.target.closest<HTMLElement>(".card-hover") : null);

    const onMove = (e: PointerEvent) => {
      if (reduce.matches) return;
      track(e, cardOf(e));
    };
    // Touch: the glow shows where a finger is held, and goes when it lifts or the page starts scrolling.
    let held: HTMLElement | null = null;
    const release = () => {
      held?.removeAttribute("data-glow");
      held = null;
    };
    const onDown = (e: PointerEvent) => {
      if (reduce.matches || e.pointerType === "mouse") return;
      const c = cardOf(e);
      if (!c) return;
      held = c;
      c.setAttribute("data-glow", "");
      track(e, c);
    };
    const noop = () => {};

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", release, { passive: true });
    document.addEventListener("pointercancel", release, { passive: true });
    // iOS Safari only shows :active (the button press-in) when something listens for touches.
    document.addEventListener("touchstart", noop, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", release);
      document.removeEventListener("touchstart", noop);
    };
  }, []);

  return null;
}
