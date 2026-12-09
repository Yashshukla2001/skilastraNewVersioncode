import type { Availability } from "@/content/types";
import { availabilityMeta } from "@/lib/programs";
import { cn } from "@/lib/cn";

export function StatusBadge({ availability, className }: { availability: Availability; className?: string }) {
  const m = availabilityMeta[availability];
  return (
    <span
      className={cn(
        "chip",
        m.tone === "live" && "border-ok/50 text-ok",
        m.tone === "soon" && "border-violet/60 text-accent",
        m.tone === "muted" && "text-muted",
        m.tone === "neutral" && "border-white/15 bg-white/5 text-ink-soft",
        className,
      )}
    >
      {m.tone === "live" ? <span className="live-dot" aria-hidden /> : <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {m.label}
    </span>
  );
}

export function SampleTag({ className, children = "Sample entry" }: { className?: string; children?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-white", className)} style={{ background: "var(--grad)" }}>
      {children}
    </span>
  );
}
