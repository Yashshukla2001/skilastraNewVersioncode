"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Sticky in-page tabs that highlight the section currently in view. */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="sticky top-[var(--header-h)] z-30 border-b border-white/10 bg-deep">
      <ul className="no-scrollbar shell flex gap-1 overflow-x-auto py-2">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn("relative block whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors", active === i.id ? "text-white" : "text-ink-soft hover:text-white")}
            >
              {active === i.id ? <motion.span layoutId="secnav" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} /> : null}
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
