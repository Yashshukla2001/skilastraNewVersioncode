"use client";

import { useSyncExternalStore } from "react";

import { INTRO_EVENT } from "./intro-keys";

export { INTRO_EVENT, INTRO_KEY } from "./intro-keys";

function subscribe(cb: () => void) {
  window.addEventListener(INTRO_EVENT, cb);
  return () => window.removeEventListener(INTRO_EVENT, cb);
}

/** The loader removes this class from <html> just before it fires INTRO_EVENT. */
const playing = () => document.documentElement.classList.contains("sk-loading");

/**
 * False while the intro loader is on screen, so entrance animations wait for it.
 *
 * Hydration-safe: the server and the hydrating render both see `false` ("not yet"), then
 * React re-renders with the real value straight after hydration. Reading the loader's class
 * during the first client render made the markup differ from the server HTML on first
 * visits (for example the neon sign's class on the homepage), which React reports as a
 * hydration mismatch.
 */
export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => !playing(),
    () => false,
  );
}
