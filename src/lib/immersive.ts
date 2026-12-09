"use client";

import { useEffect, useSyncExternalStore, type RefObject } from "react";

/**
 * While a phone scene is pinned on screen, the floating contact buttons step aside so the
 * scene has the whole screen (they come back the moment it scrolls away). Each phone scene
 * registers its pinned container with useImmersive; FloatingContact reads useImmersiveActive.
 */
const active = new Set<Element>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export const useImmersiveActive = () =>
  useSyncExternalStore(
    subscribe,
    () => active.size > 0,
    () => false,
  );

/** Marks `ref` (a pinned scene's tall container) as immersive while its stage is stuck. */
export function useImmersive(ref: RefObject<HTMLElement | null>, on: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const header = parseFloat(getComputedStyle(document.documentElement).fontSize) * 5.15;
      // Stuck: the container's top has passed under the header and its bottom is still below the screen.
      const stuck = r.top <= header + 1 && r.bottom >= window.innerHeight - 1;
      const had = active.has(el);
      if (stuck && !had) active.add(el);
      else if (!stuck && had) active.delete(el);
      else return;
      emit();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (active.delete(el)) emit();
    };
  }, [ref, on]);
}
