"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { site } from "@/content/site";
import { StarMark } from "@/components/icons";
import { cn } from "@/lib/cn";
import { reducedNow } from "@/lib/motion-pref";

/**
 * Brand mark linking home. From another page it navigates to "/" (SmoothScroll then starts the
 * page at the top). On the home page itself a link to "/" changes nothing, so the click
 * scrolls back to the top instead (and drops any #hash).
 */
export function Logo({ className, onClick, size = 32 }: { className?: string; onClick?: () => void; size?: number }) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    // Let new-tab / new-window clicks behave normally.
    if (pathname !== "/" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (window.location.hash) history.replaceState(history.state, "", window.location.pathname + window.location.search);
    // Lenis (desktop smooth scroll) handles it when active; otherwise use native scrolling.
    if (document.documentElement.classList.contains("lenis")) window.dispatchEvent(new CustomEvent("scroll-to", { detail: 0 }));
    else window.scrollTo({ top: 0, behavior: reducedNow() ? "auto" : "smooth" });
  };

  return (
    <Link href="/" onClick={handleClick} className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${site.name} home`}>
      {site.media.logo ? (
        <Image src={site.media.logo} alt="" width={size} height={size} priority className="transition-transform duration-500 group-hover:-rotate-12" />
      ) : (
        <StarMark className="size-6 text-violet" />
      )}
      <span className="font-display text-[1.2rem] font-bold tracking-[0.06em] [font-stretch:118%]">{site.wordmark}</span>
    </Link>
  );
}
