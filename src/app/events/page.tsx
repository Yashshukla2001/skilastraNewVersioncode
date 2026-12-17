import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { EventRow } from "@/components/events/EventRow";
import { VideoBand } from "@/components/ui/VideoBand";
import { MediaGallery } from "@/components/media/MediaGallery";
import { activity } from "@/content/media";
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
  const { upcoming } = splitEvents();
  const real = upcoming;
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
      {upcoming.length ? (
        <section className="section !pt-16" aria-labelledby="upcoming-title">
          <div className="shell">
            <h2 id="upcoming-title" className="t-h2 mb-6">
              Upcoming
            </h2>
            <div className="border-t border-line">
              {upcoming.map((e, i) => (
                <EventRow key={e.slug} event={e} index={i} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="section !pt-16" aria-labelledby="activity-title">
        <div className="shell">
          <h2 id="activity-title" className="t-h2">
            From our activity sessions
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-chalk/70">Team rounds, speaking up in front of the cohort and sessions with mentors, at the Skilastra centre in Dewas.</p>
          <div className="mt-10">
            <MediaGallery items={activity} />
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-dashed border-ink/20 p-8">
            <div>
              <p className="t-h3">Want to be at the next one?</p>
              <p className="mt-2 max-w-lg text-chalk/70">Ask the team about the next workshop or activity session.</p>
            </div>
            <Link href="/contact" className="btn btn-primary">
              Ask about upcoming events
            </Link>
          </div>
        </div>
      </section>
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
