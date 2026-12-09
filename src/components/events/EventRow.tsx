import Link from "next/link";
import type { SkilastraEvent } from "@/content/types";
import { eventTypeLabel } from "@/content/events";
import { SampleTag } from "@/components/ui/StatusBadge";
import { dayParts, formatTime } from "@/lib/dates";
import { eventStatus } from "@/lib/collections";
import { cn } from "@/lib/cn";
import { MediaFrame } from "@/components/media/MediaFrame";
import { photos } from "@/content/stock";

const FALLBACK = [photos.projectorRoom.url, photos.contestDesks.url, photos.classroomLaptop.url, photos.laptopsRoom.url];

export function EventRow({ event: e, index = 0 }: { event: SkilastraEvent; index?: number }) {
  const d = dayParts(e.start);
  const img = e.media[0] ?? FALLBACK[index % FALLBACK.length];
  const status = eventStatus(e);
  return (
    <article className={cn("group relative grid grid-cols-[4.5rem_1fr] gap-5 border-b border-line py-8 md:grid-cols-[7rem_1fr_16rem] md:items-center md:gap-10")}>
      <div className="leading-none">
        <p className="font-display text-[clamp(2.4rem,5vw,3.5rem)] font-bold tabular-nums">{d.day}</p>
        <p className="mt-1 text-sm text-muted">
          {d.month} {d.year}
        </p>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className={cn("chip", status === "live" ? "border-ok/50 text-ok" : status === "upcoming" ? "border-accent/50 text-accent" : "text-muted")}>
            {status === "live" ? "Happening now" : status === "upcoming" ? "Upcoming" : "Past event"}
          </span>
          <span className="text-muted">{eventTypeLabel[e.type]}</span>
          {e.sample ? <SampleTag /> : null}
        </div>
        <h3 className="t-h3 mt-3">
          <Link href={`/events/${e.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
            {e.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-2xl text-chalk/70">{e.summary}</p>
        <p className="mt-3 text-sm text-muted">
          {[formatTime(e.start), e.location ?? "Venue shared on registration", e.format === "offline" ? "In person" : e.format].filter(Boolean).join(", ")}
        </p>
      </div>
      <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 md:col-span-1">
        <MediaFrame seed={`ev-${e.slug}`} src={img} alt="" className="absolute inset-0" imgClassName="transition-transform duration-[1.2s] group-hover:scale-110" sizes="(max-width:768px) 100vw, 16rem" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep/80 to-transparent" />
        <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">{status === "past" ? "View recap →" : "Details →"}</span>
        {!e.media[0] || e.sample ? <span className="absolute right-3 top-2 text-xs text-white/55">Stock photo</span> : null}
      </div>
    </article>
  );
}
