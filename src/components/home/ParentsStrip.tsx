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
  "Real projects you can see, not just certificates",
  "Career guidance and 100% placement support",
  `Fees from ₹${lowest.toLocaleString("en-IN")} a month`,
];

/** A short band for parents on the homepage, pointing to the full parents' page and a visit. */
export function ParentsStrip() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="parents-strip-title" className="relative overflow-x-clip bg-deep py-[var(--section-y)]">
      <div className="shell">
        <div className="grid items-center gap-12 rounded-3xl border border-white/10 bg-[linear-gradient(135deg,#17205a,#0f1640)] p-7 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
          <motion.figure
            initial={reduce ? false : { opacity: 0, rotate: -8, y: 30 }}
            whileInView={{ opacity: 1, rotate: -3, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="polaroid relative mx-auto w-full max-w-[22rem] lg:col-span-5"
          >
            <span aria-hidden className="tape absolute -top-4 left-1/2 z-10 h-7 w-28 -translate-x-1/2 rotate-2" />
            <div className="relative aspect-[4/3] overflow-hidden bg-panel">
              <Image src="/media/events/activity-mentor-talk.jpg" alt="A mentor speaking to students at the Skilastra lab in Dewas" fill sizes="(max-width:1024px) 80vw, 22rem" className="object-cover" />
            </div>
            <figcaption className="hand absolute inset-x-0 bottom-2 text-center text-[1.35rem] text-[#2340c7]">An activity session in Dewas</figcaption>
          </motion.figure>

          <div className="lg:col-span-7">
            <p className="hand text-[clamp(1.4rem,2.2vw,1.9rem)] text-[#ffe36e]">माता-पिता के लिए</p>
            <h2 id="parents-strip-title" className="t-display mt-1 max-w-2xl">
              Your child already spends hours on YouTube. Here, those hours turn into projects.
            </h2>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {points.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[1.02rem] text-chalk">
                  <Check aria-hidden className="mt-[0.2em] size-[1.05em] shrink-0 text-[#5ee0a0]" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Visit the centre together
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
