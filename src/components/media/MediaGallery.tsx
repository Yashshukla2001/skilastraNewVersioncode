"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MediaCategory, MediaItem } from "@/content/types";
import { mediaCategories } from "@/content/media";
import { MediaFrame } from "./MediaFrame";
import { imgUrl, videoUrl } from "@/lib/media";
import { Plate } from "@/components/ui/Plate";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/cn";
import { lockScroll } from "@/components/fx/SmoothScroll";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;
const pattern = ["md:col-span-2 md:row-span-2", "", "", "md:row-span-2", "", "md:col-span-2", "", ""];

/** Filterable editorial grid + full-screen viewer (arrow keys, Esc, focus returned on close). */
export function MediaGallery({ items }: { items: MediaItem[] }) {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState<MediaCategory | "all">("all");
  const [active, setActive] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const cats = useMemo(() => mediaCategories.filter((c) => items.some((i) => i.category === c.id)), [items]);
  const list = cat === "all" ? items : items.filter((i) => i.category === cat);

  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => setActive((a) => (a === null ? a : (a + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (active === null) return;
    lockScroll(true);
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button, [href], video, [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const current = active !== null ? list[active] : null;
  const catLabel = (c: MediaCategory) => mediaCategories.find((x) => x.id === c)?.label ?? c;

  return (
    <div>
      <div role="group" aria-label="Filter by type" className="no-scrollbar -mx-[var(--gutter)] mb-10 flex gap-2 overflow-x-auto px-[var(--gutter)]">
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className="chip chip-toggle !px-4 !py-2">
          All
        </button>
        {cats.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className="chip chip-toggle !px-4 !py-2">
            {c.label}
          </button>
        ))}
      </div>

      <motion.ul layout={!reduce} className="grid auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[15rem] md:grid-cols-4">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((m, i) => (
            <motion.li
              key={m.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease }}
              className={cn("relative", pattern[i % pattern.length])}
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setActive(i);
                }}
                className="group relative block h-full w-full overflow-hidden rounded-2xl text-left"
                aria-label={`Open ${m.title}${m.kind === "video" ? " video" : " photo"}`}
              >
                <MediaFrame seed={m.id} hue={m.hue} src={m.src} video={null} alt={m.alt} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-abyss/85 to-transparent p-4 pt-14 text-white">
                  <span className="block text-xs text-white/75">
                    {catLabel(m.category)}
                    {m.placeholder ? " (stock)" : ""}
                  </span>
                  <span className="block font-semibold">{m.title}</span>
                </span>
                <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-deep/70 backdrop-blur transition-colors group-hover:bg-marigold group-hover:text-ink">
                  {m.kind === "video" ? <Play className="size-4" aria-hidden /> : <Maximize2 className="size-4" aria-hidden />}
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} — ${active! + 1} of ${list.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col bg-abyss/95 text-white outline-none backdrop-blur"
          >
            <div className="flex items-center justify-between gap-4 p-4 md:p-6">
              <p className="text-sm text-white/65">
                {active! + 1} / {list.length}
              </p>
              <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full border border-white/25 hover:border-white" aria-label="Close viewer">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 md:px-20">
              <motion.div
                key={current.id}
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease }}
                className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-lg"
              >
                {current.kind === "video" && current.video ? (
                  <video src={videoUrl(current.video, 720)} poster={current.src ? imgUrl(current.src, 1600) : undefined} controls playsInline autoPlay muted className="h-full w-full bg-black object-contain">
                    {current.caption}
                  </video>
                ) : current.src ? (
                  <MediaFrame seed={current.id} src={current.src} alt={current.alt} className="absolute inset-0" imgClassName="!object-contain" sizes="100vw" />
                ) : (
                  <>
                    <Plate seed={current.id} hue={current.hue} animated={!reduce} className="absolute inset-0" label={current.alt} />
                    <p className="absolute inset-x-0 bottom-0 bg-abyss/80 p-4 text-center text-sm text-white/85">
                      Placeholder — real {current.kind === "video" ? "video" : "photo"} from Skilastra will appear here.
                    </p>
                  </>
                )}
              </motion.div>
              <button type="button" onClick={() => step(-1)} className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-deep/70 hover:bg-marigold hover:text-ink md:left-6" aria-label="Previous">
                <ChevronLeft className="size-6" aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-deep/70 hover:bg-marigold hover:text-ink md:right-6" aria-label="Next">
                <ChevronRight className="size-6" aria-hidden />
              </button>
            </div>
            <div className="shell max-w-5xl py-6">
              <p className="t-h3">{current.title}</p>
              <p className="mt-1 text-white/75">{current.caption}</p>
              {current.placeholder && (current.credit || current.videoCredit) ? (
                <p className="mt-2 text-xs text-white/60">
                  Stock: {current.kind === "video" && current.videoCredit ? `video: ${current.videoCredit.source}` : null}
                  {current.kind === "video" && current.videoCredit && current.credit ? ", " : null}
                  {current.credit ? `photo: ${current.credit.name} / ${current.credit.source}` : null}
                </p>
              ) : null}
              {current.date || current.location ? (
                <p className="mt-2 text-sm text-white/65">{[formatDate(current.date), current.location].filter(Boolean).join(", ")}</p>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
