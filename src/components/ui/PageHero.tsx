import Link from "next/link";
import type { ReactNode } from "react";
import { RevealWords } from "./Reveal";
import { HeroBackdrop } from "./HeroBackdrop";
import { JsonLd } from "@/components/shell/JsonLd";
import { breadcrumbLd } from "@/lib/search";
import type { PhotoKey, VideoKey } from "@/content/stock";
import { cn } from "@/lib/cn";

/**
 * Inner-page opening. Footage sits behind the header and is cut on a diagonal at the
 * bottom; the `aside` (a card, a photo, key facts) straddles that cut and overlaps the
 * section below. `note` is a short handwritten aside next to the title.
 */
export function PageHero({
  title,
  intro,
  crumbs = [],
  actions,
  aside,
  note,
  className,
  size = "display",
  video,
  photo,
  lang,
  noteLang,
}: {
  title: string;
  intro?: ReactNode;
  crumbs?: { href: string; label: string }[];
  actions?: ReactNode;
  aside?: ReactNode;
  note?: string;
  className?: string;
  size?: "display" | "mega";
  /** Background clip; defaults to one picked from the hero reel for this page. */
  video?: VideoKey;
  photo?: PhotoKey;
  /** Language of the hero's text when it isn't English (e.g. "hi" on the parents page). */
  lang?: string;
  /** Language of the handwritten note, when it differs from the page (e.g. a Hindi accent). */
  noteLang?: string;
}) {
  return (
    <section
      lang={lang}
      className={cn(
        "relative isolate pt-12 md:pt-[4.5rem]",
        aside ? "pb-16 lg:pb-0" : "pb-[calc(6vw+3.5rem)] md:pb-[calc(6vw+5rem)]",
        className,
      )}
    >
      {crumbs.length ? <JsonLd data={breadcrumbLd(crumbs)} /> : null}
      <HeroBackdrop seed={crumbs.at(-1)?.href ?? title} video={video} photo={photo} />
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className={cn(aside ? "lg:col-span-7 lg:pb-[calc(6vw+5rem)]" : "lg:col-span-10")}>
          <nav aria-label="Breadcrumb" lang={lang ? "en" : undefined} className="mb-7 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link-u hover:text-chalk">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  <span aria-hidden className="text-white/30">/</span>
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-chalk">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="link-u hover:text-chalk">
                      {c.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <RevealWords as="h1" onLoad text={title} className={size === "mega" ? "t-mega" : "t-display"} />
          {note ? <p lang={noteLang} className="hand mt-3 -rotate-2 text-[clamp(1.4rem,2.2vw,1.9rem)] text-[#a9c1ff]">{note}</p> : null}
          {intro ? <div className="t-lead mt-7 max-w-2xl text-chalk/80">{intro}</div> : null}
          {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {aside ? <div className="relative z-10 lg:col-span-5 lg:translate-y-[clamp(2rem,4vw,4rem)]">{aside}</div> : null}
      </div>
    </section>
  );
}
