"use client";

import { PIN, PIN_PHONE, useMedia } from "@/lib/use-media";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Which version of a pinned scene runs: the wide one (laptops, desktops, tablets held
 * sideways), the phone one (phones and tablets held upright), or the stacked static layout
 * (reduced motion, phones held sideways, very short screens). Server and first render are
 * "static", so markup always matches during hydration.
 *
 * A scene whose phone version moves parts of it out of the pinned stage renders its body
 * with key={mode}: switching (a tablet turned, a window resized) then remounts it, so its
 * scroll tracking follows the element that's actually on the page.
 */
export type SceneMode = "static" | "wide" | "phone";

export function useSceneMode(wide: string = PIN, phone: string = PIN_PHONE): SceneMode {
  const reduce = useReducedMotion();
  const w = useMedia(wide);
  const p = useMedia(phone);
  if (reduce) return "static";
  return w ? "wide" : p ? "phone" : "static";
}
