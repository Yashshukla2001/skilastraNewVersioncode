"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** "On this page" for a guide, highlighting the section being read (same pattern as the legal pages). */
export function GuideToc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  if (!items.length) return null;
  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <p className="mb-3 text-sm font-semibold text-muted">On this page</p>
      <ol className="flex flex-col gap-0.5 border-l border-white/10 text-sm">
        {items.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className={cn("-ml-px block border-l-2 py-1.5 pl-4 transition-colors", active === s.id ? "border-[#ffe36e] text-chalk" : "border-transparent text-ink-soft hover:text-chalk")}
            >
              {s.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
