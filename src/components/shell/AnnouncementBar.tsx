"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useState } from "react";

/**
 * Batch ticker above the header (it scrolls away with the page; the header then stays at
 * the top). The lines come from real program data, move slowly from right to left, pause
 * while the pointer or keyboard focus is on them, and sit still for reduced motion. The
 * call to action and the dismiss button stay put on the right. Screen readers get the
 * lines once, as plain text.
 */
export function AnnouncementBar({ text, cta, href, items }: { text: string; short?: string; cta: string; href: string; items?: string[] }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  const lines = items?.length ? items : [text];
  const row = (copy: number) =>
    lines.map((t) => (
      <span key={`${copy}-${t}`} className="flex shrink-0 items-center gap-7 pr-7">
        <span>{t}</span>
        <span aria-hidden className="size-1.5 rounded-full bg-[#2b2a1f]/45" />
      </span>
    ));

  return (
    <div role="region" aria-label="Cohort information" className="relative z-[51] bg-sticky text-[#2b2a1f]">
      <div className="flex min-h-10 items-stretch">
        <div className="ticker-wrap relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_94%,transparent)]">
          <p className="sr-only">{lines.join(". ")}.</p>
          <div aria-hidden className="ticker flex h-full w-max items-center py-2 text-[0.95rem] font-medium">
            {row(0)}
            {row(1)}
          </div>
        </div>
        <Link href={href} className="flex shrink-0 items-center px-3 text-[0.95rem] font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#2340c7] sm:px-4">
          {cta}
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Dismiss cohort information"
          className="mr-1.5 grid size-9 shrink-0 place-items-center self-center rounded-full text-[#2b2a1f]/70 hover:text-[#2b2a1f]"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
