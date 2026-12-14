import Link from "next/link";
import { ExternalLink, Phone } from "lucide-react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { centreTour } from "@/content/centre-tour";
import { site } from "@/content/site";
import { photos } from "@/content/stock";
import { mapsUrl, telUrl, whatsappUrl } from "@/lib/contact";

/**
 * "Come to the centre": an arch rises out of the section above, the map is taped on and
 * pokes up over the curve, with a photo pinned half over the edge.
 */
export function VisitArch() {
  const a = site.contact.address;
  const tel = telUrl();
  const wa = whatsappUrl(site.whatsappMessages.visit);
  const embed = site.location.mapEmbed;
  // Once the centre tour has real photos, the pinned polaroid shows the first one.
  const real = centreTour.stops[0];

  return (
    <section id="visit" aria-labelledby="visit-title" data-no-join className="relative z-10 mt-[clamp(6rem,12vw,11rem)] scroll-mt-28">
      <div className="arch-top relative bg-night pb-[var(--section-y)] pt-[clamp(4rem,8vw,7rem)]">
        {/* Photo pinned over the curve: on the right on tablets (the heading is on the left there),
            over the heading's column on desktop, where the heading starts lower */}
        <figure className="polaroid absolute -top-[clamp(5rem,9vw,8rem)] right-[5%] hidden w-[clamp(11rem,16vw,15rem)] -rotate-6 md:block lg:left-[6%] lg:right-auto">
          <span aria-hidden className="tape absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2" />
          <div className="relative aspect-square overflow-hidden bg-panel">
            <MediaFrame
              seed="visit-photo"
              src={real ? real.photo : photos.computerLab.url}
              alt={real ? real.alt : "Students at computers in a lab (stock photo)"}
              reveal={false}
              className="absolute inset-0"
              sizes="15rem"
            />
          </div>
          <figcaption className="hand absolute inset-x-0 bottom-2 text-center text-lg text-[#2340c7]">{real ? "our centre" : "our centre"}</figcaption>
        </figure>

        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:pt-14">
            <h2 id="visit-title" className="t-display">
              Visit Skilastra in Dewas
            </h2>
            <p className="mt-6 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-tight [font-stretch:90%]">
              Our first centre: {site.location.city}, {site.location.region}
            </p>
            <p className="hand mt-4 -rotate-1 text-[1.6rem] text-[#ffe36e]">{a ? "tap Get Directions, or call and we'll guide you" : "call and we'll guide you"}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {tel ? (
                <a href={tel} className="btn btn-ink">
                  <Phone className="size-4" aria-hidden /> {site.contact.phoneDisplay}
                </a>
              ) : null}
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="size-4" /> Book a Campus Visit
                </a>
              ) : null}
              <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Get Directions <ExternalLink className="size-4" aria-hidden />
              </a>
            </div>
            <p className="mt-8 max-w-md text-ink-soft">Call or WhatsApp before visiting so the team can set aside time for your questions.</p>
          </div>

          {/* Map, taped on, rising over the arch */}
          <div className="relative lg:col-span-7 lg:-mt-[clamp(9rem,15vw,14rem)]">
            <div className="relative rotate-[1.2deg] rounded-xl bg-[#fbfbf8] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <span aria-hidden className="tape absolute -left-6 -top-3 z-10 h-7 w-28 -rotate-[24deg]" />
              <span aria-hidden className="tape absolute -bottom-3 -right-6 z-10 h-7 w-28 -rotate-[24deg]" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#dfe3ee]">
                {embed ? (
                  <iframe
                    title={`Map: ${site.name}, ${site.location.city}`}
                    src={embed}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                ) : null}
              </div>
            </div>
            <Link
              href="/online"
              className="sticky-note hand absolute -bottom-12 left-4 z-10 w-52 -rotate-3 p-4 text-[1.3rem] leading-tight transition-transform hover:rotate-0 lg:-left-10"
            >
              Not in {site.location.city}? Interested in online learning? Register your interest.
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
