"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { SocialIcon } from "@/components/icons";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The lead team: the two co-founders as big photo cards on the night background. Each photo
 * sits in a gradient frame that lights up on hover (CardFx sets the pointer glow), with the
 * name and role over a soft fade at the bottom. Only facts the team has given us are shown;
 * a bio appears once one is added in content/site.ts.
 */
type Person = { name: string; role: string; focus: string; image: string; photo: string; bio: string | null; linkedin: string | null; instagram?: string | null; tag: string };

export function LeadTeam() {
  const reduce = useReducedMotion();
  const people: Person[] = [
    { ...site.founder, name: site.founder.name ?? "Founder", focus: "Started Skilastra in " + site.location.city, tag: "Founder" },
    { ...site.cofounder, tag: "Co-founder" },
  ];
  return (
    <section className="section relative overflow-x-clip bg-night" aria-labelledby="lead-team">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(70,100,255,0.22),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(170,80,255,0.18),transparent)]" />
      <div className="shell relative">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/55">The people behind it</p>
        <h2 id="lead-team" className="t-display mt-3">
          The lead team
        </h2>
        <p className="t-lead mt-5 max-w-2xl text-ink-soft">
          Yash Shukla and Saloni Satpute lead {site.name}, supported by the team behind its learning, operations, outreach and community.
        </p>
        <ul className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-2 lg:gap-14">
          {people.map((m, i) => (
            <motion.li
              key={m.name}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}
              className={i === 1 ? "sm:mt-16" : ""}
            >
              <article className="card-hover group relative overflow-hidden rounded-2xl p-[1.5px] [background:linear-gradient(150deg,#38d6ff,#5b8cff_45%,#c23cff)]">
                <div className="relative overflow-hidden rounded-[calc(1rem-1.5px)] bg-[#0a1030]">
                  <div className="relative aspect-[1/1.12]">
                    <Image
                      src={m.photo}
                      alt={`${m.name}, ${m.role}`}
                      fill
                      sizes="(max-width:640px) 90vw, 40vw"
                      className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(180deg,transparent,rgba(6,9,26,0.92))]" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#04060e]/80 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-white">{m.tag}</span>
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <h3 className="font-display text-3xl font-extrabold leading-none sm:text-4xl">{m.name}</h3>
                      <p className="mt-2 text-sm font-semibold text-[#9db4ff]">{m.role}</p>
                    </div>
                  </div>
                </div>
              </article>
              <p className="mt-5 text-lg text-chalk/90">{m.focus}.</p>
              {m.bio ? <p className="mt-2 text-chalk/75">{m.bio}</p> : null}
              {m.linkedin || m.instagram ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {m.linkedin ? (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      <SocialIcon platform="linkedin" className="size-4" /> LinkedIn
                    </a>
                  ) : null}
                  {m.instagram ? (
                    <a href={m.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      <SocialIcon platform="instagram" className="size-4" /> Instagram
                    </a>
                  ) : null}
                </div>
              ) : null}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
