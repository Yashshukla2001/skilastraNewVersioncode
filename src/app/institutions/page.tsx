import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { ContactActions } from "@/components/shell/ContactActions";
import { MediaFrame } from "@/components/media/MediaFrame";
import { HoverPreviewList } from "@/components/ui/HoverPreviewList";
import { photos, videos } from "@/content/stock";

import { collaborationSteps, engagements } from "@/content/ecosystem";
import { faqGroups } from "@/content/faqs";
import { site } from "@/content/site";
import { institutionsEmail } from "@/lib/contact";
import { pageMeta } from "@/lib/seo";

const ENGAGEMENT_PHOTOS = [
  photos.projectorRoom.url,
  photos.contestDesks.url,
  photos.sessionListening.url,
  photos.computerLab.url,
  photos.whiteboard.url,
  photos.campusGroup.url,
  photos.laptopsRoom.url,
  photos.stickyNotes.url,
  photos.pairCoding.url,
];

export const metadata = pageMeta({
  title: "School & College Technology Partnerships | Skilastra",
  absolute: true,
  description:
    "Bring AI workshops, technology learning and Skilastra-managed campus delivery to schools and colleges in Dewas, Indore, Ujjain and Bhopal.",
  path: "/institutions",
});

const audiences = [
  { who: "School and college leaders", need: "who want a technology offering they can explain clearly to parents and students." },
  { who: "Faculty teams", need: "looking for practical activities, current tools and delivery support that fits the academic calendar." },
  { who: "Career and placement teams", need: "looking to strengthen student projects, technical preparation and professional exposure." },
  { who: "Student communities", need: "planning workshops, coding challenges or hackathons with a defined format and delivery team." },
];

const commitments = [
  { title: "Planning, curriculum and mentor coordination", body: "We plan the sessions, prepare the material and coordinate the mentors who deliver them." },
  { title: "Practical work and student assessments", body: "Students work on practical tasks, and we assess their progress against the agreed goals." },
  { title: "Managed by Skilastra", body: "The institution provides all computers and infrastructure. Skilastra does not arrange hardware." },
  { title: "Quality control and progress reviews", body: "We review delivery and student progress with your team at agreed points." },
];

