"use client";

import { useEffect, useRef, useState } from "react";
import { reducedNow } from "@/lib/motion-pref";
import { videoUrl } from "@/lib/media";
import { cn } from "@/lib/cn";

/**
 * A muted clip that fades in and plays while the surrounding card is hovered or focused.
 * Only on fine pointers without reduced motion; nothing downloads until the first hover.
 */
export function HoverVideo({ video, className }: { video?: string | null; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const host = el?.closest("article, a, li") as HTMLElement | null;
    if (!el || !host || !video) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || reducedNow()) return;
    const enter = () => {
      setArmed(true);
      setOn(true);
      requestAnimationFrame(() => el.play().catch(() => {}));
    };
    const leave = () => {
      setOn(false);
      el.pause();
    };
    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("focusin", enter);
    host.addEventListener("focusout", leave);
    return () => {
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("focusin", enter);
      host.removeEventListener("focusout", leave);
    };
  }, [video]);

  if (!video) return null;
  return (
    <video
      ref={ref}
      aria-hidden
      muted
      loop
      playsInline
      preload="none"
      className={cn("pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700", on ? "opacity-100" : "opacity-0", className)}
    >
      {armed ? <source src={videoUrl(video, 360)} type="video/mp4" /> : null}
    </video>
  );
}
