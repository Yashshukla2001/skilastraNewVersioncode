import { TalksHero } from "@/components/talks/TalksHero";
import { CareerMap } from "@/components/talks/CareerMap";
import { TopicCards } from "@/components/talks/TopicCards";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { ContactActions } from "@/components/shell/ContactActions";
import { VideoBand } from "@/components/ui/VideoBand";
import { WhatsAppIcon } from "@/components/icons";
import { talks } from "@/content/community";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/contact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Career and AI talks for schools and colleges",
  description: `${talks.by} gives talks on tech career clarity, AI and the future, options after 10th and 12th, his journey and motivation, plus tech sessions and seminars, at schools and colleges in and around ${site.location.city}.`,
  path: "/talks",
});

const ENGAGEMENT = "Career clarity & AI talk by Yash Shukla";

export default function TalksPage() {
  const wa = whatsappUrl(site.whatsappMessages.talk);
  return (
    <>
      <TalksHero />
      <CareerMap />

      {/* Topics on the board */}
      <section aria-labelledby="topics-title" className="chalkboard relative pb-[var(--section-y)] pt-8">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="topics-title" className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-none text-[#f3f1e8] [font-stretch:82%]">
              Talks you can book
            </h2>
            <p className="chalk chalk-yellow text-[1.5rem]">pick one, or mix two together</p>
          </div>
          <div className="mt-14">
            <TopicCards />
          </div>

          {/* Formats + audiences, chalked */}
          <div className="mt-20 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="chalk text-[2rem]">formats</h3>
              <table className="mt-4 w-full border-collapse text-left">
                <caption className="sr-only">Talk formats and how long they run</caption>
                <tbody>
                  {talks.formats.map((f) => (
                    <tr key={f.name} className="border-b-2 border-dashed border-white/25">
                      <th scope="row" className="py-3 pr-4 font-semibold text-[#f3f1e8]">
                        {f.name}
                      </th>
                      <td className="chalk chalk-blue py-3 text-right text-[1.3rem]">{f.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h3 className="chalk text-[2rem]">who it&apos;s for</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {talks.audiences.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[1.1rem] text-[#f3f1e8]">
                    <svg aria-hidden viewBox="0 0 24 20" className="h-4 w-5 shrink-0">
                      <path d="M2 11.5 8.5 17 22 2.5" fill="none" stroke="#f5e27a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {a}
                  </li>
                ))}
              </ul>
              <p className="chalk chalk-pink mt-6 rotate-[-1.5deg] text-[1.4rem]">in Hindi, English, or both</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" aria-labelledby="book-title" className="section scroll-mt-20 bg-night">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="book-title" className="t-display">
              Invite {talks.by.split(" ")[0]} to your school or college
            </h2>
            <ol className="mt-10 flex flex-col gap-6">
              {talks.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-3">
                  <span aria-hidden className="hand text-[2.6rem] font-bold leading-none text-[#ffe36e]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="t-h3">
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.title}
                    </h3>
                    <p className="mt-1 text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ContactActions className="mt-10" message={site.whatsappMessages.talk} subject="Talk invitation" variant="ink" />
          </div>
          <div className="lg:col-span-7">
            <Enquiry kind="institution" defaultTopic={ENGAGEMENT} enquiryType="Talk by Yash Shukla" intro="we'd like to invite Yash Shukla for a talk." submitLabel="Send the invitation" />
          </div>
        </div>
      </section>

      <VideoBand
        video="campusWalk"
        photo="campusGroup"
        id="talks-cta"
        className="pt-[var(--section-y)]"
        title="Help your students see what’s possible"
        kicker="one talk can change what a student picks next"
        actions={
          wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="size-4" /> Book a talk on WhatsApp
            </a>
          ) : (
            <a href="#book" className="btn btn-primary">
              Book a talk
            </a>
          )
        }
      >
        Tech careers, AI and the future, explained in a way students can act on. Schools and colleges in and around {site.location.city} can book a session.
      </VideoBand>
    </>
  );
}
