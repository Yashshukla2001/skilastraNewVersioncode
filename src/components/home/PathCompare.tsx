"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { Was } from "@/components/ui/Price";
import { LIST_FEE, MONTHLY_FEE } from "@/content/programs";
import { visitHref } from "@/lib/contact";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/cn";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Route = { who: string; cost: string; yes: string[]; no: string[] };

/** The usual routes, described fairly: what each gives, and what it leaves out. No names. */
const routes: Route[] = [
  {
    who: "YouTube",
    cost: "Free, but it costs your time",
    yes: ["Free to watch, any time"],
    no: ["No roadmap, you jump from video to video", "Nobody to clear your doubts", "Nothing to show in an interview"],
  },
  {
    who: "Online courses",
    cost: "It costs your money",
    yes: ["A fixed syllabus"],
    no: ["Mostly recorded videos", "Little live help when you are stuck", "Easy to leave halfway"],
  },
  {
    who: "College",
    cost: "It gives you a degree",
    yes: ["The degree you need"],
    no: ["Mostly theory", "Few real projects", "Little time for job-ready skills"],
  },
];

const ours = [
  "Real projects for your portfolio",
  "Complimentary internship & 100% placement support",
  "100% offline: real learning happens in the room",
  "Tech, AI, marketing and startups in one place",
];

/**
 * "YouTube, online course or college?": the three routes students usually take, and what each
 * leaves out, next to Skilastra, which adds the job-ready skills and works alongside college.
 */
export function PathCompare() {
  const reduce = useReducedMotion();
  const rise = (i: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.85, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const } };

  return (
    <section aria-labelledby="compare-title" className="relative overflow-x-clip bg-deep pt-[calc(var(--section-y)*1.2)]">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(170,80,255,0.16),transparent)]" />
      <div className="shell relative">
        <p className="hand text-[clamp(1.35rem,2vw,1.75rem)] text-[#ffe36e]">YouTube, online course or college?</p>
        <h2 id="compare-title" className="t-display mt-1 max-w-3xl">
          A degree gets you in the door. Skills get you placed.
        </h2>
        <p className="t-lead mt-5 max-w-2xl text-ink-soft">
          YouTube costs you time. Online courses cost you money. College gives you a degree. Placements need skills you can show, and now they are affordable.
        </p>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {routes.map((r, i) => (
            <motion.li key={r.who} {...rise(i)} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <h3 className="font-display text-[1.45rem] font-bold leading-tight">{r.who}</h3>
              <p className="mt-1 text-[0.95rem] text-ink-soft">{r.cost}</p>
              <ul className="mt-5 space-y-2.5 text-[0.98rem]">
                {r.yes.map((t) => (
                  <Item key={t} ok text={t} />
                ))}
                {r.no.map((t) => (
                  <Item key={t} text={t} />
                ))}
              </ul>
            </motion.li>
          ))}

          <motion.li {...rise(3)} className="relative rounded-2xl p-[1.5px] [background:linear-gradient(150deg,#38d6ff,#5b8cff_45%,#c23cff)] xl:-my-4">
            <div className="flex h-full flex-col rounded-[calc(1rem-1.5px)] bg-[linear-gradient(170deg,#1b2768,#121a45)] p-6 xl:py-10">
              <span className="absolute -top-3 right-5 rounded-full bg-[#ffe36e] px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-[#1d1c16]">Most affordable</span>
              <h3 className="font-display text-[1.6rem] font-extrabold leading-tight">Skilastra</h3>
              <p className="mt-1 text-[0.95rem] text-[#b9c8ff]">The skills that get you placed</p>
              <ul className="mt-5 space-y-2.5 text-[0.98rem]">
                {ours.map((t) => (
                  <Item key={t} ok text={t} />
                ))}
              </ul>
              <p className="mt-6 font-display text-[1.6rem] font-extrabold leading-none">
                <Was className="mr-2 text-[1rem] font-semibold text-white/55">{inr(LIST_FEE)}</Was>
                {inr(MONTHLY_FEE)}
                <span className="text-[0.95rem] font-semibold text-ink-soft"> a month</span>
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Book a Campus Visit
                </a>
                <Link href="/cohort-finder" className="btn btn-ghost">
                  Find my cohort
                </Link>
              </div>
            </div>
          </motion.li>
        </ul>

        <p className="hand mt-10 text-center text-[clamp(1.4rem,2.2vw,1.9rem)] text-[#a9c1ff]">Keep your degree. Add the skills. Skilastra works alongside college.</p>
      </div>
    </section>
  );
}

function Item({ ok = false, text }: { ok?: boolean; text: string }) {
  const Icon = ok ? Check : X;
  return (
    <li className="flex items-start gap-2.5">
      <Icon aria-hidden className={cn("mt-[0.2em] size-[1.05em] shrink-0", ok ? "text-[#5ee0a0]" : "text-[#ff7b7b]")} strokeWidth={3} />
      <span className={ok ? "text-chalk" : "text-ink-soft"}>
        <span className="sr-only">{ok ? "Yes: " : "Missing: "}</span>
        {text}
      </span>
    </li>
  );
}
