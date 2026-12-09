import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SampleTag } from "@/components/ui/StatusBadge";
import { MediaFrame } from "@/components/media/MediaFrame";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { ContactActions } from "@/components/shell/ContactActions";
import { eventBySlug, eventTypeLabel } from "@/content/events";
import { site } from "@/content/site";
import { eventStatus, visibleEvents } from "@/lib/collections";
import { formatDate, formatTime } from "@/lib/dates";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visibleEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = eventBySlug(slug);
  if (!e) return {};
  return pageMeta({ title: e.title, description: e.summary, path: `/events/${e.slug}`, noindex: e.sample });
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const e = visibleEvents().find((x) => x.slug === slug);
  if (!e) notFound();
  const status = eventStatus(e);
  const when = [formatDate(e.start, { weekday: "long" }), formatTime(e.start) && `${formatTime(e.start)}${e.end && formatTime(e.end) ? `–${formatTime(e.end)}` : ""}`]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <PageHero
        title={e.title}
        crumbs={[
          { href: "/events", label: "Events" },
          { href: `/events/${e.slug}`, label: e.title },
        ]}
        intro={e.summary}
        actions={
          <>
            {e.sample ? <SampleTag className="!px-3 !py-1.5 !text-sm">Sample entry — not a real event</SampleTag> : null}
            {status !== "past" && e.registrationUrl ? (
              <a href={e.registrationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Register <ExternalLink className="size-4" aria-hidden />
              </a>
            ) : status !== "past" ? (
              <a href="#enquire" className="btn btn-primary">
                Ask about this event
              </a>
            ) : (
              <Link href="/events" className="btn btn-primary">
                See upcoming events
              </Link>
            )}
          </>
        }
        aside={
          <dl className="grid gap-4 rounded-2xl border border-line bg-panel/70 p-6 text-sm">
            <div>
              <dt className="text-muted">Status</dt>
              <dd className={status === "past" ? "font-semibold text-chalk/70" : "font-semibold text-accent"}>
                {status === "past" ? "This event has ended" : status === "live" ? "Happening now" : "Upcoming"}
              </dd>
            </div>
            <div>
              <dt className="text-muted">When</dt>
              <dd className="font-medium">{when}</dd>
            </div>
            <div>
              <dt className="text-muted">Where</dt>
              <dd className={e.location ? "font-medium" : "text-muted"}>{e.location ?? "Venue shared on registration"}</dd>
            </div>
            <div>
              <dt className="text-muted">Type</dt>
              <dd className="font-medium">
                {eventTypeLabel[e.type]}, {e.format === "offline" ? "in person" : e.format}
              </dd>
            </div>
            <div>
              <dt className="text-muted">For</dt>
              <dd className="font-medium">{e.audience}</dd>
            </div>
          </dl>
        }
      />
      <section className="section bg-night !pt-16">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-h2">{status === "past" ? "What happened" : "About this event"}</h2>
            <p className="mt-6 text-lg text-chalk/80">{e.description}</p>
            {e.highlights.length ? (
              <ul className="mt-10 flex flex-col gap-3">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-4 border-b border-line pb-3 text-lg">
                    <span aria-hidden className="mt-2.5 size-2 shrink-0 rotate-45 bg-marigold" />
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="lg:col-span-5">
            <MediaFrame seed={e.slug} hue={e.hue} src={e.media[0] ?? null} alt={`${e.title} photo`} className="aspect-[4/3] rounded-xl" />
          </div>
        </div>
      </section>
      {status !== "past" && !e.registrationUrl ? (
        <section id="enquire" className="section surface-mist scroll-mt-20" aria-labelledby="ev-enq">
          <div className="shell grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="ev-enq" className="t-display">
                Ask about this event
              </h2>
              <p className="t-lead mt-6 text-ink-soft">Registration details will be shared with you directly.</p>
              <ContactActions className="mt-8" variant="ink" message={site.whatsappMessages.event(e.title)} subject={`${e.title} — enquiry`} />
            </div>
            <div className="lg:col-span-7">
              <Enquiry kind="general" event={e.slug} enquiryType={`Event: ${e.title}`} intro={`I have a question about ${e.title}.`} defaultTopic="general" />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
