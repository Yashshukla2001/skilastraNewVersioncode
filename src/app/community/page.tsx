import Image from "next/image";
import Link from "next/link";
import { CommunityHero } from "@/components/community/CommunityHero";
import { NameTagWall } from "@/components/community/NameTagWall";
import { FlapBoard } from "@/components/community/FlapBoard";
import { EarlyAccessPass } from "@/components/community/EarlyAccessPass";
import { ClubJoinForm } from "@/components/community/ClubJoinForm";
import { CrossTapes } from "@/components/home/CrossTapes";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/shell/JsonLd";
import { clubGroupUrl, community } from "@/content/community";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { whatsappUrl } from "@/lib/contact";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "404 Club: tech & AI community in Dewas",
  description: `${community.headline}: an offline community for students, graduates, career-switchers and founders in and around ${site.location.city}. Networking, hackathons, projects, referrals and events. By ${community.by}. Join free on WhatsApp.`,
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
              <div className="relative aspect-[4/5] overflow-hidden bg-panel">
                <Image src={f.image} alt={`${community.by}, founder of ${site.name}`} fill sizes="20rem" className="object-cover" />
              </div>
              <figcaption className="hand absolute inset-x-0 bottom-2.5 text-center text-[1.5rem] text-[#2340c7]">{community.by}</figcaption>
            </div>
          </figure>
          <div className="lg:col-span-8">
            <h2 id="behind-title" className="t-display">
              Who&apos;s behind it
            </h2>
            <p className="t-lead mt-6 max-w-2xl text-ink-soft">
              The community is being started by {community.by}, founder of {site.name}, with the {site.name} team in {site.location.city}. The idea is a
              place where people interested in tech and AI can meet in person, help each other and build things together, whatever they study and wherever
              they are starting from.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-xl border border-white/10">
                <div className="relative aspect-[16/10]">
                  <MediaFrame seed="community-side-1" src={photos.handsIn.url} video={videos.classroomTeam.base} alt="" className="absolute inset-0" />
                </div>
                <span className="absolute bottom-2 right-3 text-xs text-white/60">Stock footage</span>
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
              Join the {community.name}
            </h2>
            <p className="t-lead mt-5 text-ink-soft">
              The club has started. Fill in the form, press the button, and WhatsApp opens{clubGroupUrl ? " with the club group" : " with your details filled in for the team"}. It&apos;s free, and open to
              everyone.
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
            <ClubJoinForm />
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
