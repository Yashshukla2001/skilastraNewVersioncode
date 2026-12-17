"use client";

import Image from "next/image";
import Link from "next/link";
import { institutionHref, visitHref } from "@/lib/contact";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { useIntroDone } from "@/lib/intro";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { BatchCountdown } from "./BatchCountdown";

const ease = [0.16, 1, 0.3, 1] as const;

/** Who is reading, and where they should go. Real pages only. */
const paths = [
  { who: "I'm a student", line: "Find my cohort", href: "/cohort-finder" },
  { who: "Schools and colleges", line: "Seminars, workshops and partnerships", href: "/institutions" },
  { who: "I'm a parent", line: "Visit the centre with your child", href: "/parents" },
  { who: "I want to partner", line: "Bring Skilastra to your city", href: "/partner" },
];

/**
 * The first screen: say what Skilastra is in one line, say who it's for, point each visitor to
 * the right page, and show the two people behind it. The cinematic walk-in (Hero) follows.
 * Only facts the team has given us appear here: names, roles, the centre, the existing copy.
 */
export function HeroStart() {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const go = ready || reduce;
  const show = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }, transition: { duration: 0.85, ease, delay } };
  const pop = (delay: number, rot: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 40, rotate: rot * 2 }, animate: go ? { opacity: 1, y: 0, rotate: rot } : { opacity: 0, y: 40, rotate: rot * 2 }, transition: { duration: 1, ease, delay } };

  return (
    <section aria-labelledby="hero-title" className="grain relative isolate overflow-x-clip bg-[linear-gradient(180deg,#070b1f_0%,#101640_100%)] pb-16 pt-10 md:pt-14 lg:pb-20">
      <div aria-hidden className="ld-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_50%_40%,transparent_0%,rgba(7,11,31,0.7)_70%,#070b1f_100%)]" />
      <div aria-hidden className="absolute -left-32 top-20 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(70,100,255,0.25),transparent)]" />
      <div aria-hidden className="absolute -right-24 bottom-0 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(170,80,255,0.2),transparent)]" />

      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p {...show(0)} className="flex items-start gap-3 text-[clamp(0.92rem,1.1vw,1.02rem)] font-semibold text-[#a9c1ff]">
            <span aria-hidden className="mt-[0.72em] h-px w-10 shrink-0 bg-gradient-to-r from-[#a9c1ff] to-transparent" />
            <span>
              SKILASTRA | STARTING IN DEWAS
            </span>
          </motion.p>

          <motion.h1 {...show(0.1)} id="hero-title" className="mt-5 font-display text-[clamp(2.7rem,min(5.4vw,9vh),5.6rem)] font-extrabold leading-[0.95] [font-stretch:80%]">
            India’s First Tech,
            <span className="mt-1 block bg-[linear-gradient(90deg,#8fb0ff,#b79bff_60%,#e59bff)] bg-clip-text text-transparent">AI &amp; Career Ecosystem</span>
          </motion.h1>

          <motion.p {...show(0.18)} className="mt-4 text-[clamp(1.1rem,1.55vw,1.35rem)] font-semibold leading-snug text-[#ffe36e]">
            College gives you a degree. Skilastra gives you the skills to get placed.
          </motion.p>

          <motion.p {...show(0.25)} className="t-lead mt-4 max-w-[36rem] text-ink-soft">
            India’s most affordable ecosystem with everything you need for a career in tech, AI, marketing and startups: mentors, real projects, career guidance
            and 100% placement support. Starting in Dewas.
          </motion.p>

          <motion.div {...show(0.4)} className="mt-8 flex flex-wrap gap-3">
            <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[3.3rem] !px-6">
              Book a Campus Visit
            </a>
            <a href={institutionHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-[3.3rem]">
              Partner With Skilastra
            </a>
          </motion.div>
          <motion.div {...show(0.46)} className="mt-5">
            <BatchCountdown />
          </motion.div>
          <motion.p {...show(0.5)} className="mt-3 text-[0.95rem] text-ink-soft">
            100+ students • 50+ projects completed • 100% placement support
          </motion.p>

          {/* Who are you? One tap to the right page. */}
          <motion.nav {...show(0.62)} aria-label="Where to start" className="mt-9">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/50">Choose where you want to begin.</p>
            <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {paths.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="card-hover group flex h-full flex-col justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.04] p-4 transition-colors hover:border-[#8fa8ff]/60"
                  >
                    <span className="font-display text-[1.02rem] font-bold leading-tight">{p.who}</span>
                    <span className="flex items-end justify-between gap-2 text-[0.82rem] leading-snug text-ink-soft">
                      {p.line}
                      <span aria-hidden className="shrink-0 text-[#8fa8ff] transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>

        {/* The people behind it: two taped polaroids */}
        <div className="relative mx-auto w-full max-w-[26rem] pb-12 lg:col-span-5 lg:max-w-none lg:pb-4">
          <div className="relative mx-auto aspect-[24/27] w-full max-w-[min(24rem,calc((100svh-var(--header-h)-9rem)*0.89))] max-lg:max-w-[24rem]">
            <motion.figure {...pop(0.35, -4)} className="polaroid absolute left-0 top-0 w-[53%]">
              <span aria-hidden className="tape absolute -top-4 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 opacity-90" />
              <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(165deg,#e4e9ff_0%,#b9a6ff_55%,#8a5cff_100%)]">
                <Image src={site.founder.image} alt={`${site.founder.name}, founder of ${site.name}`} fill sizes="(max-width:1024px) 50vw, 14rem" priority className="object-cover object-top" />
                <span className="absolute left-2 top-2 rounded-full bg-[#04060e]/80 px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white">Founder</span>
              </div>
              <figcaption className="hand absolute inset-x-0 bottom-2 text-center text-[1.25rem] leading-tight text-[#2340c7] sm:text-[1.4rem]">{site.founder.name}</figcaption>
            </motion.figure>

            <motion.figure {...pop(0.55, 4)} className="polaroid absolute bottom-0 right-0 w-[53%]">
              <span aria-hidden className="tape absolute -top-4 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rotate-3 opacity-90" />
              <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(165deg,#e4e9ff_0%,#b9a6ff_55%,#8a5cff_100%)]">
                <Image src={site.cofounder.image} alt={`${site.cofounder.name}, co-founder of ${site.name}`} fill sizes="(max-width:1024px) 50vw, 14rem" priority className="object-cover object-top" />
                <span className="absolute left-2 top-2 rounded-full bg-[#04060e]/80 px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white">Co-founder</span>
              </div>
              <figcaption className="hand absolute inset-x-0 bottom-2 text-center text-[1.25rem] leading-tight text-[#2340c7] sm:text-[1.4rem]">{site.cofounder.name}</figcaption>
            </motion.figure>

            <motion.p
              {...(reduce ? {} : { initial: { opacity: 0, scale: 0.8 }, animate: go ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }, transition: { duration: 0.7, ease, delay: 0.95 } })}
              className="sticky-note hand absolute bottom-[3%] left-[-0.5rem] z-10 w-[38%] min-w-[7.5rem] -rotate-[5deg] p-3 text-[1.1rem] leading-tight sm:left-[-1.5rem]"
            >
              Bring your questions. Meet the team.
            </motion.p>
          </div>
          <motion.div {...show(0.9)} className="mt-6 text-center lg:text-right">
            <Link href="/about#lead-team" className="link-u text-[0.95rem] font-semibold text-[#a9c1ff] hover:text-white">
              Meet the team →
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.a
        {...show(1)}
        href="#walk-in"
        className="hand mt-10 flex items-center justify-center gap-2 text-xl text-chalk/70 hover:text-white lg:mt-12"
      >
        <span aria-hidden>↓</span> scroll to walk into the centre
      </motion.a>
    </section>
  );
}
