import Link from "next/link";
import { BadgeCheck, EyeOff, Lock, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { ScrollSettle } from "@/components/ui/ScrollSettle";
import { CentreMap } from "@/components/shell/CentreMap";
import { AddressNote } from "@/components/shell/AddressNote";
import { JsonLd } from "@/components/shell/JsonLd";
import { WhatsAppIcon } from "@/components/icons";
import { AskList } from "@/components/parents/AskList";
import { ParentStory } from "@/components/parents/ParentStory";
import { parents } from "@/content/parents";
import { site } from "@/content/site";
import { sortPrograms, visiblePrograms } from "@/lib/programs";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { absoluteUrl, pageMeta } from "@/lib/seo";
import { atCentres } from "@/lib/where";

export const metadata = pageMeta({
  title: "For parents: fees, timings and trust",
  description: `For parents: fees, timings, language, certificates and how enrolment works at ${site.name}, a tech, AI and marketing startup ecosystem with its first centre in ${site.location.city}. Visit with your child, then start with one affordable month before you decide.`,
  path: "/parents",
});

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const ICONS = { lock: Lock, eye: EyeOff, shield: ShieldCheck, badge: BadgeCheck } as const;

export default function ParentsPage() {
  const programs = sortPrograms(visiblePrograms(), "fee-asc");
  const fees = programs.map((p) => p.feeAmount).filter((n): n is number => n != null);
  const minFee = fees.length ? inr(Math.min(...fees)) : null;
  const maxFee = fees.length ? inr(Math.max(...fees)) : null;
  const forSchool = programs.filter((p) => p.audiences.includes("school-students"));
  const forCollege = sortPrograms(
    visiblePrograms().filter((p) => p.featured && !p.audiences.includes("school-students")),
    "relevance",
  ).slice(0, 5);
  const tel = telUrl();
  const wa = whatsappUrl(parents.whatsapp);

  // Six things parents ask first. Every answer comes from what's already confirmed on the site.
  const first = [
    {
      q: "Where does it happen?",
      a: `Offline, at ${atCentres()}. Online batches haven't started yet. Call us for directions; the full address is on the contact page.`,
    },
    {
      q: "What language is it taught in?",
      a: "Mostly Hinglish, so ideas land properly. Code, notes and material are in English.",
    },
    {
      q: "What are the timings?",
      a: "Weekday morning, weekday evening and weekend batches for most cohorts. We confirm the exact times for the next batch on a call or WhatsApp.",
    },
    {
      q: "How much are the fees?",
      a: `${minFee && maxFee ? `From ${minFee} to ${maxFee}, depending on the cohort. ` : ""}Fees shown are indicative: the final fee and any instalment option are confirmed at enrolment, and the refund policy is given in writing before you pay.`,
    },
    {
      q: "Is a job guaranteed?",
      a: "No. We don't promise jobs or placements. We prepare students with real projects, a portfolio, resume reviews and interview practice.",
    },
    {
      q: "Is there a certificate?",
      a: "Yes, a Skilastra certificate of completion after meeting the cohort criteria. It isn't a university degree or a government-recognised qualification.",
    },
  ];

  const faqs = [
    ...parents.faqs,
    {
      q: "My child is in Class 6 to 12. What can they learn?",
      a: `These cohorts are built for school students: ${forSchool.map((p) => p.name).join(", ")}. Try the cohort finder, or call us, to pick the right one.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: absoluteUrl("/parents"),
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      <PageHero
        video="studying"
        photo="classroomLaptop"
        size="mega"
        title={parents.title}
        note={parents.note}
        noteLang="hi"
        crumbs={[{ href: "/parents", label: "For parents" }]}
        intro={parents.intro}
        actions={
          <>
            {tel ? (
              <a href={tel} className="btn btn-primary !min-h-[3.3rem] !px-6">
                <Phone aria-hidden className="size-4" /> Call {site.contact.phoneDisplay}
              </a>
            ) : null}
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[3.3rem]">
                <WhatsAppIcon className="size-5" /> Ask on WhatsApp
              </a>
            ) : null}
          </>
        }
        aside={
          <figure className="paper sheet-shadow relative mx-auto max-w-md rotate-2 rounded-sm lg:mr-0">
            <span aria-hidden className="tape absolute -top-3 left-10 z-10 h-7 w-28 -rotate-6" />
            <div className="paper-body pb-8 pt-8">
              <p lang="hi" className="hand text-[1.7rem] leading-[var(--rule)] text-[#2340c7]">
                {parents.letter.greeting}
              </p>
              {parents.letter.body.map((l) => (
                <p key={l} className="hand text-[1.28rem] leading-[var(--rule)] text-[#161b2e]">
                  {l}
                </p>
              ))}
              <figcaption className="hand mt-2 text-right text-[1.3rem] leading-[var(--rule)] text-[#2340c7]">— {parents.letter.signoff}</figcaption>
            </div>
          </figure>
        }
      />

      {/* Six things parents ask first */}
      <section aria-labelledby="first-title" className="section !pt-28 lg:!pt-36">
        <div className="shell">
          <p lang="hi" className="hand text-[1.7rem] text-[#ffe36e]">
            {parents.firstQuestions.kicker}
          </p>
          <h2 id="first-title" className="t-h2 mt-1 max-w-3xl">
            {parents.firstQuestions.title}
          </h2>
          <ScrollSettle className="paper torn-top sheet-shadow mt-10 origin-top-left rounded-b-xl">
            <dl className="paper-body grid gap-x-14 pb-10 pt-14 md:grid-cols-2">
              {first.map((f, i) => (
                <div key={f.q} className="relative border-b border-dashed border-[#cfdaf2] py-6 last:border-0 md:[&:nth-last-child(2)]:border-0">
                  <span aria-hidden className="absolute -left-12 top-6 hidden font-display text-[1.6rem] font-extrabold text-[#d9302c]/70 [font-stretch:75%] md:block">
                    {i + 1}
                  </span>
                  <dt className="hand text-[1.65rem] leading-tight text-[#d9302c]">{f.q}</dt>
                  <dd className="mt-2 text-[1.08rem] leading-relaxed text-[#161b2e]">{f.a}</dd>
                </div>
              ))}
            </dl>
          </ScrollSettle>
        </div>
      </section>

      {/* Which cohort for my child */}
      <section aria-labelledby="which-title" className="section !pt-0">
        <div className="shell">
          <h2 id="which-title" className="t-h2 max-w-3xl">
            Which cohort suits your child?
          </h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 [&>*]:min-w-0">
            <ScrollSettle tilt={-3} rise={60} className="lg:col-span-4">
              <CourseCard
                title="In school (Class 6 to 12)"
                list={forSchool.map((p) => ({ slug: p.slug, name: p.name, meta: [p.duration, p.fee].filter(Boolean).join(" · ") }))}
              />
            </ScrollSettle>
            <ScrollSettle tilt={3} rise={100} className="lg:col-span-4">
              <CourseCard
                title="In college, or finished studies"
                list={forCollege.map((p) => ({ slug: p.slug, name: p.name, meta: [p.duration, p.fee].filter(Boolean).join(" · ") }))}
                more={{ href: "/programs", label: `See all ${programs.length} cohorts` }}
              />
            </ScrollSettle>
            <Link
              href="/cohort-finder?for=child"
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-panel p-7 transition-colors hover:border-white/25 lg:col-span-4"
            >
              <span aria-hidden className="flex gap-2">
                {"ABCD".split("").map((l, i) => (
                  <span
                    key={l}
                    className={
                      i === 1
                        ? "grid size-9 place-items-center rounded-full bg-[#ffe36e] font-display text-sm font-bold text-[#0e1430]"
                        : "grid size-9 place-items-center rounded-full border-2 border-white/30 font-display text-sm font-bold text-white/60"
                    }
                  >
                    {l}
                  </span>
                ))}
              </span>
              <span className="mt-6 block font-display text-[1.9rem] font-bold leading-tight [font-stretch:88%]">Find out in a minute</span>
              <span className="mt-2 block text-chalk/80">Answer five quick questions for your child and get a suggestion, with the reasons.</span>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent group-hover:underline">Open the cohort finder</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Steps: pinned scroll story */}
      <ParentStory />

      {/* Trust */}
      <section aria-labelledby="trust-title" className="section relative bg-night">
        <div className="shell">
          <h2 id="trust-title" className="t-h2 max-w-3xl">
            {parents.trust.title}
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {parents.trust.items.map((t) => {
              const Icon = ICONS[t.icon as keyof typeof ICONS];
              return (
                <li key={t.title} className="flex gap-5 rounded-2xl border border-white/10 bg-panel/70 p-6">
                  <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#ffe36e]/10 text-[#ffe36e]">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.35rem] font-bold leading-tight [font-stretch:90%]">{t.title}</h3>
                    <p className="mt-2 leading-relaxed text-chalk/85">{t.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-muted">
            From our{" "}
            <Link href="/terms" className="underline underline-offset-4 hover:text-chalk">
              terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-chalk">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Questions to ask */}
      <section aria-labelledby="ask-title" className="section">
        <div className="shell grid gap-12 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <h2 id="ask-title" className="t-h2">
              {parents.ask.title}
            </h2>
            <p className="sticky-note hand mt-10 max-w-sm -rotate-2 p-6 text-[1.4rem] leading-snug">{parents.ask.note}</p>
          </div>
          <ScrollSettle tilt={-2} className="lg:col-span-7">
            <AskList />
          </ScrollSettle>
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="pfaq" className="section !pt-0">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="pfaq" className="t-h2">
              More questions
            </h2>
            <p className="mt-6 text-sm text-muted">Worth reading too</p>
            <ul className="mt-2 flex flex-col gap-2">
              <li>
                <Link href="/guides/after-12th-computer-careers" className="guide-link">
                  After 12th and into computers: the options
                </Link>
              </li>
              <li>
                <Link href="/guides/book-a-demo-then-first-month" className="guide-link">
                  Book a demo, then what to check in the first month
                </Link>
              </li>
            </ul>
          </div>
          <div className="card px-6 lg:col-span-8">
            <Accordion items={faqs} className="!border-t-0 [&>div:last-child]:border-b-0" />
          </div>
        </div>
      </section>

      {/* Visit */}
      <section aria-labelledby="visit-title" className="section bg-night">
        <div className="shell grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="visit-title" className="t-display">
              Come with your child
            </h2>
            <p className="t-lead mt-6 max-w-md text-chalk/85">Call before you come, so a mentor is free to show you around and fix your child&apos;s demo class.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {tel ? (
                <a href={tel} className="btn btn-primary !min-h-[3.3rem] !px-6">
                  <Phone aria-hidden className="size-4" /> {site.contact.phoneDisplay}
                </a>
              ) : null}
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[3.3rem]">
                  <WhatsAppIcon className="size-5" /> WhatsApp
                </a>
              ) : null}
              <Link href="/dewas#visit" className="btn btn-ghost !min-h-[3.3rem]">
                Plan a visit
              </Link>
            </div>
            <AddressNote className="mt-12 lg:mx-0" />
          </div>
          <div className="lg:col-span-7">
            <CentreMap />
          </div>
        </div>
      </section>
    </>
  );
}

function CourseCard({ title, list, more }: { title: string; list: { slug: string; name: string; meta: string }[]; more?: { href: string; label: string } }) {
  return (
    <div className="index-card h-full rounded-sm px-6 pb-6 pt-3">
      <h3 className="flex h-10 items-center font-display text-[1.25rem] font-bold leading-tight [font-stretch:88%]">{title}</h3>
      <ul className="mt-[1.6rem]">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/programs/${p.slug}`} className="group flex items-baseline justify-between gap-3 leading-[1.6rem]">
              <span className="min-w-0 font-semibold text-[#161b2e] group-hover:underline">{p.name}</span>
              <span className="shrink-0 text-xs text-[#59617e]">{p.meta}</span>
            </Link>
          </li>
        ))}
      </ul>
      {more ? (
        <Link href={more.href} className="mt-[1.6rem] inline-block text-sm font-semibold leading-[1.6rem] text-[#2340c7] underline decoration-2 underline-offset-4">
          {more.label}
        </Link>
      ) : null}
    </div>
  );
}
