import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { HeroStart } from "@/components/home/HeroStart";
import { InfoTape } from "@/components/home/InfoTape";
import { FeeSheet } from "@/components/home/FeeSheet";
import { PathCompare } from "@/components/home/PathCompare";
import { ReviewStrip } from "@/components/home/ReviewStrip";
import { ParentsStrip } from "@/components/home/ParentsStrip";
import { FirstMonth } from "@/components/home/FirstMonth";
import { dsaSheet, dsaSheetCount } from "@/content/dsa-sheet";
import { ClassSteps } from "@/components/home/ClassSteps";
import { BuildScene } from "@/components/home/BuildScene";
import { VideoWall } from "@/components/home/VideoWall";
import { CrossTapes } from "@/components/home/CrossTapes";
import { BeyondPosters } from "@/components/home/BeyondPosters";
import { TankStage } from "@/components/home/TankStage";
import { CommunityTeaser } from "@/components/home/CommunityTeaser";
import { ReelRoom } from "@/components/home/ReelRoom";
import { ReviewScreen } from "@/components/home/ReviewScreen";
import { PartnerBand } from "@/components/home/PartnerBand";
import { VisitArch } from "@/components/home/VisitArch";
import { CircleCta } from "@/components/home/CircleCta";
import { MediaFrame } from "@/components/media/MediaFrame";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/shell/JsonLd";
import { engagements } from "@/content/ecosystem";
import { allFaqs } from "@/content/faqs";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { sortPrograms, visiblePrograms } from "@/lib/programs";
import { telUrl } from "@/lib/contact";

export default function Home() {
  const programs = sortPrograms(visiblePrograms(), "relevance");
  const faqs = allFaqs.slice(0, 10);
  const tel = telUrl();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      <HeroStart />
      <Hero />
      <InfoTape />
      <FeeSheet programs={programs} dsa={{ count: dsaSheetCount, steps: dsaSheet.length }} />
      <PathCompare />
      <ReviewStrip />
      <ParentsStrip />
      <FirstMonth />
      <ClassSteps />
      <BuildScene />
      <VideoWall />
      <CrossTapes
        a={["C", "C++", "Python", "Java", "Web development", "MERN", "DSA"]}
        b={["Hackathons", "Startup builds", "Idea pitching", "Skilastra Tank", "Real projects", "Coding contests"]}
      />
      <BeyondPosters />
      <TankStage />
      <ReelRoom />
      <CommunityTeaser />

      {/* Colleges and schools */}
      <section aria-labelledby="inst-title" className="relative bg-deep pb-[var(--section-y)] pt-[calc(var(--section-y)*1.1)]">
        <div className="shell grid items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="relative -rotate-2 overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-[4/3]">
                <MediaFrame seed="inst" src={photos.projectorRoom.url} video={videos.campusWalk.base} alt={videos.campusWalk.title} className="absolute inset-0" parallax={40} />
              </div>
            </div>
            <span aria-hidden className="tape absolute -top-3 left-10 h-7 w-28 -rotate-6" />
          </div>
          <div className="lg:col-span-6">
            <h2 id="inst-title" className="t-display">
              Your campus. Skilastra&apos;s technology team.
            </h2>
            <p className="t-lead mt-6 max-w-xl text-ink-soft">
              Bring AI and technology learning to your students. Start with a campus session or discuss ongoing support for mentors, practical work, assessments and
              delivery.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {engagements.slice(0, 7).map((e) => (
                <li key={e.slug} className="rounded-full border border-line px-3.5 py-1.5 text-[0.95rem] text-chalk">
                  {e.title}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="https://forms.gle/XAKNgYLUhp9wDLzv5" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Partner With Skilastra
              </a>
              <Link href="/institutions" className="btn btn-ghost">
                Explore school and college partnerships
              </Link>
            </div>
            <Link href="/talks" className="sticky-note hand mt-10 inline-block -rotate-2 px-6 py-4 text-[1.4rem] leading-snug text-[#2b2a1f] transition-transform hover:rotate-0">
              Invite founder Yash Shukla to discuss AI, technology careers and the questions your students are asking.
            </Link>
          </div>
        </div>
      </section>

      <PartnerBand />

      <ReviewScreen cohortNames={Object.fromEntries(programs.map((p) => [p.slug, p.name]))} />

      {/* Questions */}
      <section aria-labelledby="faq-title" className="relative bg-deep pb-[var(--section-y)]">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="t-display">
              Before you join Skilastra
            </h2>
            <div className="sticky-note hand mt-10 w-60 -rotate-2 p-5 text-[1.35rem] leading-snug">
              Something else?{" "}
              {tel ? (
                <a href={tel} className="underline decoration-2 underline-offset-4">
                  Call {site.contact.phoneDisplay}
                </a>
              ) : (
                <Link href="/contact" className="underline decoration-2 underline-offset-4">
                  Ask us
                </Link>
              )}
              , we’ll explain properly.
            </div>
            <Link href="/parents" className="mt-6 block w-60 rotate-1 rounded-xl border border-white/15 bg-panel p-5 transition-colors hover:border-white/30">
              <span className="hand block text-[1.5rem] text-[#ffe36e]">for parents</span>
              <span className="mt-1 block text-sm text-chalk/80">Fees, timings and trust, explained plainly.</span>
            </Link>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
            <Link href="/contact" className="mt-6 inline-block font-semibold text-accent underline decoration-2 underline-offset-4">
              Ask your own question
            </Link>
          </div>
        </div>
      </section>

      <VisitArch />
      <CircleCta />
    </>
  );
}
