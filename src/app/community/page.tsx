import Image from "next/image";
import Link from "next/link";
import { CommunityHero } from "@/components/community/CommunityHero";
import { NameTagWall } from "@/components/community/NameTagWall";
import { FlapBoard } from "@/components/community/FlapBoard";
import { EarlyAccessPass } from "@/components/community/EarlyAccessPass";
import { CrossTapes } from "@/components/home/CrossTapes";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/shell/JsonLd";
import { community } from "@/content/community";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { clubJoinUrl, whatsappUrl } from "@/lib/contact";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "404 Club | Tech & AI Community in Dewas | Skilastra",
  absolute: true,
  description: "Join 404 Club, a free tech and AI community in Dewas. Find meetups, workshops, hackathons, collaborators and job alerts. Open to everyone.",
  path: "/community",
});

export default function CommunityPage() {
  const f = site.founder;
  const wa = whatsappUrl(site.whatsappMessages.community);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: community.name,
          url: absoluteUrl("/community"),
          logo: absoluteUrl(community.logo),
          description: community.intro,
          founder: { "@type": "Person", name: community.by },
          parentOrganization: { "@type": "EducationalOrganization", name: site.name, url: site.url },
          areaServed: site.location.city,
        }}
      />
      <CommunityHero />
      <CrossTapes
        a={["Networking", "Meetups", "Hackathons", "Projects", "Referrals", "Opportunities"]}
        b={["10th pass", "BCA", "BTech", "Passouts", "Career switchers", "Founders", "Anyone curious"]}
      />
      <NameTagWall />
      <FlapBoard />

      {/* Behind it */}
      <section aria-labelledby="behind-title" className="relative pb-[var(--section-y)]">
        <div className="shell grid items-center gap-14 lg:grid-cols-12">
          <figure className="relative mx-auto w-full max-w-[20rem] lg:col-span-4">
            <div className="polaroid relative -rotate-3">
              <span aria-hidden className="tape absolute -top-4 left-1/2 z-10 h-8 w-32 -translate-x-1/2 rotate-2" />
              <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(165deg,#e4e9ff_0%,#b9a6ff_55%,#8a5cff_100%)]">
                <Image src={f.image} alt={`${community.by}, founder of ${site.name}`} fill sizes="20rem" className="object-cover object-top" />
              </div>
              <figcaption className="hand absolute inset-x-0 bottom-2.5 text-center text-[1.5rem] text-[#2340c7]">{community.by}</figcaption>
            </div>
          </figure>
          <div className="lg:col-span-8">
            <h2 id="behind-title" className="t-display">
              Who&apos;s behind it
            </h2>
            <p className="t-lead mt-6 max-w-2xl text-ink-soft">
              Founded by {community.by} with the {site.name} team, {community.name} brings people together around technology, ideas and opportunities. Our
              ambition is a connected network of local communities, beginning with {site.location.city}.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-xl border border-white/10">
                <div className="relative aspect-[16/10]">
                  <MediaFrame seed="community-side-1" src={photos.batchCheer.url} video={videos.classroomTeam.base} alt="" className="absolute inset-0" />
                </div>
              </div>
              <div className="sticky-note -rotate-1 p-6 text-[#2b2a1f]">
                <p className="hand text-2xl text-[#2340c7]">announced on WhatsApp first</p>
                <p className="mt-2">Meetup dates, venue and how each one works are shared in the {community.name} WhatsApp group before anywhere else.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Early access */}
      <section id="join" aria-labelledby="join-title" className="section scroll-mt-20 bg-night">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="join-title" className="t-display">
              Join {community.name}
            </h2>
            <p className="t-lead mt-5 text-ink-soft">
              Membership is free and open to everyone. Register using the {community.name} Google Form.
            </p>
            <div className="mt-10">
              <EarlyAccessPass />
            </div>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-10">
                <WhatsAppIcon className="size-4" /> Or ask us a question on WhatsApp
              </a>
            ) : null}
          </div>
          <div className="lg:col-span-7">
            <div className="card p-8 sm:p-10">
              <p className="hand text-2xl text-[#ffe36e]">two minutes, one form</p>
              <h3 className="t-h2 mt-2">Register for {community.name}</h3>
              <p className="mt-4 text-ink-soft">
                Tell us who you are and what you&apos;re interested in. You&apos;ll hear about meetups, events, free workshops, hackathons and job alerts from the
                community.
              </p>
              <a href={clubJoinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 !min-h-[3.3rem]">
                Join {community.name}
              </a>
              <p className="t-small mt-3 opacity-70">Free membership. Open to everyone.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Related" className="shell grid gap-6 py-[var(--section-y)] md:grid-cols-2">
        <Link href="/#tank" className="card card-hover group p-8">
          <p className="hand text-2xl text-[#ffe36e]">for founders</p>
          <p className="t-h2 mt-2">Skilastra Tank</p>
          <p className="mt-3 text-ink-soft">Pitch your idea to a panel and get honest feedback.</p>
        </Link>
        <Link href="/talks" className="card card-hover group p-8">
          <p className="hand text-2xl text-[#a9c1ff]">for schools and colleges</p>
          <p className="t-h2 mt-2">Career and AI talks</p>
          <p className="mt-3 text-ink-soft">Invite {community.by} to talk to your students about tech careers and the future.</p>
        </Link>
      </section>
    </>
  );
}
