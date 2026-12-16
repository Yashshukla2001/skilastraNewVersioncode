"use client";

import Image from "next/image";
import Link from "next/link";
import { clubJoinUrl } from "@/lib/contact";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { NameTag } from "@/components/community/NameTag";
import { MediaFrame } from "@/components/media/MediaFrame";
import { community } from "@/content/community";
import { photos, videos } from "@/content/stock";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Name tags in the corners of the card: measured from the nearest side, so none runs off it. */
const TAGS = [
  { i: 0, side: { left: "3%" }, y: "9%", r: -10 },
  { i: 3, side: { right: "4%" }, y: "8%", r: 8 },
  { i: 8, side: { right: "2.5%" }, y: "62%", r: -6 },
  { i: 5, side: { left: "2%" }, y: "64%", r: 7 },
];

/** Homepage teaser for the community: duotone footage, drifting name tags, a stamp, a link. */
export function CommunityTeaser() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Gentle drift, small enough that no tag is pushed past the card's edge.
  const up = useTransform(p, [0, 1], [50, -50]);
  const down = useTransform(p, [0, 1], [-30, 50]);
  const stamp = useTransform(p, [0.25, 0.4], [2.2, 1]);
  const stampO = useTransform(p, [0.25, 0.32], [0, 1]);

  return (
    <section ref={ref} aria-labelledby="ct-title" className="shell py-[var(--section-y)]">
      <div className="relative isolate overflow-hidden rounded-[1.6rem] border border-white/10 px-6 py-20 text-center md:px-12 md:py-28">
        <MediaFrame seed="ct-bg" src={photos.campusGroup.url} video={videos.college.base} alt="" reveal={false} className="absolute inset-0 -z-20" imgClassName="grayscale" />
        <div aria-hidden className="absolute inset-0 -z-10 mix-blend-color" style={{ background: "var(--brand-grad)" }} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#0e1430]/80" />

        {/* Only where there's room beside the copy (1280px and up); narrower, a drifting tag can sit on the words. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
          {TAGS.map((t, k) => (
            <motion.div key={t.i} className="absolute" style={{ ...t.side, top: t.y, rotate: t.r, y: reduce ? 0 : k % 2 ? down : up }}>
              <NameTag text={community.tags[t.i]} tone={k + 1} small />
            </motion.div>
          ))}
        </div>

        <Image src={community.logo} alt={`${community.name} logo`} width={144} height={144} className="mx-auto mb-8 size-28 rounded-2xl ring-1 ring-white/15 md:size-36" />
        <motion.div style={reduce ? { rotate: -8 } : { scale: stamp, opacity: stampO, rotate: -8 }} className="mx-auto block w-fit">
          <span className="stamp text-[clamp(1.2rem,2vw,1.7rem)] text-[#ff6b5e]">{community.status.toUpperCase()}</span>
        </motion.div>
        <h2 id="ct-title" className="t-display mx-auto mt-6 max-w-[18ch]">
          {community.headline}
        </h2>
        <p className="t-lead mx-auto mt-5 max-w-2xl text-chalk/85">
          {community.intro}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={clubJoinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Join 404 Club
          </a>
          <Link href="/community" className="btn btn-ghost">
            Explore 404 Club
          </Link>
        </div>
      </div>
    </section>
  );
}
