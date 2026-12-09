"use client";

import { useEffect, useState } from "react";

/**
 * When a scroll-pinned scene runs: a wide screen with at least 460px of height (a 14-inch Windows laptop at 150-175% scaling, or a zoomed browser, shows only 460-650px). A landscape
 * phone or a squashed window gets the stacked layout instead, where nothing can be cut off.
 * PIN_MD is for the scenes that also pin on tablets.
 */
export const PIN = "(min-width: 1024px) and (min-height: 460px)";
export const PIN_MD = "(min-width: 768px) and (min-height: 460px)";
/**
 * Phone versions of the pinned scenes: any window under 1024px wide (a phone, a tablet, or a laptop browser zoomed in)
 * with at least 460px of height. Phones held sideways (under 460px tall) keep the stacked layout, where nothing is cut.
 * PIN_PHONE pairs with PIN (everything under 1024px wide); PIN_PHONE_SM with PIN_MD.
 */
export const PIN_PHONE = "(max-width: 1023.98px) and (min-height: 460px)";
export const PIN_PHONE_SM = "(max-width: 767.98px) and (min-height: 460px)";

/** True when the media query matches (false on the server and first render). */
export function useMedia(query: string) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = matchMedia(query);
    const set = () => setOk(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, [query]);
  return ok;
}
