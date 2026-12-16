"use client";

import Image from "next/image";
import { useEffect } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { community } from "@/content/community";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { clubJoinUrl, whatsappUrl } from "@/lib/contact";
import { useIntroDone } from "@/lib/intro";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { NameTag } from "./NameTag";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Tags floating around the headline: distance from the right edge and from the top (%), the
 * angle, and how much they follow the mouse. Measured from the right so they never run off
 * the screen; the lower two only appear once there's room for them beside the copy.
 */
const FLOAT = [
  { i: 0, right: "16%", top: "14%", r: -8, d: 26, wide: false },
  { i: 2, right: "3%", top: "40%", r: 6, d: 40, wide: false },
  { i: 4, right: "21%", top: "60%", r: -4, d: 18, wide: true },
  { i: 8, right: "1.5%", top: "75%", r: 9, d: 34, wide: true },
];

/**
 * Community hero: meetup footage in the logo's colours, name tags floating around the
 * headline (they lean towards the mouse), and a "now open" stamp that slams down.
 */
export function CommunityHero() {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const go = ready && !reduce;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 160]);
  const wa = whatsappUrl(site.whatsappMessages.community);

  useEffect(() => {
    if (reduce) return;
    const on = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [reduce, mx, my]);

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 26 }, animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }, transition: { duration: 0.9, ease, delay } };

  return (
    <section aria-labelledby="community-title" className="relative isolate overflow-hidden pb-[clamp(6rem,10vw,9rem)] pt-14 md:min-h-[calc(100svh_-_var(--header-h))] md:pt-16">
      {/* Footage, duotoned into the brand colours */}
      <motion.div aria-hidden style={reduce ? undefined : { y: bgY }} className="absolute inset-0 -z-20">
        <MediaFrame seed="community-hero" src={photos.laptopsRoom.url} video={videos.presentation.base} alt="" eager reveal={false} className="absolute inset-0" imgClassName="grayscale" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 mix-blend-color" style={{ background: "var(--brand-grad)" }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0e1430] via-[#0e1430]/88 to-[#0e1430]/40" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-deep to-transparent" />

      {/* Floating name tags */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        {FLOAT.map((f, k) => (
          <FloatingTag key={f.i} f={f} k={k} sx={sx} sy={sy} go={go} reduce={reduce} />
        ))}
      </div>

      <div className="shell relative">
        <div className="max-w-3xl">
          <motion.div {...rise(0)}>
            <Image src={community.logo} alt={`${community.name} logo`} width={176} height={176} priority className="mb-6 size-32 rounded-2xl ring-1 ring-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] md:size-44" />
          </motion.div>
          <motion.p {...rise(0)} className="hand text-[clamp(1.4rem,2.2vw,1.9rem)] text-[#a9c1ff]">
            by {community.by} and {site.name}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="community-title" className="t-mega mt-3">
            {community.headline}
          </motion.h1>
          <motion.p {...rise(0.2)} className="t-lead mt-7 max-w-2xl text-chalk/85">
            {community.intro}
          </motion.p>
          <motion.div {...rise(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={clubJoinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[3.4rem] !px-6 text-[1.05rem]">
              Join {community.name}
            </a>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[3.4rem] !px-5 text-[1.05rem]">
                <WhatsAppIcon className="size-5" /> Ask us on WhatsApp
              </a>
            ) : null}
          </motion.div>
        </div>

        {/* Stamp: under the buttons, so it never lands on one */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 2.6, rotate: -28 }}
          animate={go || reduce ? { opacity: 1, scale: 1, rotate: -9 } : {}}
          transition={{ duration: 0.45, delay: 0.9, ease: [0.3, 1.4, 0.5, 1] }}
          className="mt-12 w-fit lg:ml-[clamp(4rem,12vw,11rem)]"
        >
          <span className="stamp text-[clamp(1.6rem,3vw,2.6rem)] text-[#ff6b5e]">{community.status.toUpperCase()}</span>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingTag({
  f,
  k,
  sx,
  sy,
  go,
  reduce,
}: {
  f: (typeof FLOAT)[number];
  k: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  go: boolean;
  reduce: boolean;
}) {
  const x = useTransform(sx, (v) => v * f.d);
  const y = useTransform(sy, (v) => v * f.d);
  return (
    <motion.div className={f.wide ? "absolute hidden xl:block" : "absolute"} style={{ right: f.right, top: f.top, x: reduce ? 0 : x, y: reduce ? 0 : y }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: f.r * 3 }}
        animate={go || reduce ? { opacity: 1, scale: 1, rotate: f.r } : {}}
        transition={{ duration: 0.7, delay: 0.5 + k * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
        className="[animation:float_6s_ease-in-out_infinite]"
        style={{ animationDelay: `${k * -1.3}s` }}
      >
        <NameTag text={community.tags[f.i]} tone={k} small />
      </motion.div>
    </motion.div>
  );
}
