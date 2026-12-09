import Link from "next/link";
import type { Project } from "@/content/types";
import { MediaFrame } from "@/components/media/MediaFrame";
import { SampleTag } from "@/components/ui/StatusBadge";
import { pathwayTitle } from "@/lib/programs";
import { cn } from "@/lib/cn";

export function ProjectCard({ project: p, className }: { project: Project; className?: string; tone?: "dark" | "mist" }) {
  return (
    <article className={cn("card card-hover spot group relative flex h-full flex-col overflow-hidden", className)}>
      <div className="relative overflow-hidden">
        <MediaFrame
          seed={p.slug}
          hue={p.hue}
          src={p.image}
          video={p.video}
          alt={`${p.title} project preview`}
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
          sizes="(max-width: 768px) 85vw, 30vw"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-panel/80 to-transparent" />
        {p.sample ? <SampleTag className="absolute left-3 top-3 z-[3]" /> : null}
      </div>
      <div className="relative z-[2] flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold text-muted">{pathwayTitle(p.pathway)}</p>
        <h3 className="t-h3 mt-1">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 text-ink-soft">{p.problem}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {p.tech.map((t) => (
            <li key={t} className="chip !py-0.5 !text-xs text-ink-soft">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
