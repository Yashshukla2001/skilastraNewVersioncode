"use client";

import { useSyncExternalStore } from "react";
import { reducedNow, setMotionOff } from "@/lib/motion-pref";

const subscribe = () => () => {};

/** Footer link: lets a visitor who is sensitive to motion switch animations off (and back on). */
export function MotionSwitch() {
  const off = useSyncExternalStore(subscribe, reducedNow, () => false);
  return (
    <button
      type="button"
      onClick={() => setMotionOff(!off)}
      className="text-[0.8rem] text-white/60 underline underline-offset-4 hover:text-white"
    >
      {off ? "Turn animations on" : "Reduce motion"}
    </button>
  );
}
