"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

/**
 * How far to shrink a block, never enlarge it, so it fits the height of its box: the safety
 * net that keeps a pinned scene whole on a short laptop screen (a 1366 × 768 screen leaves
 * about 650px once the browser's bars are drawn). `box` is the space available (its padding
 * is left clear), `content` the block to fit; put the result on the content as a scale.
 * offsetHeight ignores transforms, so measuring never feeds back into itself.
 */
export function useFit(box: RefObject<HTMLElement | null>, content: RefObject<HTMLElement | null>, enabled = true, min = 0.72) {
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const b = box.current;
    const c = content.current;
    if (!enabled || !b || !c) return;
    const measure = () => {
      const cs = getComputedStyle(b);
      const avail = b.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const need = c.offsetHeight;
      // Whole hundredths, so a block that animates its height doesn't re-render every frame.
      setScale(avail > 0 && need > avail + 1 ? Math.max(min, Math.floor((avail / need) * 100) / 100) : 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(c);
    return () => ro.disconnect();
  }, [box, content, enabled, min]);

  return enabled ? scale : 1;
}
