import { cn } from "@/lib/cn";
import { StarMark } from "@/components/icons";

/** Infinite text band. Duplicate copy is aria-hidden; reduced motion shows a static wrap. */
export function Marquee({ items, className, duration = 40 }: { items: string[]; className?: string; duration?: number }) {
  const row = (hidden?: boolean) => (
    <ul className={cn("flex shrink-0 items-center", hidden && "marquee-dupe")} aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-[0.5em] pr-[0.5em]">
          <span>{t}</span>
          <StarMark className="size-[0.45em] text-accent" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("marquee overflow-hidden", className)}>
      <div className="marquee-track" style={{ ["--marquee-dur" as string]: `${duration}s` }}>
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
