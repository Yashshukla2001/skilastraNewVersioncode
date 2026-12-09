import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { StarMark } from "@/components/icons";
import { cn } from "@/lib/cn";

export function Logo({ className, onClick, size = 32 }: { className?: string; onClick?: () => void; size?: number }) {
  return (
    <Link href="/" onClick={onClick} className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${site.name} home`}>
      {site.media.logo ? (
        <Image src={site.media.logo} alt="" width={size} height={size} priority className="transition-transform duration-500 group-hover:-rotate-12" />
      ) : (
        <StarMark className="size-6 text-violet" />
      )}
      <span className="font-display text-[1.2rem] font-bold tracking-[0.06em] [font-stretch:118%]">{site.wordmark}</span>
    </Link>
  );
}
