import { CrossTapes } from "@/components/home/CrossTapes";
import { MediaFrame } from "@/components/media/MediaFrame";
import { photos, videos } from "@/content/stock";
import Link from "next/link";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ProgramDiscovery } from "@/components/programs/ProgramDiscovery";
import { ProgramRow } from "@/components/programs/ProgramRow";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { ContactActions } from "@/components/shell/ContactActions";
import { site } from "@/content/site";
import { eventTypeLabel } from "@/content/events";
import { categoryMeta, missionLabel, sortPrograms, visiblePrograms } from "@/lib/programs";
import { paymentPlans } from "@/content/programs";
import { PlanList, Was } from "@/components/ui/Price";
import { splitEvents } from "@/lib/collections";
import { JsonLd } from "@/components/shell/JsonLd";
import { fitDescription } from "@/lib/search";
import { formatDate } from "@/lib/dates";
import { absoluteUrl, pageMeta } from "@/lib/seo";
import { atCentres } from "@/lib/where";

export const revalidate = 3600; // keeps upcoming/past event labels current

export const metadata = pageMeta({
  title: `Skilastra Cohorts | Coding, AI & Career Courses in ${site.location.city}`,
  absolute: true,
  description: fitDescription(
    `Compare 25 in-person cohorts in ${site.location.city} by skill, project and duration. Explore Python, AI, web development and interview preparation at ₹2,500 per month, down from ₹6,000.`,
  ),
  path: "/programs",
});

