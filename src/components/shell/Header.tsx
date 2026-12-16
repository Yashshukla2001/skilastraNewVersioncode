"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import { Was } from "@/components/ui/Price";
import { LIST_FEE } from "@/content/programs";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav } from "@/content/navigation";
import { site } from "@/content/site";
import { visiblePrograms, categoryMeta, categoryOrder, missionLabel } from "@/lib/programs";
import { fullAddress, telUrl, visitHref, whatsappUrl } from "@/lib/contact";
import { lockScroll } from "@/components/fx/SmoothScroll";
import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { atCentres } from "@/lib/where";
import { Logo } from "./Logo";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const inrFee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const ease = [0.16, 1, 0.3, 1] as const;

/** Hand-drawn underline marking the current page. */
function PenLine({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className={cn("pointer-events-none absolute -bottom-0.5 left-2 right-2 h-2 w-[calc(100%-1rem)]", className)}>
      <path d="M2 6.5C20 3.5 42 3 60 4.2S88 6.8 98 3.8" fill="none" stroke="#ffe36e" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const menuWrap = useRef<HTMLLIElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const programs = visiblePrograms();
  const tel = telUrl();
  const wa = whatsappUrl(site.whatsappMessages.student);

  // The header always stays in place (it never hides on scroll); it only firms up its edge once
  // the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setDrawer(false);
    setMenu(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) {
        setMenu(false);
        menuBtn.current?.focus();
      }
      setDrawer(false);
    };
    const onClick = (e: MouseEvent) => {
      if (menu && menuWrap.current && !menuWrap.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menu]);

  useEffect(() => {
    lockScroll(drawer);
    return () => lockScroll(false);
  }, [drawer]);

  const isActive = useCallback(
    (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)),
    [pathname],
  );
  const hoverOpen = (v: boolean) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMenu(v), v ? 80 : 180);
  };

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* A solid band behind the bar, so page content never shows through it or touches it,
            and a short fade underneath that keeps a little space between the two. No backdrop
            blur: it would be recalculated on every scrolled frame. */}
        <div aria-hidden className={cn("pointer-events-none absolute inset-0 bg-[#0b1029] transition-[box-shadow] duration-300", scrolled && "shadow-[0_1px_0_rgba(255,255,255,0.07)]")} />
        <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-full h-3 bg-gradient-to-b from-[#0b1029]/80 to-transparent transition-opacity duration-300", scrolled ? "opacity-100" : "opacity-0")} />
        <div className="shell relative py-2.5">
          <div
            className={cn(
              "nav-bar relative flex h-[3.9rem] items-center justify-between gap-4 rounded-2xl pl-4 pr-2 transition-[background-color,border-color] duration-500",
              scrolled ? "border-white/[0.14] bg-white/[0.06]" : "border-white/[0.1] bg-white/[0.035]",
            )}
          >
            <Logo onClick={() => setDrawer(false)} />

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-0.5" onMouseLeave={() => setHover(null)}>
                {mainNav
                  .filter((i) => !i.drawerOnly)
                  .map((item) => {
                    const active = isActive(item.href);
                    const pill =
                      hover === item.href ? (
                        <motion.span
                          layoutId="nav-hover"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 -z-10 rounded-xl border border-white/15 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                        />
                      ) : null;
                    const cls = cn(
                      "relative isolate flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[0.98rem] font-medium transition-colors",
                      active || hover === item.href ? "text-white" : "text-ink-soft",
                    );
                    if (item.menu) {
                      return (
                        <li
                          key={item.href}
                          ref={menuWrap}
                          className="static"
                          onMouseEnter={() => {
                            hoverOpen(true);
                            setHover(item.href);
                          }}
                          onMouseLeave={() => hoverOpen(false)}
                        >
                          <button ref={menuBtn} type="button" aria-expanded={menu} aria-controls="programs-menu" onClick={() => setMenu((m) => !m)} className={cls}>
                            {pill}
                            {item.label}
                            <ChevronDown aria-hidden className={cn("size-4 transition-transform", menu && "rotate-180")} />
                            {active ? <PenLine /> : null}
                          </button>
                          <AnimatePresence>
                            {menu && (
                              <motion.div
                                id="programs-menu"
                                initial={reduce ? false : { opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                                transition={{ duration: 0.25, ease }}
                                className="absolute inset-x-[var(--gutter)] top-full pt-2"
                              >
                                <div data-lenis-prevent className="glass !bg-[rgba(14,20,48,0.92)] grid max-h-[calc(100svh-7.5rem)] grid-cols-4 gap-x-6 gap-y-5 overflow-y-auto overscroll-contain rounded-2xl p-6">
                                  {categoryOrder
                                    .filter((c) => programs.some((p) => p.category === c))
                                    .map((c) => (
                                      <div key={c}>
                                        <p className="mb-1.5 text-sm font-semibold text-muted">{categoryMeta[c].label}</p>
                                        <ul className="flex flex-col">
                                          {programs
                                            .filter((p) => p.category === c)
                                            .map((p) => (
                                              <li key={p.slug}>
                                                <Link
                                                  href={`/programs/${p.slug}`}
                                                  className="-mx-2 flex items-baseline justify-between gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.07] focus-visible:bg-white/[0.07]"
                                                >
                                                  <span className="font-medium text-chalk">{missionLabel(p)}</span>
                                                </Link>
                                              </li>
                                            ))}
                                        </ul>
                                      </div>
                                    ))}
                                  <div className="col-span-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                                    <p className="text-ink-soft">
                                      Every cohort: <Was>{inrFee(LIST_FEE)}</Was> <strong className="text-chalk">₹2,500 a month</strong>, in person at {atCentres()}.
                                    </p>
                                    <div className="flex gap-2">
                                      <Link href="/programs" className="btn btn-ink !min-h-10 text-sm">
                                        Compare all {programs.length} cohorts
                                      </Link>
                                      <Link href="/cohort-finder" className="btn btn-ghost !min-h-10 text-sm">
                                        Help me choose
                                      </Link>
                                      <Link href="/resources/dsa-sheet" className="btn btn-ghost !min-h-10 text-sm">
                                        Free DSA sheet
                                      </Link>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }
                    return (
                      <li key={item.href} onMouseEnter={() => setHover(item.href)}>
                        <Link href={item.href} aria-current={active ? "page" : undefined} className={cls}>
                          {pill}
                          {item.label}
                          {item.badge ? <span className="rounded-md border border-white/25 px-1.5 text-[11px] leading-5 text-ink-soft">{item.badge}</span> : null}
                          {active ? <PenLine /> : null}
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              {tel ? (
                <a href={tel} className="hidden h-11 items-center gap-2 rounded-xl px-3 text-[0.95rem] font-semibold text-chalk transition-colors hover:bg-white/[0.08] md:inline-flex xl:hidden 2xl:inline-flex">
                  <Phone className="size-4 text-accent" aria-hidden />
                  <span className="tabular-nums">{site.contact.phoneDisplay?.replace("+91 ", "")}</span>
                </a>
              ) : null}
              <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden !min-h-11 !rounded-xl !px-4 text-[0.95rem] sm:inline-flex">
                Book a Campus Visit
              </a>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-xl border border-white/15 bg-white/5 xl:hidden"
                aria-expanded={drawer}
                aria-controls="mobile-drawer"
                aria-label="Open menu"
                onClick={() => setDrawer(true)}
              >
                <Menu className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawer && (
          <motion.div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? undefined : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-deep xl:hidden"
          >
            <div className="shell relative flex h-[calc(var(--header-h)+0.25rem)] shrink-0 items-center justify-between">
              <Logo onClick={() => setDrawer(false)} />
              <button type="button" className="grid size-11 place-items-center rounded-xl border border-white/15 bg-white/5" aria-label="Close menu" onClick={() => setDrawer(false)} autoFocus>
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="shell relative flex-1 py-4">
              <ul className="flex flex-col">
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.04, duration: 0.5, ease }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setDrawer(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="relative flex items-center gap-3 py-2.5 font-display text-[2.1rem] font-bold leading-none [font-stretch:80%]"
                    >
                      <span className="relative">
                        {item.label}
                        {isActive(item.href) ? <PenLine className="!left-0 !right-0 !w-full" /> : null}
                      </span>
                      {item.badge ? <span className="rounded-md border border-white/25 px-1.5 font-sans text-xs font-medium leading-5 text-ink-soft [font-stretch:100%]">{item.badge}</span> : null}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="shell relative flex flex-col gap-3 border-t border-white/10 py-6">
              <a href={visitHref()} target="_blank" rel="noopener noreferrer" onClick={() => setDrawer(false)} className="btn btn-primary w-full">
                Book a Campus Visit
              </a>
              <div className="grid grid-cols-2 gap-3">
                {tel ? (
                  <a href={tel} className="btn btn-ghost">
                    <Phone className="size-4" aria-hidden /> Call
                  </a>
                ) : null}
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                    <WhatsAppIcon className="size-4" /> WhatsApp
                  </a>
                ) : null}
              </div>
              {fullAddress() ? (
                <p className="mt-2 flex gap-2 text-sm text-ink-soft">
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> {fullAddress()}
                </p>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
