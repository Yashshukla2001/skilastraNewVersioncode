import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { CourseFinder } from "@/components/finder/CourseFinder";
import { ScrollSettle } from "@/components/ui/ScrollSettle";
import { site } from "@/content/site";
import { visiblePrograms } from "@/lib/programs";
import { toFinderProgram } from "@/lib/course-finder";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Find Your Mission | Skilastra Dewas",
  absolute: true,
  description: `Not sure which mission to pick? Answer five quick questions (your class or stage, experience, interest, time and payment plan) and get a suggested mission at ${site.name}, ${site.location.city}, with the reasons. No sign-up.`,
  path: "/cohort-finder",
});

export default function CourseFinderPage() {
  const programs = visiblePrograms();

  return (
    <>
      <PageHero
        video="studying"
        photo="tableWriting"
        title="What do you want to be able to do?"
        note="5 questions, about a minute"
        crumbs={[
          { href: "/programs", label: "Missions" },
          { href: "/cohort-finder", label: "Find Your Mission" },
        ]}
        intro={`Answer five quick questions and we'll suggest one of our ${programs.length} missions, with the reasons. Parents can answer for their child.`}
      />

      <section aria-label="Find Your Mission" className="relative z-20 -mt-[calc(6vw+2.5rem)] pb-[var(--section-y)]">
        <div className="shell">
          <ScrollSettle tilt={1.6} rise={70} className="origin-top-left">
            <CourseFinder programs={programs.map(toFinderProgram)} />
          </ScrollSettle>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Link href="/programs" className="card group block p-7 transition-colors hover:border-white/25">
              <span className="hand block text-2xl text-[#a9c1ff]">rather browse?</span>
              <span className="mt-1 block font-display text-2xl font-bold [font-stretch:88%]">See all {programs.length} missions and fees</span>
              <span className="mt-3 inline-block text-sm font-semibold text-accent group-hover:underline">Compare missions</span>
            </Link>
            <Link href="/parents" className="sticky-note group block -rotate-1 p-7 transition-transform hover:rotate-0">
              <span className="hand block text-2xl text-[#2340c7]">for parents</span>
              <span className="mt-1 block font-display text-2xl font-bold leading-tight [font-stretch:88%]">Fees, timings and trust, explained for parents</span>
              <span className="mt-3 inline-block text-sm font-semibold underline decoration-2 underline-offset-4">Read the parents page</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
