import { VideoBand } from "@/components/ui/VideoBand";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { DsaSheet } from "@/components/resources/DsaSheet";
import { DsaRoute } from "@/components/resources/DsaRoute";
import { dsaMustDoCount, dsaSheet, dsaSheetCount } from "@/content/dsa-sheet";
import { pageMeta } from "@/lib/seo";
import { fitDescription } from "@/lib/search";

export const metadata = pageMeta({
  title: `Free DSA sheet: ${dsaSheetCount} interview problems, step by step`,
  description: fitDescription(
    `${dsaSheetCount} data structures and algorithms problems in ${dsaSheet.length} steps, from warm-up maths to dynamic programming, with must-do picks and progress tracking. Free, no sign-up.`,
  ),
  path: "/resources/dsa-sheet",
});

export default function DsaSheetPage() {
  const facts = [
    [String(dsaSheetCount), "problems"],
    [String(dsaSheet.length), "steps"],
    [String(dsaMustDoCount), "must-dos"],
    ["₹0", "no sign-up"],
  ];
  return (
    <>
      <PageHero
        video="powerProgrammer"
        photo="laptopColour"
        title={"Free DSA\npractice sheet"}
        size="mega"
        note="from your first loop to DP, step by step"
        crumbs={[{ href: "/resources/dsa-sheet", label: "DSA sheet" }]}
        intro={`${dsaSheetCount} interview problems in ${dsaSheet.length} steps, in the order we'd teach them. Start with the must-dos if time is short, keep notes as you go, and pick up where you left off. Everything links to LeetCode, and your progress stays in this browser.`}
        actions={
          <>
            <a href="#sheet" className="btn btn-primary">
              Start practising
            </a>
            <a href="#route" className="btn btn-ghost">
              See the route
            </a>
          </>
        }
        aside={
          <div className="index-card relative mx-auto max-w-sm -rotate-2 rounded-sm px-7 pb-7 pt-3 lg:mr-0">
            <span aria-hidden className="tape absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-2" />
            <p className="flex h-10 items-center font-display text-lg font-bold [font-stretch:88%]">What&apos;s in the sheet</p>
            <dl className="mt-[1.6rem] grid grid-cols-2 gap-x-6">
              {facts.map(([n, l]) => (
                <div key={l} className="py-[0.8rem]">
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-[2.4rem] font-extrabold leading-none text-[#2340c7] [font-stretch:78%]">{n}</dd>
                  <dd className="mt-1 text-sm text-[#3d4560]">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />
      <div className="pt-16 lg:pt-24">
        <DsaRoute />
      </div>
      <section id="sheet" className="section scroll-mt-24" aria-labelledby="sheet-title">
        <div className="shell">
          <h2 id="sheet-title" className="t-display">
            The sheet
          </h2>
          <p className="t-lead mb-10 mt-4 max-w-2xl text-ink-soft">
            Short on time?{" "}
            <Link href="/guides/dsa-in-30-days" className="guide-link">
              Follow the 30-day plan
            </Link>{" "}
            through the {dsaMustDoCount} must-dos.
          </p>
          <DsaSheet />
        </div>
      </section>
      <VideoBand
        video="codeScreen"
        photo="codeText"
        id="dsa-cta"
        className="pt-[var(--section-y)]"
        title={<>Stuck on a pattern? Solve it with a mentor.</>}
        actions={
          <>
            <Link href="/programs/programming-dsa-placement" className="btn btn-primary">
              Programming, DSA &amp; Placement Prep
            </Link>
            <Link href="/programs/full-stack" className="btn btn-ghost">
              Full Stack Software Engineering
            </Link>
          </>
        }
      >
        Programming, DSA & Placement Prep, our in-person cohort, works through these patterns with explanations, timed contests and mock interviews.
      </VideoBand>
    </>
  );
}
