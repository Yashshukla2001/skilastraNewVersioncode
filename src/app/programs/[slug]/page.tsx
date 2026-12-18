import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, Award, CalendarDays, Check, CircleAlert, Clock, Languages, Layers, MapPin, PackageCheck, Signal, Timer, Users } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Accordion } from "@/components/ui/Accordion";
import { MediaFrame } from "@/components/media/MediaFrame";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { Curriculum } from "@/components/programs/Curriculum";
import { Certificates } from "@/components/programs/Certificates";
import { SectionNav } from "@/components/programs/SectionNav";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { ContactActions } from "@/components/shell/ContactActions";
import { JsonLd } from "@/components/shell/JsonLd";
import { StickyActionBar } from "@/components/programs/StickyActionBar";
import { WhatsAppIcon } from "@/components/icons";
import { SEATS_LEFT, paymentPlans, programBySlug } from "@/content/programs";
import { PlanList, Was } from "@/components/ui/Price";
import { site } from "@/content/site";
import { startsWithFirstMonth } from "@/content/first-month";
import { audienceLabel, batchLine, categoryMeta, formatLabel, pathwayTitle, relatedPrograms, visiblePrograms } from "@/lib/programs";
import { formatDate } from "@/lib/dates";
import { whatsappUrl } from "@/lib/contact";
import { pageMeta } from "@/lib/seo";
import { cohortSearchDescription, cohortSearchTitle, courseLd } from "@/lib/search";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visiblePrograms().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = programBySlug(slug);
  if (!p) return {};
  return pageMeta({
    title: cohortSearchTitle(p),
    description: cohortSearchDescription(p),
    path: `/programs/${p.slug}`,
    ownImage: true,
  });
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const p = visiblePrograms().find((x) => x.slug === slug);
  if (!p) notFound();

  const wa = whatsappUrl(site.whatsappMessages.program(p.name));
  const related = relatedPrograms(p, 3);
  const totalTopics = p.modules.reduce((n, m) => n + m.topics.length, 0);
  const combined = p.includesPrograms.map((s) => programBySlug(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const cta = p.availability === "open" ? "Enroll now" : "Reserve your seat";
  // Demo first: cohorts longer than a month start with an affordable first month.
  const monthFirst = startsWithFirstMonth(p.duration);

  const facts = [
    { icon: Users, k: "Who it suits", v: p.suits },
    { icon: Signal, k: "Level", v: p.level },
    { icon: Timer, k: "Duration", v: p.duration },
    { icon: Clock, k: "Guided hours", v: p.hours ? `${p.hours}+ hours` : null },
    { icon: CalendarDays, k: "Schedule", v: p.schedule },
    { icon: Users, k: "Seats left", v: `Only ${SEATS_LEFT}, book yours now` },
    { icon: MapPin, k: "Mode", v: [formatLabel[p.format], p.location].filter(Boolean).join(", ") },
    { icon: CalendarDays, k: p.batchStarted ? "Current cohort" : "Next cohort", v: batchLine(p) ?? "Ask us for the next start date" },
    { icon: Languages, k: "Language", v: p.language },
    { icon: Award, k: "Certificate", v: p.certificate ? "Certificate of completion" : null },
  ].filter((f) => f.v);

  const nav = [
    { id: "overview", label: "Overview" },
    { id: "curriculum", label: "Curriculum" },
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certificates" },
    { id: "fees", label: "Fees & timings" },
    { id: "enquire", label: "Enquire" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <>
      {/* Course data for search engines; offers and dates are only included once confirmed. */}
      <JsonLd data={courseLd(p)} />

      <PageHero
        size="mega"
        title={p.name}
        crumbs={[
          { href: "/programs", label: "Skilastra Cohorts" },
          { href: `/programs?category=${p.category}`, label: categoryMeta[p.category].short },
          { href: `/programs/${p.slug}`, label: p.name },
        ]}
        intro={
          <>
            <p className="font-semibold text-chalk">{p.short}</p>
            <p className="mt-2">{p.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {[p.level, p.duration, p.hours ? `${p.hours}+ hours` : null, `In person, ${site.location.city}`, `${p.modules.length} modules`].filter(Boolean).map((x) => (
                <li key={x} className="rounded-full border border-white/25 bg-deep/40 px-3 py-1.5 text-chalk">
                  {x}
                </li>
              ))}
            </ul>
            <ul className="mt-5 grid max-w-xl gap-2 rounded-2xl border border-[#5ee0a0]/30 bg-[#5ee0a0]/[0.07] p-4 text-[0.95rem] text-chalk">
              <li className="flex items-start gap-2.5">
                <Check className="mt-[0.2em] size-4 shrink-0 text-[#5ee0a0]" strokeWidth={3} aria-hidden />
                <span>
                  <strong className="font-semibold text-white">Complimentary internship &amp; 100% placement support</strong>, included in your fee
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-[0.2em] size-4 shrink-0 text-[#5ee0a0]" strokeWidth={3} aria-hidden />
                <span>
                  <strong className="font-semibold text-white">100% offline</strong>: we believe real learning and growth happen in the room
                </span>
              </li>
            </ul>
          </>
        }
        actions={
          <>
            <a href="#enquire" className="btn btn-primary">
              {cta}
            </a>
            <a href="#curriculum" className="btn btn-ghost">
              View curriculum
            </a>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            ) : null}
          </>
        }
        aside={
          <div className="relative hidden rotate-[1.5deg] lg:block">
            <span aria-hidden className="tape absolute -top-3 left-10 z-10 h-7 w-28 -rotate-6" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <MediaFrame seed={`${p.slug}-hero`} src={p.media.image} video={p.media.video} alt={`${p.name} at Skilastra`} className="absolute inset-0" eager />
            </div>
            {p.fee ? (
              <p className="sticky-note hand absolute -left-8 -top-6 z-10 -rotate-3 px-5 py-3 text-[1.6rem] text-[#2b2a1f]">
                {p.feeWas ? <Was className="block text-lg">{p.feeWas}</Was> : null}
                {p.fee.replace(/ per month$/, "")}
                <span className="block text-base text-[#4a4632]">per month</span>
              </p>
            ) : null}
          </div>
        }
      />

      <SectionNav items={nav} />

      <div className="shell grid gap-12 pb-14 pt-24 lg:grid-cols-12 lg:gap-10">
        {/* Main column */}
        <div className="flex flex-col gap-20 lg:col-span-8">
          <section id="overview" className="scroll-mt-28" aria-labelledby="overview-title">
            <h2 id="overview-title" className="t-h2">
              About this cohort
            </h2>
            <p className="t-lead mt-6 text-ink-soft">{p.overview}</p>

            <h3 className="t-h3 mt-12">What you’ll be able to do</h3>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {p.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 border-t border-line py-3.5">
                  <svg aria-hidden viewBox="0 0 24 20" className="mt-1 h-4 w-5 shrink-0">
                    <path d="M2 11.5 8.5 17 22 2.5" fill="none" stroke="#ffe36e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-chalk">{o}</span>
                </li>
              ))}
            </ul>

            {combined.length ? (
              <div className="mt-12">
                <h3 className="t-h3">This track brings together</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {combined.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/programs/${c.slug}`} className="card card-hover group flex h-full flex-col p-4">
                        <span className="text-sm text-muted">{c.duration}</span>
                        <span className="mt-1 flex items-start justify-between gap-2 font-semibold">
                          {c.name}
                          <ArrowUpRight className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                        </span>
                        <span className="mt-1 text-sm text-muted">{c.short}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <h3 className="t-h3 mt-12 flex items-center gap-2">
              <PackageCheck className="size-5 text-accent" aria-hidden /> What’s included
            </h3>
            <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {p.includes.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-ink-soft">
                  <Check className="mt-1 size-4 shrink-0 text-ok" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold text-muted">Who it’s for</h3>
                <ul className="mt-3 flex flex-col gap-1.5 text-ink-soft">
                  {p.audiences.map((a) => (
                    <li key={a}>{audienceLabel[a]}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-muted">Before you start</h3>
                <ul className="mt-3 flex flex-col gap-1.5 text-ink-soft">
                  {p.prerequisites.length ? p.prerequisites.map((x) => <li key={x}>{x}</li>) : <li>None</li>}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-muted">Skill areas</h3>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {p.pathways.map((x) => (
                    <li key={x}>
                      <Link href={`/programs?area=${x}`} className="link-u text-ink-soft hover:text-chalk">
                        {pathwayTitle(x)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="curriculum" className="scroll-mt-28" aria-labelledby="curriculum-title">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="curriculum-title" className="t-h2">
                What you’ll learn
              </h2>
              <p className="text-sm text-muted">
                {p.modules.length} modules, {totalTopics} topics and {p.projects.length} projects
              </p>
            </div>
            <div className="mt-8">
              <Curriculum modules={p.modules} />
            </div>
          </section>

          <section id="projects" className="scroll-mt-28" aria-labelledby="projects-title">
            <h2 id="projects-title" className="t-h2">
              What you’ll build
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {p.projects.map((x, i) => (
                <li key={x.title}>
                  <div className={i % 2 ? "sticky-note h-full rotate-1 p-6 text-[#2b2a1f]" : "sticky-note h-full -rotate-1 p-6 text-[#2b2a1f]"}>
                    <h3 className="font-display text-xl font-bold [font-stretch:90%]">{x.title}</h3>
                    <p className="mt-1 text-[#4a4632]">{x.summary}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="t-h3 mt-12 flex items-center gap-2">
              <Layers className="size-5 text-accent" aria-hidden /> Tools & technologies
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tools.map((t) => (
                <li key={t} className="chip text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <Certificates name={p.name} />

          <section id="fees" className="scroll-mt-28" aria-labelledby="fees-title">
            <h2 id="fees-title" className="t-h2">
              Fees and timings
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="paper relative overflow-hidden rounded-xl">
                <div className="paper-body py-6">
                <p className="text-sm font-semibold text-muted">Monthly fee</p>
                {p.feeWas ? <Was className="mt-2 block text-2xl font-semibold">{`${p.feeWas} per month`}</Was> : null}
                <p className="mt-1 font-display text-5xl font-extrabold tracking-tight">{p.fee ?? "On enquiry"}</p>
                <PlanList className="mt-4" />
                {monthFirst ? (
                  <p className="mt-4 border-l-2 border-[#2340c7] pl-3 text-[0.95rem] leading-relaxed">
                    <strong className="font-semibold">Book a campus visit first.</strong> Meet a mentor and discuss your starting level, available sessions, time
                    commitment and fees before you enrol.
                  </p>
                ) : null}
                <a href="#enquire" className="btn btn-primary mt-6 w-full">
                  {cta}
                </a>
                </div>
              </div>
              <div className="card p-6">
                <p className="text-sm font-semibold text-muted">Timing options</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {p.batches.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-chalk">
                      <Check className="size-4 text-ok" aria-hidden /> {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm font-semibold text-muted">Schedule</p>
                <p className="mt-1 text-chalk">{p.schedule ?? "Shared on enquiry"}</p>
                <p className="mt-5 text-sm font-semibold text-muted">{p.batchStarted ? "Current cohort" : "Next cohort"}</p>
                <p className="mt-1 text-chalk">{batchLine(p) ?? "Ask us for the next start date"}</p>
              </div>
            </div>
            {p.contentStatus === "draft" ? (
              <p className="mt-6 flex gap-3 rounded-xl border border-white/10 p-4 text-sm text-ink-soft">
                <CircleAlert className="size-5 shrink-0 text-accent" aria-hidden />
                {paymentPlans.short}
              </p>
            ) : null}
          </section>
        </div>

        {/* Sticky fee card */}
        <aside className="lg:col-span-4" aria-label="Cohort summary">
          <div className="lg:sticky lg:top-24">
            <div className="card relative overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden lg:hidden">
                <MediaFrame seed={`${p.slug}-m`} src={p.media.image} alt="" className="absolute inset-0" />
              </div>
              <div className="p-6">
                <StatusBadge availability={p.availability} />
                {p.feeWas ? <Was className="mt-4 block text-lg">{p.feeWas}</Was> : null}
                <p className="font-display text-4xl font-extrabold tracking-tight">{p.fee ?? "Fee on enquiry"}</p>
                <p className="mt-1 text-xs text-muted">58% off. Prepay 12 months for ₹21,600 (₹1,800 a month, was ₹72,000).</p>
                {monthFirst ? <p className="mt-3 text-sm font-semibold text-[#a9c1ff]">Book a campus visit before you enrol</p> : null}
                <ul className="mt-5 flex flex-col divide-y divide-white/10 text-sm">
                  {facts.map((f) => (
                    <li key={f.k} className="flex items-center justify-between gap-4 py-2.5">
                      <span className="flex items-center gap-2 text-muted">
                        <f.icon className="size-4" aria-hidden /> {f.k}
                      </span>
                      <span className="text-right font-medium text-chalk">{f.v}</span>
                    </li>
                  ))}
                </ul>
                <a href="#enquire" className="btn btn-primary mt-6 w-full">
                  {cta}
                </a>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-3 w-full">
                    <WhatsAppIcon className="size-4" /> Ask on WhatsApp
                  </a>
                ) : (
                  <a href="#curriculum" className="btn btn-ghost mt-3 w-full">
                    View curriculum
                  </a>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Enquiry */}
      <section id="enquire" className="section bg-night scroll-mt-20" aria-labelledby="enquire-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="enquire-title" className="t-display">
              {p.availability === "open" ? `Enroll in ${p.name}` : `Reserve your seat in ${p.name}`}
            </h2>
            <p className="t-lead mt-6 text-ink-soft">
              {monthFirst
                ? "Send a few details and we’ll reply with available sessions, the next cohort’s dates and the confirmed fee, and tell you honestly if the cohort suits you."
                : "Send a few details and we’ll reply with available sessions, the next cohort’s dates and the confirmed fee, and tell you honestly if the cohort suits you."}
            </p>
            <ContactActions className="mt-8" message={site.whatsappMessages.program(p.name)} subject={`${p.name} enquiry`} variant="ink" />
          </div>
          <div className="lg:col-span-7">
            <Enquiry kind="student" program={p.slug} enquiryType={`Cohort: ${p.name} (${p.short})`} submitLabel={p.availability === "open" ? "Send application" : "Send enquiry"} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section scroll-mt-20" aria-labelledby="pfaq-title">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <h2 id="pfaq-title" className="t-h2 lg:col-span-4">
            Questions about {p.name}
          </h2>
          <div className="card px-6 lg:col-span-8">
            <Accordion items={p.faqs} className="!border-t-0 [&>div:last-child]:border-b-0" />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length ? (
        <section className="section !pt-0" aria-labelledby="related-title">
          <div className="shell">
            <h2 id="related-title" className="t-h2 mb-10">
              You might also like
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProgramCard program={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <StickyActionBar label={cta} whatsapp={wa} />
    </>
  );
}
