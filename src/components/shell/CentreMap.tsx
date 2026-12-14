import { ExternalLink, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { fullAddress, mapsUrl } from "@/lib/contact";

/** Map of the Dewas centre — the exact Google listing embed, with address and directions. */
export function CentreMap({ className }: { className?: string }) {
  const a = site.contact.address;
  const query = fullAddress() ?? site.location.mapQuery;
  const open = mapsUrl();
  return (
    <div className={cn("card overflow-hidden", className)}>
      <div className="relative aspect-[16/10] bg-panel-2">
        <iframe
          title={`Map of ${site.name} in ${site.location.city}`}
          src={site.location.mapEmbed ?? `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0 [filter:invert(0.92)_hue-rotate(200deg)_saturate(0.8)]"
        />
      </div>
      <div className="flex flex-wrap items-start justify-between gap-4 p-5">
        <div className="flex gap-3">
          <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
          <div>
            <p className="font-semibold">
              {site.name} centre, {site.location.city}
            </p>
            <p className="text-sm text-ink-soft">
              {a ? (
                <>
                  {a.line1}
                  {a.line2 ? `, ${a.line2}` : ""}, {a.city}, {a.state} {a.postalCode}
                </>
              ) : (
                <>
                  {site.location.city}, {site.location.region} · exact address shared on enquiry
                </>
              )}
            </p>
            {site.contact.phoneDisplay ? (
              <p className="mt-1 text-sm">
                <a href={`tel:${site.contact.phone}`} className="font-semibold text-chalk hover:text-accent">
                  {site.contact.phoneDisplay}
                </a>
              </p>
            ) : null}
            {site.contact.hours ? <p className="mt-1 text-sm text-muted">{site.contact.hours}</p> : null}
          </div>
        </div>
        <a href={open} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 !px-4 text-sm">
          Get Directions <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}
