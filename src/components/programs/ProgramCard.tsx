import Link from "next/link";
import { BriefcaseBusiness, CalendarDays, Clock, Signal } from "lucide-react";
import type { Program } from "@/content/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MediaFrame } from "@/components/media/MediaFrame";
import { HoverVideo } from "@/components/media/HoverVideo";
import { batchLine } from "@/lib/programs";
import { Was } from "@/components/ui/Price";
import { cn } from "@/lib/cn";

export const programHue = (p: Program) => (p.pathways.includes("generative-ai") || p.pathways.includes("innovation") ? 0.12 : 0.58);

/** Cohort card: photo banner (plays the cohort clip on hover), status, key facts and fee. */
export function ProgramCard({ program: p, className }: { program: Program; className?: string }) {
  const facts = [
    { icon: Clock, label: [p.duration, p.hours ? `${p.hours}+ hrs` : null].filter(Boolean).join(", ") || "Duration on enquiry" },
    { icon: Signal, label: p.level },
    { icon: CalendarDays, label: batchLine(p) ?? "Ask for the next cohort" },
    { icon: BriefcaseBusiness, label: "Free internship & placement support" },
  ];
  return (
    <div className={cn("relative h-full", className)}>
      <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
        <ProgramBanner
          program={p}
          heading={
            <Link href={`/programs/${p.slug}`} className="after:absolute after:inset-0 after:z-[4] after:content-['']">
              {p.name}
            </Link>
          }
        />
        <div className="relative z-[2] flex flex-1 flex-col gap-4 p-5">
          <StatusBadge availability={p.availability} className="self-start !text-xs" />
          <p className="font-medium text-ink-soft">{p.tagline}</p>
          <ul className="flex flex-col gap-1.5 text-sm text-ink-soft">
            {facts.map((f) => (
              <li key={f.label} className="flex items-center gap-2">
                <f.icon className="size-4 shrink-0 text-accent" aria-hidden />
                {f.label}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <p className="leading-tight">
              {p.fee ? (
                <>
                  {p.feeWas ? <Was className="block text-sm">{p.feeWas}</Was> : null}
                  <span className="block font-display text-xl font-bold">{p.fee}</span>
                  {p.feeStatus === "indicative" ? <span className="block text-xs text-muted">indicative, confirmed at enrolment</span> : null}
                </>
              ) : (
                <span className="text-sm font-semibold text-muted">Fee on enquiry</span>
              )}
            </p>
            <span className="text-sm font-semibold text-chalk underline decoration-white/30 underline-offset-4 group-hover:decoration-[#ffe36e]">See syllabus</span>
          </div>
        </div>
      </article>
    </div>
  );
}

/** Photo banner with the cohort name. */
export function ProgramBanner({
  program: p,
  className,
  large,
  heading,
}: {
  program: Program;
  className?: string;
  large?: boolean;
  heading?: React.ReactNode;
}) {
  const nameCls = cn("font-display font-extrabold leading-[0.95] text-white [font-stretch:85%]", large ? "mt-2 text-[clamp(2rem,4vw,3.25rem)]" : "mt-1.5 text-[1.85rem]");
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden", className)}>
      <MediaFrame
        seed={`${p.slug}-banner`}
        hue={programHue(p)}
        src={p.media.image}
        alt=""
        variant="code"
        className="absolute inset-0"
        imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
      />
      {!large ? <HoverVideo video={p.media.video} /> : null}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep via-deep/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-sm text-white/75">{p.short}</p>
        {heading ? <h3 className={nameCls}>{heading}</h3> : <p className={nameCls}>{p.name}</p>}
      </div>
    </div>
  );
}
