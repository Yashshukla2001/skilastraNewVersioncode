import Link from "next/link";
import type { Program } from "@/content/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProgramBanner } from "./ProgramCard";
import { audienceLabel, formatLabel, pathwayTitle } from "@/lib/programs";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/cn";

/** A program "ticket": every discovery field shown honestly, with pending values labelled. */
export function ProgramRow({ program: p, className, headingLevel = 3 }: { program: Program; className?: string; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const facts: [string, string | null, string][] = [
    ["Level", p.level, ""],
    ["Skill area", p.pathways.slice(0, 2).map(pathwayTitle).join(", "), ""],
    ["Designed for", p.audiences.map((a) => audienceLabel[a]).join(", "), ""],
    ["Format", formatLabel[p.format], ""],
    ["Starts", formatDate(p.startDate), "To be announced"],
    ["Duration", p.duration, "To be announced"],
    ["Fee", p.fee ? `${p.fee}${p.feeStatus === "indicative" ? " (indicative)" : ""}` : null, "Shared on enquiry"],
  ];
  return (
    <article
      className={cn(
        "card card-hover group relative grid gap-6 p-5 md:grid-cols-12 md:p-6",
        className,
      )}
    >
      <ProgramBanner program={p} className="rounded-xl md:col-span-4 md:!aspect-auto md:min-h-[14rem]" />
      <div className="flex flex-col gap-5 md:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <H className="t-h3">
              <Link href={`/programs/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {p.name}
              </Link>
            </H>
            <p className="mt-2 max-w-[52ch] text-chalk/75">{p.tagline}</p>
          </div>
          <StatusBadge availability={p.availability} />
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 text-sm sm:grid-cols-3 lg:grid-cols-4">
          {facts.map(([k, v, fallback]) => (
            <div key={k}>
              <dt className="text-muted">{k}</dt>
              <dd className={cn("mt-0.5 font-medium", !v && "text-muted")}>{v ?? fallback}</dd>
            </div>
          ))}
        </dl>
        <div className="relative z-10 mt-auto flex flex-wrap gap-3">
          <Link href={`/programs/${p.slug}`} className="btn btn-ghost !min-h-10 !px-4 text-sm">
            View program
          </Link>
          <Link href={`/programs/${p.slug}#enquire`} className="btn btn-primary !min-h-10 !px-4 text-sm">
            {p.availability === "open" ? "Apply now" : "Ask about the next cohort"}
          </Link>
        </div>
      </div>
    </article>
  );
}