export default function ProgramsPage() {
  const programs = visiblePrograms();
  const featured = programs.filter((p) => p.featured);
  const { upcoming } = splitEvents();
  const glance = sortPrograms(programs, "relevance");

  return (
    <>
      {/* The cohort pages as a list, so search engines can show them together. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Skilastra Cohorts in ${site.location.city}`,
          itemListElement: glance.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/programs/${p.slug}`), name: missionLabel(p) })),
        }}
      />
      <PageHero
        video="codeScreen"
        photo="batchCheer"
        title={"Choose your cohort"}
        size="mega"
        note="Build your first website. Automate your work. Get ready for interviews."
        crumbs={[{ href: "/programs", label: "Skilastra Cohorts" }]}
        intro={
          <>
            {programs.filter((p) => p.category !== "skills").length} flagship cohorts and {programs.filter((p) => p.category === "skills").length} computer &amp; office courses, all 100% offline at {atCentres()}, because we believe real learning happens in the room. Classes are 1 hour a day, and every one includes complimentary internship and 100% placement support. {paymentPlans.line} Discuss your learning goal,
            starting level and timetable with the team.
          </>
        }
        aside={
          <div className="sticky-note relative mx-auto max-w-sm -rotate-2 p-7 text-[#2b2a1f] lg:mr-0">
            <span aria-hidden className="tape absolute -top-3 left-8 h-7 w-24 rotate-3" />
            <p className="hand text-[1.7rem] leading-tight text-[#2340c7]">not sure where to start?</p>
            <ul className="hand mt-3 flex flex-col gap-1.5 text-[1.3rem] leading-snug">
              <li>
                new to computers → <Link href="/programs/computer-ai-productivity" className="underline decoration-2 underline-offset-4">Computer Fundamentals</Link>
              </li>
              <li>
                placements soon → <Link href="/programs/programming-dsa-placement" className="underline decoration-2 underline-offset-4">Programming &amp; DSA</Link>
              </li>
              <li>
                want to build apps → <Link href="/programs/full-stack" className="underline decoration-2 underline-offset-4">Full Stack</Link>
              </li>
              <li>
                love AI → <Link href="/programs/ai-agentic-ai" className="underline decoration-2 underline-offset-4">AI &amp; Agentic AI</Link>
              </li>
              <li>
                creative side → <Link href="/programs/ui-ux-design" className="underline decoration-2 underline-offset-4">UI/UX</Link> or <Link href="/programs/content-creation" className="underline decoration-2 underline-offset-4">Content</Link>
              </li>
            </ul>
            <Link href="/cohort-finder" className="hand mt-4 block text-[1.35rem] leading-snug text-[#2340c7] underline decoration-2 underline-offset-4">
              still unsure? answer 5 questions →
            </Link>
            <p className="mt-2 text-sm text-[#4a4632]">Or call us and we&apos;ll suggest one honestly.</p>
          </div>
        }
      />

      {featured.length ? (
        <section className="pb-16 pt-24 md:pb-20 lg:pt-32" aria-labelledby="featured-title">
          <div className="shell">
            <h2 id="featured-title" className="t-h2 mb-8">
              Where most people start
            </h2>
            <ul className="grid gap-4">
              {featured.slice(0, 2).map((p) => (
                <li key={p.slug}>
                  <ProgramRow program={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section bg-deep !pt-16" aria-labelledby="all-programs">
        <div className="shell">
          <h2 id="all-programs" className="t-h2 mb-10">
            All {programs.length} cohorts
          </h2>
          <Suspense fallback={<p className="text-muted">Loading programs…</p>}>
            <ProgramDiscovery programs={programs} />
          </Suspense>
        </div>
      </section>

      <div className="mb-[var(--section-y)]">
        <CrossTapes a={["C", "C++", "Python", "Java", "MERN", "DSA"]} b={["Data analytics", "Data science", "AI & ML", "Generative AI", "Cyber security"]} />
      </div>

      <section className="section !pt-0" aria-labelledby="glance-title">
        <div className="shell">
          <h2 id="glance-title" className="t-h2">
            Compare cohorts
          </h2>
          <div className="card mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Cohort comparison table, scroll sideways on small screens">
            <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-sm font-semibold text-muted">
                  <th scope="col" className="px-5 py-4 font-medium">Cohort</th>
                  <th scope="col" className="px-5 py-4 font-medium">Area</th>
                  <th scope="col" className="px-5 py-4 font-medium">Level</th>
                  <th scope="col" className="px-5 py-4 font-medium">Duration</th>
                  <th scope="col" className="px-5 py-4 font-medium">Hours</th>
                  <th scope="col" className="px-5 py-4 text-right font-medium">Fee</th>
                </tr>
              </thead>
              <tbody>
                {glance.map((p) => (
                  <tr key={p.slug} className="group border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.03]">
                    <th scope="row" className="px-5 py-3.5 font-semibold">
                      <Link href={`/programs/${p.slug}`} className="link-u">
                        {p.name}
                      </Link>
                      <span className="block text-xs font-normal text-muted">{p.short}</span>
                    </th>
                    <td className="px-5 py-3.5 text-ink-soft">{categoryMeta[p.category].short}</td>
                    <td className="px-5 py-3.5 text-ink-soft">{p.level}</td>
                    <td className="px-5 py-3.5 text-ink-soft">{p.duration ?? "—"}</td>
                    <td className="px-5 py-3.5 text-ink-soft">{p.hours ? `${p.hours}+` : "—"}</td>
                    <td className="px-5 py-3.5 text-right font-display text-base font-bold">{p.feeWas ? <Was className="mr-2 text-sm font-normal">{p.feeWas}</Was> : null}{p.fee ?? "On enquiry"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PlanList className="mt-6 max-w-2xl text-chalk" />
        </div>
      </section>

      <section className="section bg-night" aria-labelledby="opps-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="opps-title" className="t-h2">
              Workshops and events
            </h2>
            <p className="t-lead mt-5 text-chalk/75">A workshop is an easy way to try us out before you join a full cohort.</p>
            <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
              <MediaFrame seed="programs-opps" src={photos.contestDesks.url} video={videos.college.base} alt={videos.college.title} className="absolute inset-0" />
            </div>
            {!site.flags.onlineProgramsLive ? (
              <p className="mt-8 rounded-xl border border-line p-5 text-sm text-chalk/75">
                <strong className="text-chalk">No online launch date is confirmed.</strong> Every cohort runs in person at {atCentres()}.{" "}
                <Link href="/online" className="font-semibold text-accent underline underline-offset-4">
                  Register your interest in online learning
                </Link>
                .
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-7">
            {upcoming.length ? (
              <ul className="border-t border-line">
                {upcoming.slice(0, 4).map((e) => (
                  <li key={e.slug} className="border-b border-line">
                    <Link href={`/events/${e.slug}`} className="group flex flex-wrap items-baseline justify-between gap-3 py-6">
                      <span>
                        <span className="block text-sm text-muted">
                          {eventTypeLabel[e.type]}
                        </span>
                        <span className="t-h3 block transition-colors group-hover:text-accent">{e.title}</span>
                      </span>
                      <span className="text-chalk/80">{formatDate(e.start)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-chalk/70">No upcoming events are scheduled right now.</p>
            )}
            <Link href="/events" className="btn btn-ghost mt-8">
              See all events
            </Link>
          </div>
        </div>
      </section>

      <section id="enquire" className="section scroll-mt-20" aria-labelledby="enquire-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="enquire-title" className="t-display">
              Not sure which cohort to choose?
            </h2>
            <p className="t-lead mt-6 text-ink-soft">
              Tell us where you are now and what you want to build. We&apos;ll suggest a cohort, or tell you honestly if none of them fits yet.
            </p>
            <ContactActions className="mt-8" message={site.whatsappMessages.student} variant="ink" subject="Cohort enquiry" />
          </div>
          <div className="lg:col-span-7">
            <Enquiry kind="student" enquiryType="Cohort guidance" />
          </div>
        </div>
      </section>
    </>
  );
}
