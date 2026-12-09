import type { ReactNode } from "react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { photos, videos, type PhotoKey, type VideoKey } from "@/content/stock";
import { cn } from "@/lib/cn";

/** Full-width rounded band with a looping coding video behind the copy (parallax on scroll). */
export function VideoBand({
  video,
  photo,
  kicker,
  title,
  children,
  actions,
  id,
  className,
  align = "left",
}: {
  video: VideoKey;
  photo: PhotoKey;
  kicker?: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  id?: string;
  className?: string;
  align?: "left" | "center";
}) {
  const v = videos[video];
  return (
    <section className={cn("shell pb-[var(--section-y)]", className)} aria-labelledby={id}>
      <div className="relative isolate overflow-hidden -rotate-[0.6deg] rounded-[1.4rem] border border-white/10">
        <MediaFrame seed={`band-${video}`} src={photos[photo].url} video={v.base} alt={v.title} className="absolute inset-0 -z-10" parallax={70} />
        <div aria-hidden className={cn("absolute inset-0 -z-10", align === "center" ? "bg-deep/75" : "bg-gradient-to-r from-deep via-deep/85 to-deep/25")} />
        <div className={cn("relative p-8 md:p-14", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl")}>
          <h2 id={id} className="t-display">
            {title}
          </h2>
          {children ? <div className="mt-5 text-lg text-ink-soft">{children}</div> : null}
          {actions ? <div className={cn("mt-8 flex flex-wrap gap-3", align === "center" && "justify-center")}>{actions}</div> : null}
          {kicker ? <p className="hand mt-6 -rotate-1 text-2xl text-[#ffe36e]">{kicker}</p> : null}
          <p className="mt-8 text-xs text-white/50">Stock footage</p>
        </div>
      </div>
    </section>
  );
}
