"use client";

import { useSyncExternalStore } from "react";
import { NEXT_BATCH, SEATS_LEFT } from "@/content/programs";
import { cn } from "@/lib/cn";

/** The next batch starts at midnight India time on NEXT_BATCH. */
export const batchTarget = Date.parse(`${NEXT_BATCH}T00:00:00+05:30`);
export const batchStartLabel = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(batchTarget);

const tick = (cb: () => void) => {
  const t = setInterval(cb, 1000);
  return () => clearInterval(t);
};
const nowSeconds = () => Math.floor(Date.now() / 1000);
const serverNow = () => null;


/** Seconds until the next batch (null on the server and during hydration), and the parts. */
export function useBatchLeft() {
  const now = useSyncExternalStore(tick, nowSeconds, serverNow);
  const left = now === null ? null : Math.max(0, Math.floor(batchTarget / 1000) - now);
  const parts =
    left === null
      ? [null, null, null, null]
      : [Math.floor(left / 86400), Math.floor((left % 86400) / 3600), Math.floor((left % 3600) / 60), left % 60];
  return { left, parts };
}

export const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A live countdown to the next batch, with the seats line. The server renders dashes (no clock
 * on the server, so nothing mismatches on hydration); the browser fills in the time each second.
 * Once the batch has started it disappears: update NEXT_BATCH in content/programs.ts.
 */
export function BatchCountdown({ className }: { className?: string }) {
  const { left, parts } = useBatchLeft();
  if (left === 0) return null;
  const units = ["days", "hrs", "min", "sec"];

  return (
    <div className={cn("inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-[#ff6b6b]/35 bg-[#ff4d4d]/[0.07] px-4 py-2.5", className)}>
      <p className="flex items-center gap-2 text-[0.88rem] font-semibold text-chalk">
        <span aria-hidden className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#ff5a5a] opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex size-2.5 rounded-full bg-[#ff5a5a]" />
        </span>
        Next cohort starts {batchStartLabel}
      </p>
      <p className="flex items-baseline gap-2 font-display tabular-nums" aria-label={left === null ? undefined : `${parts[0]} days ${parts[1]} hours ${parts[2]} minutes left`} role="timer">
        {parts.map((v, i) => (
          <span key={units[i]} className="flex items-baseline gap-0.5">
            <span className="text-[1.15rem] font-extrabold text-white">{v === null ? "--" : pad(v)}</span>
            <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink-soft">{units[i]}</span>
          </span>
        ))}
      </p>
      <p className="text-[0.88rem] font-bold text-[#ffb3b3]">Only {SEATS_LEFT} seats left</p>
    </div>
  );
}
