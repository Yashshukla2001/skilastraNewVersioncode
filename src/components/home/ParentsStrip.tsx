"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { paymentPlans } from "@/content/programs";
import { visitHref } from "@/lib/contact";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const lowest = Math.min(...paymentPlans.list.map((p) => p.perMonth));

/** Facts already on the site only: no promises the team hasn't confirmed (see content/parents.ts). */
const points = [
  "Mentors in the room at our Dewas centre",
  "Real projects your child can show, not just certificates",
  "Complimentary internship & 100% placement support",
  `Fees from ₹${lowest.toLocaleString("en-IN")} a month`,
];

/** A short, formal band for parents on the homepage, pointing to the parents' page and a visit. */
export function ParentsStrip() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="parents-strip-title" className="relative overflow-x-clip bg-deep py-[var(--section-y)]">
      <div className="shell">
        <div className="grid items-center gap-10 rounded-3xl border border-white/10 bg-[linear-gradient(135deg,#17205a,#0f1640)] p-7 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
          <motion.figure
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
              <Image src="/media/events/activity-mentor-talk.jpg" alt="A mentor speaking to students at the Skilastra lab in Dewas" fill sizes="(max-width:1024px) 90vw, 36rem" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[0.85rem] text-ink-soft">A mentor-led session at the Skilastra centre, Dewas</figcaption>
          </motion.figure>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a9c1ff]">For parents</p>
            <h2 id="parents-strip-title" className="mt-3 max-w-2xl font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.05]">
              Turn your child’s screen time into career-ready skills.
            </h2>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
              A structured learning plan with mentors, real projects and placement support, at an affordable monthly fee. Visit the centre with your child before
              you decide.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {points.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[1rem] text-chalk">
                  <Check aria-hidden className="mt-[0.2em] size-[1.05em] shrink-0 text-[#5ee0a0]" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Book a visit with your child
              </a>
              <Link href="/parents" className="btn btn-ghost">
                Read the parents’ guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
