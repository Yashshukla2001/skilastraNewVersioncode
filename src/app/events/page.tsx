import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { EventRow } from "@/components/events/EventRow";
import { VideoBand } from "@/components/ui/VideoBand";
import { JsonLd } from "@/components/shell/JsonLd";
import { site } from "@/content/site";
import { splitEvents } from "@/lib/collections";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const revalidate = 3600; // re-evaluate upcoming/past status hourly

export const metadata = pageMeta({
  title: "Tech Events, AI Workshops & Hackathons | Skilastra",
  absolute: true,
  description: "Find confirmed Skilastra technology events, AI workshops, campus sessions and community activities in Dewas. Check dates and participation details.",
  path: "/events",
});

export default function EventsPage() {
  const { upcoming, past } = splitEvents();
  const real = upcoming.filter((e) => !e.sample);
  return (
    <>
      {real.map((e) => (
        <JsonLd
          key={e.slug}
          data={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: e.title,
            description: e.summary,
            startDate: e.start,
            ...(e.end ? { endDate: e.end } : {}),
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            eventStatus: "https://schema.org/EventScheduled",
            url: absoluteUrl(`/events/${e.slug}`),
            organizer: { "@type": "Organization", name: site.name, url: site.url },
            ...(e.location ? { location: { "@type": "Place", name: e.location } } : {}),
          }}
        />
      ))}
      <PageHero
        video="college"
        photo="contestDesks"
        size="mega"
        title={"Build, discuss and meet\nat Skilastra."}
        note="Workshops, campus sessions and community activities."
        crumbs={[{ href: "/events", label: "Events" }]}
        intro="One-day workshops, college sessions, hackathons and short bootcamps, at the centre or on your campus."
      />
      <section className="section !pt-16" aria-labelledby="upcoming-title">
        <div className="shell">
          <h2 id="upcoming-title" className="t-h2 mb-6">
            Upcoming
          </h2>
          {upcoming.length ? (
            <div className="border-t border-line">
              {upcoming.map((e, i) => (
                <EventRow key={e.slug} event={e} index={i} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-ink/20 p-10">
              <p className="t-h3">No events are scheduled right now</p>
              <p className="mt-2 max-w-lg text-chalk/70">Check this page for confirmed dates, eligibility and registration. Contact the team to ask about the next opportunity to participate.</p>
              <Link href="/contact" className="btn btn-primary mt-6">
                Ask about upcoming events
              </Link>
            </div>
          )}
        </div>
      </section>
      {past.length ? (
        <section className="section bg-deep" aria-labelledby="past-title">
          <div className="shell">
            <h2 id="past-title" className="t-h2 mb-6">
              Past highlights
            </h2>
            <div className="border-t border-line">
              {past.map((e, i) => (
                <EventRow key={e.slug} event={e} index={i} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <VideoBand
        video="presentation"
        photo="projectorRoom"
        title={<>Host a <span className="text-grad">Skilastra event</span></>}
        id="host-title"
        className="pt-[var(--section-y)]"
        actions={
          <a href="https://forms.gle/XAKNgYLUhp9wDLzv5" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Partner With Skilastra
          </a>
        }
      >
        Colleges, schools and student clubs can bring a workshop, seminar or hackathon to their campus.
      </VideoBand>
    </>
  );
}
