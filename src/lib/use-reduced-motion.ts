"use client";

import { useSyncExternalStore } from "react";
import { MOTION_EVENT, reducedNow } from "@/lib/motion-pref";

function subscribe(cb: () => void) {
  window.addEventListener(MOTION_EVENT, cb);
  return () => window.removeEventListener(MOTION_EVENT, cb);
}

/**
 * Hydration-safe: the server and the hydrating render both see `false`, then React
 * re-renders with the real value. Only the visitor's own "Reduce motion" choice counts
 * (see lib/motion-pref); the device setting is deliberately not followed.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, reducedNow, () => false);
}
