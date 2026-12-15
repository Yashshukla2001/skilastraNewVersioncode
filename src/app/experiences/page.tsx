import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { MediaGallery } from "@/components/media/MediaGallery";
import { MediaFrame } from "@/components/media/MediaFrame";
import { Marquee } from "@/components/ui/Marquee";
import { beyondClass, tank } from "@/content/ecosystem";
import { photos as stockPhotos } from "@/content/stock";
import { whatsappUrl } from "@/lib/contact";
import { site } from "@/content/site";
import { visibleMedia, splitEvents } from "@/lib/collections";
import { formatDate } from "@/lib/dates";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600; // keeps upcoming/past event labels current

export const metadata = pageMeta({
  title: "Inside Skilastra | Projects, Sessions & Community",
  absolute: true,
  description: "See approved photos, videos and work from Skilastra: technology learning, student demonstrations, campus sessions and the 404 Club community.",
  path: "/experiences",
});

export default function ExperiencesPage() {
  const media = visibleMedia();
  const reel = media.find((m) => m.kind === "video" && m.video) ?? null;
  const { past } = splitEvents();
  const hasPlaceholders = media.some((m) => m.placeholder);

  return (
    <>
      <PageHero
        video="presentation"
        photo="laptopsRoom"
        size="mega"
        title={"Inside Skilastra"}
        note="from our Dewas centre"
        crumbs={[{ href: "/experiences", label: "Inside Skilastra" }]}
        intro="Photos and short clips from sessions at our Dewas centre: the lab, the mentors and the students building their work."
        actions={
          <>
            <Link href="/events" className="btn btn-primary">
              See upcoming events
            </Link>
            <Link href="/programs" className="btn btn-ghost">
              See missions
            </Link>
          </>
        }
      />

      <section className="bg-deep pb-20" aria-labelledby="reel-title">
        <div className="shell">
          <h2 id="reel-title" className="sr-only">
            Highlight reel
          </h2>
          <figure>
            <MediaFrame
              seed="highlight-reel"
              variant="orbit"
              hue={0.12}
              src={reel?.src ?? site.media.heroPoster}
              video={reel?.video ?? site.media.heroVideo}
              alt={reel?.alt ?? "Skilastra highlight reel"}
              className="aspect-[16/9] rounded-xl md:aspect-[21/9]"
              sizes="100vw"
            />
            <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-muted">
              <span>{reel ? reel.caption : "Highlight reel"}</span>
              {reel?.placeholder ? <span className="text-xs">Stock</span> : null}
            </figcaption>
          </figure>
        </div>
      </section>

      <Marquee
        items={["Hackathons", "Startup builds", "Idea pitching", "Skilastra Tank", "Real projects", "Coding contests", "Workshops", "Demo days"]}
        className="tape relative z-10 -mx-[3vw] -rotate-1 py-4 font-display text-[clamp(1.5rem,3.5vw,2.6rem)] font-extrabold text-[#2b2a26] [font-stretch:82%]"
      />

      <section className="section" aria-labelledby="beyond-list-title">
        <div className="shell">
          <h2 id="beyond-list-title" className="t-h2">
            What happens beyond class
          </h2>
          <ul className="mt-10 border-t border-line">
            {beyondClass.map((b) => (
              <li key={b.slug} className="grid gap-5 border-b border-line py-8 md:grid-cols-12 md:items-center md:gap-8">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 md:col-span-3">
                  <MediaFrame seed={`exp-${b.slug}`} src={stockPhotos[b.photo].url} alt="" className="absolute inset-0" sizes="(max-width:768px) 100vw, 25vw" />
                </div>
                <div className="md:col-span-5">
                  <h3 className="t-h3">{b.title}</h3>
                  <p className="hand mt-1 text-xl text-accent">{b.line}</p>
                </div>
                <p className="text-ink-soft md:col-span-4">{b.body}</p>
              </li>
            ))}
            <li className="grid gap-5 border-b border-line py-8 md:grid-cols-12 md:items-center md:gap-8">
              <div className="sticky-note grid aspect-[16/10] place-items-center p-4 text-center font-display text-3xl font-extrabold leading-none text-[#2b2a1f] [font-stretch:80%] md:col-span-3">
                SKILASTRA TANK
              </div>
              <div className="md:col-span-5">
                <h3 className="t-h3">{tank.name}</h3>
                <p className="hand mt-1 text-xl text-[#ffe36e]">{tank.line}</p>
              </div>
              <div className="md:col-span-4">
                <p className="text-ink-soft">{tank.body}</p>
                {whatsappUrl(site.whatsappMessages.tank) ? (
                  <a href={whatsappUrl(site.whatsappMessages.tank)!} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-4 !min-h-10 text-sm">
                    Register your idea
                  </a>
                ) : null}
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section bg-night" aria-labelledby="gallery-title">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 id="gallery-title" className="t-h2">
              Gallery
            </h2>
            {hasPlaceholders ? (
              <p className="max-w-md text-sm text-muted">
                Everything marked “stock” is a licence-free photo or clip from Unsplash or Mixkit. We’ll replace them with our own as we take them.
              </p>
            ) : null}
          </div>
          {media.length ? <MediaGallery items={media} /> : <p className="text-chalk/70">Photos and videos will appear here soon.</p>}
        </div>
      </section>

      {past.length ? (
        <section className="section bg-deep" aria-labelledby="past-title">
          <div className="shell">
            <h2 id="past-title" className="t-h2 mb-10">
              Past event highlights
            </h2>
            <ul className="border-t border-line">
              {past.map((e) => (
                <li key={e.slug} className="border-b border-line">
                  <Link href={`/events/${e.slug}`} className="group grid gap-2 py-6 md:grid-cols-[10rem_1fr_auto] md:items-baseline md:gap-8">
                    <span className="text-muted">{formatDate(e.start)}</span>
                    <span className="t-h3 transition-colors group-hover:text-accent">
                      {e.title}
                      {e.sample ? <span className="ml-2 align-middle text-sm font-normal text-muted">(sample entry)</span> : null}
                    </span>
                    <span className="text-sm text-muted">View recap</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section bg-night" aria-labelledby="exp-cta">
        <div className="shell grid gap-8 md:grid-cols-2 md:items-end">
          <h2 id="exp-cta" className="t-display">
            Want this on your campus?
          </h2>
          <div>
            <p className="t-lead text-ink-soft">We run workshops, hackathons and short bootcamps at colleges and schools in and around Dewas.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://forms.gle/XAKNgYLUhp9wDLzv5" target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                Partner With Skilastra
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Contact the team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
