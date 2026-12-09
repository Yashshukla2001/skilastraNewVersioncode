"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUp, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useImmersiveActive } from "@/lib/immersive";

const R = 21;
const C = 2 * Math.PI * R;

/**
 * Floating actions, bottom right: back to top (its ring shows how far down the page you are),
 * call, and WhatsApp. They appear after a little scrolling, sit above the cohort page's
 * mobile action bar, and step aside while the footer is on screen (it has the same links,
 * and otherwise they would sit on top of its last lines). On a phone held sideways only
 * WhatsApp stays: three buttons would cover half that short screen, and the header already
 * has the phone number from 768px wide (the footer has "Back to top"). While a scroll scene
 * is pinned on a phone they step aside too, so they don't cover the picture (lib/immersive.ts).
 */
export function FloatingContact() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [locked, setLocked] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const { scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const on = () => setShow(window.scrollY > 420);
    // Hide while the mobile menu (or anything else that locks scrolling) is open.
    const onLock = (e: Event) => setLocked(Boolean((e as CustomEvent<boolean>).detail));
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("scroll-lock", onLock);
    const footer = document.querySelector("footer");
    const io = footer ? new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting)) : null;
    if (footer) io?.observe(footer);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("scroll-lock", onLock);
      io?.disconnect();
    };
  }, []);
  // A phone scene pinned on screen gets the whole screen; the buttons come back after it.
  const immersive = useImmersiveActive();
  const visible = show && !locked && !atFooter && !immersive;
  // The WhatsApp ring pulses a few times the first time the buttons appear, then rests.
  const [pulse, setPulse] = useState(false);
  if (visible && !pulse) setPulse(true);

  const wa = whatsappUrl(site.whatsappMessages.student);
  const tel = telUrl();
  const onCourse = /^\/programs\/[^/]+/.test(path ?? "");

  const toTop = () => {
    // Lenis (desktop smooth scroll) handles it when active; otherwise use native scrolling.
    if (document.documentElement.classList.contains("lenis")) window.dispatchEvent(new CustomEvent("scroll-to", { detail: 0 }));
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <div
      className={cn(
        "fixed right-3 z-40 flex flex-col items-end gap-2.5 transition-all duration-500 md:right-6",
        onCourse ? "bottom-24 lg:bottom-6" : "bottom-4 md:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={visible ? 0 : -1}
        className="float-btn group relative grid size-12 place-items-center rounded-full text-chalk transition-transform hover:-translate-y-0.5 [@media(max-height:500px)]:hidden"
      >
        <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
          <circle cx="24" cy="24" r={R} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="2.5" />
          <motion.circle cx="24" cy="24" r={R} fill="none" stroke="#ffe36e" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: ring }} strokeDasharray={`${C} ${C}`} />
        </svg>
        <ArrowUp className="size-5 transition-transform group-hover:-translate-y-0.5" aria-hidden />
      </button>
      {tel ? (
        <a
          href={tel}
          tabIndex={visible ? 0 : -1}
          aria-label={`Call ${site.name} on ${site.contact.phoneDisplay}`}
          className="float-btn group flex h-12 items-center gap-2 overflow-hidden rounded-full px-3.5 text-chalk transition-transform hover:-translate-y-0.5 [@media(max-height:500px)_and_(min-width:768px)]:hidden"
        >
          <Phone className="size-5 shrink-0 transition-transform group-hover:rotate-12" aria-hidden />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 group-hover:max-w-40 group-focus-visible:max-w-40">
            {site.contact.phoneDisplay}
          </span>
        </a>
      ) : null}
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="group relative flex h-14 items-center gap-2 rounded-full bg-[#25d366] px-4 font-semibold text-[#06290f] shadow-[0_3px_0_#149447,0_16px_32px_-12px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5"
        >
          {!reduce && pulse ? <span aria-hidden className="absolute inset-0 rounded-full bg-[#25d366] opacity-30 [animation:wa-pulse_2.6s_cubic-bezier(0,0,.2,1)_3]" /> : null}
          <WhatsAppIcon className="relative size-6" />
          <span className="relative max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-500 group-hover:max-w-44 group-focus-visible:max-w-44">Chat on WhatsApp</span>
          <span className="sr-only">Chat with {site.name} on WhatsApp</span>
        </a>
      ) : null}
    </div>
  );
}
