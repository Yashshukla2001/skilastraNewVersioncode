import { ExternalLink, Phone } from "lucide-react";
import { site } from "@/content/site";
import { mapsUrl, telUrl } from "@/lib/contact";
import { cn } from "@/lib/cn";

/** The centre's address on a taped sticky note: address, landmark, phone and directions. */
export function AddressNote({ className }: { className?: string }) {
  const a = site.contact.address;
  const tel = telUrl();
  if (!a) return null;
  return (
    <div className={cn("sticky-note relative mx-auto max-w-sm rotate-2 p-7 text-[#2b2a1f] lg:mr-0", className)}>
      <span aria-hidden className="tape absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3" />
      <p className="hand text-2xl text-[#2340c7]">find us here</p>
      <address className="mt-2 not-italic">
        <span className="block font-display text-[1.6rem] font-bold leading-tight [font-stretch:88%]">{a.line1.split(",").slice(0, 2).join(",")}</span>
        <span className="mt-1 block text-[#4a4632]">
          {a.line2}, {a.city} {a.postalCode}
        </span>
      </address>
      <p className="hand mt-3 text-xl text-[#d9302c]">opp. Pioneer Public School</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tel ? (
          <a href={tel} className="btn !min-h-10 bg-[#1f1d14] !px-4 text-sm !text-[#ffe36e] shadow-[0_3px_0_#000]">
            <Phone className="size-4" aria-hidden /> {site.contact.phoneDisplay}
          </a>
        ) : null}
        <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn !min-h-10 border-[#1f1d14]/35 !px-4 text-sm text-[#1f1d14] hover:border-[#1f1d14]">
          Get Directions <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}
