import Image from "next/image";
import Link from "next/link";
import { visitHref } from "@/lib/contact";
import { PageHero } from "@/components/ui/PageHero";
import { Founder } from "@/components/home/Founder";
import { MediaFrame } from "@/components/media/MediaFrame";
import { VideoBand } from "@/components/ui/VideoBand";
import { photos, videos } from "@/content/stock";
import { LeadTeam } from "@/components/about/LeadTeam";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Skilastra | Tech, AI & Career Ecosystem",
  absolute: true,
  description: "Meet the team building Skilastra in Dewas: practical technology learning, career preparation, 404 Club and partnerships with schools and colleges.",
  path: "/about",
});

/** Most coaching vs. how it works here. The left side gets crossed out in red pen. */
const contrast = [
  ["The teacher talks for two hours", "A short explanation, then you write the code"],
  ["Doubts wait for a doubt-clearing session", "Doubts get answered in the room, while you're stuck"],
  ["Notes and a certificate at the end", "A project at the end of every module"],
  ["You work alone", "You also build in teams and review each other's code"],
  ["Marks decide if you understood", "You explain what you built to the batch"],
  ["Learning stops when class ends", "Hackathons, coding contests, startup builds and Skilastra Tank"],
];

const phases = [
  { when: "Now", title: `Our first centre, in ${site.location.city}`, body: `Every cohort runs offline at our ${site.location.city} centre, plus workshops at colleges and schools nearby.` },
  { when: "Next", title: "More cohorts and team builds", body: "New subjects get added only once we can teach them properly." },
  { when: "Soon", title: "Online learning", body: "No launch date is confirmed yet. Register your interest and we'll let you know." },
  { when: "Then", title: "City by city", body: "More Skilastra centres in more cities, with partners who provide the space and systems while we bring everything else.", href: "/partner", cta: "Explore city partnerships" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        video="listening"
        photo="batchGroup"
        size="mega"
        title={"Build capability.\nOpen access."}
        note="Dewas is our starting point. India is our ambition."
        crumbs={[{ href: "/about", label: "About" }]}
        intro={`Too many students finish months of classes able to describe something but not build it. So we built a place where you learn by doing the work, with someone next to you when you get stuck. It started in ${site.location.city}, and it’s built to go city by city.`}
      />

      {/* Founder on a notebook page that overlaps the header's diagonal */}
      <section aria-labelledby="founder-title" className="relative z-10 -mt-[6vw]">
        <div className="shell">
          <div className="paper torn-top sheet-shadow rounded-b-xl">
            <div className="paper-body py-16 md:py-20">
              <Founder />
            </div>
          </div>
        </div>
      </section>

      {/* Red-pen comparison */}
      <section aria-labelledby="diff" className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="diff" className="t-display">
              The commitments behind the work
            </h2>
            <p className="hand mt-4 -rotate-1 text-2xl text-[#ffe36e]">Learning. Application. Accountability.</p>
          </div>
          <ul className="lg:col-span-8">
            {contrast.map(([before, after]) => (
              <li key={before} className="grid gap-2 border-t border-line py-6 md:grid-cols-2 md:gap-10">
                <p className="text-lg text-muted">
                  <span className="sr-only">Usually: </span>
                  <s className="decoration-[#d9302c] decoration-[3px]">{before}</s>
                </p>
                <p className="text-lg font-semibold text-chalk">
                  <span className="sr-only">Here: </span>
                  {after}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Two photos, taped */}
      <section aria-label="Inside a class" className="pb-[var(--section-y)]">
        <div className="shell grid gap-10 md:grid-cols-2">
          {[
            {
              title: "Understand it well enough to use it.",
              body: "Learn the foundations, practise them and apply them in projects. Explain your choices and use feedback to improve the result.",
              photo: photos.macbookCode.url,
              video: videos.devScreen.base,
              tilt: "-rotate-[1.5deg]",
            },
            {
              title: "Learn to contribute to a team.",
              body: "Discuss approaches, review work and present what you've built. Collaboration and communication belong alongside technical practice.",
              photo: photos.pairCoding.url,
              video: videos.classroomTeam.base,
              tilt: "rotate-[1.2deg] md:mt-16",
            },
          ].map((c) => (
            <article key={c.title} className={c.tilt}>
              <div className="relative overflow-hidden rounded-xl border border-white/10">
                <div className="relative aspect-[4/3]">
                  <MediaFrame seed={`about-${c.title}`} src={c.photo} video={c.video} alt="" className="absolute inset-0" parallax={30} />
                </div>
              </div>
              <h2 className="t-h2 mt-7">{c.title}</h2>
              <p className="mt-3 max-w-md text-lg text-ink-soft">{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Exsora */}
      <section aria-labelledby="exsora" className="section bg-night">
        <div className="shell grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-3">
            <Image src={site.media.logo ?? "/media/brand/skilastra-mark.png"} alt="" width={160} height={160} className="w-28 md:w-36" />
          </div>
          <div className="md:col-span-9">
            <h2 id="exsora" className="t-h2">
              Powered by {site.poweredBy}
            </h2>
            <p className="t-lead mt-5 max-w-2xl text-ink-soft">
              {site.name} is part of {site.poweredBy}. Our technology and business experience informs how we approach practical learning, project work and institutional
              delivery.
            </p>
            {site.poweredByUrl ? (
              <a href={site.poweredByUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8">
                Visit {site.poweredBy}
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {/* Where it's heading: a real sequence */}
      <section aria-labelledby="heading" className="section">
        <div className="shell">
          <h2 id="heading" className="t-h2">
            Build in Dewas. Connect across India.
          </h2>
          <p className="t-lead mt-5 max-w-3xl text-balance text-ink-soft">{site.ambition}</p>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {phases.map((p, i) => (
              <li key={p.when} className={i === 0 ? "sticky-note -rotate-1 p-7 text-[#2b2a1f]" : "rounded-xl border border-line p-7"}>
                <p className={i === 0 ? "hand text-2xl text-[#2340c7]" : "hand text-2xl text-accent"}>{p.when}</p>
                <h3 className="t-h3 mt-2">{p.title}</h3>
                <p className={i === 0 ? "mt-3 text-[#3d3a2a]" : "mt-3 text-ink-soft"}>{p.body}</p>
                {"href" in p && p.href ? (
                  <Link href={p.href} className="mt-4 inline-block font-semibold text-accent underline decoration-2 underline-offset-4 hover:text-chalk">
                    {p.cta}
                  </Link>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LeadTeam />

      <VideoBand
        video="presentation"
        photo="laptopsRoom"
        id="about-cta"
        title="Come and see the centre"
        kicker="bring your questions"
        actions={
          <>
            <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a Campus Visit
            </a>
            <Link href="/programs" className="btn btn-ghost">
              See missions and fees
            </Link>
          </>
        }
      >
        Visit the {site.location.city} centre, meet the team and ask anything. Discuss your goals, starting level, available sessions and fees before you decide.
      </VideoBand>
    </>
  );
}
