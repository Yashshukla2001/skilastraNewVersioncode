import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Section headline with optional supporting copy and an action on the right. */
export function SectionHead({
  title,
  children,
  id,
  center,
  className,
  action,
  note,
}: {
  /** Legacy code-path label, no longer shown. */
  path?: string;
  title: string;
  children?: ReactNode;
  id?: string;
  center?: boolean;
  className?: string;
  action?: ReactNode;
  /** Short handwritten aside under the title. */
  note?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", center && "flex-col items-center text-center", className)}>
      <div className={cn("max-w-3xl", center && "mx-auto")}>
        <h2 id={id} className="t-h2">
          {title}
        </h2>
        {note ? <p className="hand mt-2 -rotate-1 text-2xl text-accent">{note}</p> : null}
        {children ? <div className={cn("t-lead mt-4 max-w-2xl text-ink-soft", center && "mx-auto")}>{children}</div> : null}
      </div>
      {action}
    </div>
  );
}