export default function InstitutionsPage() {
  const instFaqs = faqGroups.find((g) => g.id === "institutions")?.items ?? [];
  return (
    <>
      <PageHero
        video="campusWalk"
        photo="campusGroup"
        size="mega"
        title={"Your campus. Your students.\nOur technology team."}
        note="Dewas, Indore, Ujjain and Bhopal"
        crumbs={[{ href: "/institutions", label: "For institutions" }]}
        intro="Schools and colleges in Dewas, Indore, Ujjain and Bhopal can book a standalone seminar or workshop or choose ongoing support. Your institution provides the computers and infrastructure. Skilastra manages lab operations, mentors, sessions and assessments."
        actions={
          <>
            <a href="#plan" className="btn btn-primary">
              Discuss an Institution Partnership
            </a>
            <a href="#engagements" className="btn btn-ghost">
              See what we run
            </a>
          </>
        }
      />

      <section aria-labelledby="who-title" className="relative z-10 -mt-[6vw]">
        <div className="shell">
          <div className="paper torn-top sheet-shadow rounded-b-xl md:rotate-[0.4deg]">
            <div className="paper-body pb-10 pt-12">
              <h2 id="who-title" className="font-display text-[1.6rem] font-bold leading-[var(--rule)] [font-stretch:88%] md:leading-[calc(var(--rule)*2)]">
                For institutions ready to put technology into practice
              </h2>
              <ul className="mt-2 grid gap-x-12 md:grid-cols-2">
                {audiences.map((a) => (
                  <li key={a.who} className="on-rule py-0 text-[1.05rem]">
                    <strong className="font-semibold">{a.who}</strong> <span className="text-ink-soft">{a.need}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="talks-band" className="shell pt-[var(--section-y)]">
        <Link href="/talks" className="chalkboard board-frame group relative block overflow-hidden rounded-xl px-8 py-12 md:px-14">
          <p className="chalk chalk-yellow text-[1.6rem]">new: talks by Yash Shukla</p>
          <h2 id="talks-band" className="mt-2 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-none text-[#f3f1e8] [font-stretch:82%]">
            Give students a clearer view of the work ahead.
          </h2>
          <p className="mt-4 max-w-2xl text-[#e6e3d6]/85">Tech careers, options after 10th and 12th, Yash&apos;s journey, motivation talks and tech seminars, at your school or college.</p>
          <span className="chalk mt-6 inline-block text-[1.4rem] underline decoration-2 underline-offset-8 group-hover:decoration-[#f5e27a]">see the talks and book one</span>
        </Link>
      </section>

      <section id="engagements" className="section bg-deep scroll-mt-20" aria-labelledby="eng-title">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="eng-title" className="t-h2 md:col-span-7">
              A first session. An ongoing partnership.
            </h2>
            <p className="t-lead text-chalk/75 md:col-span-5">Begin with an AI seminar or practical workshop. For ongoing delivery, agree a plan covering mentors, learning goals, lab use, assessments and progress reviews.</p>
          </div>
          <HoverPreviewList
            className="mt-14 border-t border-line"
            rows={engagements.map((e, i) => {
              const img = ENGAGEMENT_PHOTOS[i % ENGAGEMENT_PHOTOS.length];
              return {
                key: e.slug,
                image: img,
                content: (
                  <div className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:items-center md:gap-8">
                    <div className="flex items-center gap-4 md:col-span-4">
                      <span className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-white/10 lg:hidden">
                        <MediaFrame seed={`eng-${e.slug}`} src={img} alt="" className="absolute inset-0" sizes="56px" />
                      </span>
                      <h3 className="t-h3 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:text-accent">{e.title}</h3>
                    </div>
                    <p className="text-chalk/75 md:col-span-4">{e.summary}</p>
                    <div className="flex flex-wrap gap-2 md:col-span-2">
                      {e.formats.map((f) => (
                        <span key={f} className="chip text-chalk/80">
                          {f}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-muted md:col-span-2 md:text-right">{e.bestFor}</p>
                  </div>
                ),
              };
            })}
          />
        </div>
      </section>

      <section className="section bg-night" aria-labelledby="how-title">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 id="how-title" className="t-h2">
                How it works
              </h2>
              <p className="t-lead mt-6 text-chalk/75">We agree the scope, schedule, responsibilities and review points before delivery begins.</p>
              <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
                <MediaFrame seed="inst-how" src={photos.projectorRoom.url} video={videos.campusWalk.base} alt={videos.campusWalk.title} className="absolute inset-0" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep/70 to-transparent" />
              </div>
            </div>
          </div>
          <ol className="lg:col-span-8">
            {collaborationSteps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-8 md:grid-cols-[6rem_1fr]">
                <span aria-hidden className="hand text-[clamp(2.4rem,4vw,3.4rem)] font-bold leading-none text-[#ffe36e]">{i + 1}</span>
                <div>
                  <h3 className="t-h3">{s.title}</h3>
                  <p className="mt-2 text-chalk/75">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="commit-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="commit-title" className="t-display">
              What Skilastra takes responsibility for
            </h2>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {commitments.map((c) => (
                <li key={c.title} className="border-t border-line py-6">
                  <h3 className="t-h3">{c.title}</h3>
                  <p className="mt-2 text-ink-soft">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="plan" className="section bg-night scroll-mt-20" aria-labelledby="plan-title">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="plan-title" className="t-display">
              Discuss an Institution Partnership
            </h2>
            <p className="t-lead mt-6 text-chalk/75">
              Share your institution, student age group, available lab and preferred timeline. We&apos;ll discuss a suitable first engagement, ongoing support and
              responsibilities on each side.
            </p>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:block">
              <MediaFrame seed="campus-session" src={photos.classroomLaptop.url} video={videos.presentation.base} alt={videos.presentation.title} className="absolute inset-0" />
            </div>
            <ContactActions
              className="mt-8"
              message={site.whatsappMessages.institution}
              subject="Institutional session enquiry"
              email={institutionsEmail()}
            />
          </div>
          <div className="rounded-2xl border border-line bg-panel/50 p-5 sm:p-8 lg:col-span-8">
            <Enquiry kind="institution" enquiryType="Institutional engagement" />
          </div>
        </div>
      </section>

      {instFaqs.length ? (
        <section className="section bg-deep" aria-labelledby="ifaq">
          <div className="shell grid gap-10 lg:grid-cols-12">
            <h2 id="ifaq" className="t-h2 lg:col-span-4">
              Common questions
            </h2>
            <Accordion items={instFaqs} className="lg:col-span-8" />
          </div>
        </section>
      ) : null}
    </>
  );
}
