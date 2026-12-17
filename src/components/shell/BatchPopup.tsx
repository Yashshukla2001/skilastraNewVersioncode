"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { batchStartLabel, batchTarget, pad, useBatchLeft } from "@/components/home/BatchCountdown";
import { WhatsAppIcon } from "@/components/icons";
import { Was } from "@/components/ui/Price";
import { LIST_FEE, MONTHLY_FEE, SEATS_LEFT } from "@/content/programs";
import { whatsappUrl } from "@/lib/contact";
import { useIntroDone } from "@/lib/intro";

const KEY = "sk-batch-popup";
/** Seconds after the page (and the intro, on the homepage) is ready. */
const DELAY = 5000;
/** Pages where a popup would get in the way. */
const QUIET = ["/privacy", "/terms", "/refund", "/contact"];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/**
 * The next-batch popup: a live countdown, seats left and the price, shown once a day per
 * visitor (localStorage), a few seconds after the page settles. It uses the native <dialog>,
 * so Escape, the close button and a click on the backdrop all close it, and focus stays inside
 * while it is open. Once NEXT_BATCH has passed it never shows.
 */
export function BatchPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const ready = useIntroDone();
  const path = usePathname();
  const { left, parts } = useBatchLeft();
  const quiet = QUIET.some((p) => path?.startsWith(p));

  useEffect(() => {
    if (!ready || quiet || Date.now() >= batchTarget) return;
    let seen: string | null = null;
    try {
      seen = localStorage.getItem(KEY);
    } catch {}
    if (seen === today()) return;
    const t = setTimeout(() => {
      const d = ref.current;
      if (!d || d.open || document.querySelector("dialog[open]")) return;
      d.showModal();
      try {
        localStorage.setItem(KEY, today());
      } catch {}
    }, DELAY);
    return () => clearTimeout(t);
  }, [ready, quiet]);

  const close = () => ref.current?.close();
  const wa = whatsappUrl(`Hi Skilastra, I'd like to reserve a seat in the cohort starting ${batchStartLabel}. Please share the details.`);
  const units = ["Days", "Hours", "Minutes", "Seconds"];

  return (
    <dialog
      ref={ref}
      aria-labelledby="batch-popup-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] max-w-none overflow-visible rounded-3xl bg-transparent p-0 text-chalk backdrop:bg-[#04060e]/75 backdrop:backdrop-blur-sm open:animate-[pop-in_0.45s_cubic-bezier(0.16,1,0.3,1)]"
    >
      <div className="relative rounded-3xl p-[1.5px] [background:linear-gradient(150deg,#38d6ff,#5b8cff_45%,#c23cff)] shadow-[0_40px_120px_-20px_rgba(60,80,255,0.55)]">
        <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(170deg,#18215e,#0c1235)] px-6 pb-7 pt-8 sm:px-9 sm:pb-9 sm:pt-10">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,90,0.22),transparent)]" />
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
            <X className="size-4" />
          </button>

          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#ffb3b3]">
            <span aria-hidden className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#ff5a5a] opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#ff5a5a]" />
            </span>
            Admissions open
          </p>
          <h2 id="batch-popup-title" className="mt-3 font-display text-[clamp(1.9rem,6vw,2.5rem)] font-extrabold leading-[1.05]">
            New cohort starts {batchStartLabel}
          </h2>
          <p className="mt-2 text-[1rem] text-ink-soft">
            Only <strong className="text-white">{SEATS_LEFT} seats left</strong> in each cohort. Reserve yours before it fills up.
          </p>

          <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label={left === null ? undefined : `${parts[0]} days ${parts[1]} hours ${parts[2]} minutes left`}>
            {parts.map((v, i) => (
              <div key={units[i]} className="rounded-2xl border border-white/12 bg-white/[0.06] py-3 text-center">
                <span className="block font-display text-[clamp(1.7rem,6vw,2.3rem)] font-extrabold leading-none tabular-nums text-white">{v === null ? "--" : pad(v)}</span>
                <span className="mt-1.5 block text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">{units[i]}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 flex flex-wrap items-baseline gap-x-2 font-display text-[1.5rem] font-extrabold">
            <Was className="text-[1rem] font-semibold text-white/55">{inr(LIST_FEE)}</Was>
            {inr(MONTHLY_FEE)}
            <span className="text-[0.95rem] font-semibold text-ink-soft">a month</span>
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" onClick={close} className="btn btn-wa flex-1 justify-center">
                <WhatsAppIcon className="size-4" /> Reserve my seat
              </a>
            ) : null}
            <Link href="/cohort-finder" onClick={close} className="btn btn-ghost flex-1 justify-center">
              Find my cohort
            </Link>
          </div>
          <button type="button" onClick={close} className="mx-auto mt-4 block text-[0.85rem] text-ink-soft underline-offset-4 hover:text-white hover:underline">
            Maybe later
          </button>
        </div>
      </div>
    </dialog>
  );
}
