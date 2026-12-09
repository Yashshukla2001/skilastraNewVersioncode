import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { SocialIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/contact";

/**
 * Founder: a taped photo and the facts the team has given us (name, role, place).
 * The bio slot shows Yash's own words once they are added in content/site.ts.
 * The photo loads eagerly: on /about it sits near the top and is often the largest thing
 * on a phone screen.
 */
export function Founder({ compact = false }: { compact?: boolean }) {
  const f = site.founder;
  const wa = whatsappUrl(site.whatsappMessages.visit);
  return (
    <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
      <figure className="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:max-w-[24rem]">
        <div className="polaroid relative rotate-[-2.5deg]">
          <span aria-hidden className="tape absolute -top-4 left-1/2 z-10 h-8 w-32 -translate-x-1/2 rotate-2" />
          <div className="relative aspect-[4/5] overflow-hidden bg-panel">
            <Image src={f.image} alt={f.name ? `${f.name}, ${f.role}` : `Founder of ${site.name}`} fill sizes="(max-width:1024px) 80vw, 24rem" loading="eager" className="object-cover" />
          </div>
          <figcaption className="hand absolute inset-x-0 bottom-2.5 text-center text-[1.6rem] text-[#2340c7]">{f.name ? `${f.name}, founder` : "Our founder"}</figcaption>
        </div>
      </figure>
      <div className="lg:col-span-7">
        <h2 id="founder-title" className="t-display">
          {f.name ? `${f.name} started ${site.name} in ${site.location.city}` : `Who started ${site.name}`}
        </h2>
        {f.bio ? (
          <p className="t-lead mt-6 max-w-2xl text-ink-soft">{f.bio}</p>
        ) : (
          <p className="t-lead mt-6 max-w-2xl text-ink-soft">
            The idea was simple: people in cities like {site.location.city} should be able to learn tech, AI and marketing properly, and build real products and
            startups, without moving to a metro for it, with mentors in the room when they get stuck.
          </p>
        )}
        <p className="mt-8 max-w-2xl border-l-2 border-[#ffe36e] pl-5 text-lg text-chalk">{site.mission}</p>
        {!compact ? (
          <div className="mt-9 flex flex-wrap gap-3">
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon className="size-4" /> Come and meet the team
              </a>
            ) : null}
            <Link href="/dewas#visit" className="btn btn-ghost">
              Visit the centre
            </Link>
            {f.linkedin ? (
              <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <SocialIcon platform="linkedin" className="size-4" /> LinkedIn
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
