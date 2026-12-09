import Link from "next/link";
import { dsaSheet, dsaSheetCount } from "@/content/dsa-sheet";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { ContactActions } from "@/components/shell/ContactActions";
import { MediaFrame } from "@/components/media/MediaFrame";
import { VideoBand } from "@/components/ui/VideoBand";
import { photos } from "@/content/stock";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { atCentres } from "@/lib/where";

export const metadata = pageMeta({
  title: "Online cohorts (coming soon)",
  description: `Skilastra online batches are being planned. Join the waitlist and tell us which cohort you want online. Until then, every cohort runs in person at ${atCentres()}.`,
  path: "/online",
});

/** The plan, written as a to-do list on paper: done items ticked, the rest still open. */
const plan = [
  { done: true, text: "Same cohorts and projects as the Dewas classroom" },
  { done: false, text: "Live classes with a mentor, not pre-recorded videos" },
  { done: false, text: "Recordings afterwards, for revision" },
  { done: false, text: "Mentor hours and code reviews online" },
  { done: false, text: "A batch group so you're not learning alone" },
  { done: false, text: "Fees and timings, confirmed before the first batch" },
];

export default function OnlinePage() {
  return (
    <>
      <PageHero
        video="coffeeDev"
        photo="macbookProgramming"
        size="mega"
        title={"Online batches\nare coming"}
        note="not open yet, we'll message you first"
        crumbs={[{ href: "/online", label: "Online" }]}
        intro={`We're preparing live online classes for people anywhere in India who can't come to a centre. Until they open, every cohort runs in person at ${atCentres()}.`}
        actions={
          <>
            <a href="#waitlist" className="btn btn-primary">
              Join the waitlist
            </a>
            <Link href="/dewas" className="btn btn-ghost">
              Learn in person in {site.location.city}
            </Link>
          </>
        }
      />

      <section aria-labelledby="plans-title" className="relative z-10 -mt-[6vw] pb-[var(--section-y)]">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="paper torn-top sheet-shadow rounded-b-xl lg:col-span-7 lg:-rotate-[0.8deg]">
            <div className="paper-body pb-10 pt-12">
              <h2 id="plans-title" className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[var(--rule)] [font-stretch:82%] md:leading-[calc(var(--rule)*2)]">
                The plan so far
              </h2>
              <ul className="mt-4">
                {plan.map((x) => (
                  <li key={x.text} className="relative flex min-h-[var(--rule)] items-end gap-3 pb-[0.3rem] text-[1.08rem]">
                    <span aria-hidden className="absolute -left-9 bottom-[0.45rem] grid size-5 place-items-center rounded-sm border-2 border-[#2340c7]">
                      {x.done ? (
                        <svg viewBox="0 0 24 20" className="h-4 w-5 -translate-y-1 translate-x-0.5">
                          <path d="M2 11.5 8.5 17 22 2.5" fill="none" stroke="#d9302c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : null}
                    </span>
                    <span>
                      <span className="sr-only">{x.done ? "Done: " : "Still to do: "}</span>
                      {x.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="hand mt-6 text-xl text-[#2340c7]">this is the plan, not a date. we&apos;ll confirm everything when it opens.</p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rotate-2 overflow-hidden rounded-xl border border-white/10">
              <div className="relative aspect-[4/3]">
                <MediaFrame seed="online-side" src={photos.laptopTable.url} alt="" className="absolute inset-0" />
              </div>
              <span className="absolute bottom-2 right-3 text-xs text-white/60">Stock photo</span>
            </div>
          </div>
        </div>
      </section>

      <section id="waitlist" aria-labelledby="wl-title" className="section scroll-mt-20 bg-night">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead title="Join the waitlist" id="wl-title">
              Tell us which cohort you want online. The cohorts with the most requests open first.
            </SectionHead>
            <ContactActions className="mt-8" message={site.whatsappMessages.online} subject="Online waitlist" variant="ink" />
          </div>
          <div className="lg:col-span-7">
            <Enquiry kind="student" enquiryType="Online waitlist" intro="I'd like to join the waitlist for the online cohorts." submitLabel="Join the waitlist" />
          </div>
        </div>
      </section>

      <VideoBand
        video="codeScreen"
        photo="codeText"
        id="start-now"
        className="pt-[var(--section-y)]"
        title="Don't want to wait?"
        kicker="start practising tonight"
        actions={
          <>
            <Link href="/resources/dsa-sheet" className="btn btn-primary">
              Open the free DSA sheet
            </Link>
            <Link href="/programs" className="btn btn-ghost">
              See in-person cohorts
            </Link>
          </>
        }
      >
        Our DSA sheet has {dsaSheetCount} interview problems in {dsaSheet.length} steps, with progress tracking, free and without sign-up. Or come to {atCentres()}.
      </VideoBand>
    </>
  );
}
