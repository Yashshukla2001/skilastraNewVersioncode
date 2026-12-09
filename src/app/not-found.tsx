import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame";
import { photos, videos } from "@/content/stock";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[85svh] items-center overflow-hidden pt-12">
      <MediaFrame seed="404" src={photos.codeChris.url} video={videos.codeScreen.base} alt="" eager className="absolute inset-0 -z-20" imgClassName="opacity-50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-deep via-deep/85 to-deep/40" />
            <div className="shell">
        <p className="hand -rotate-2 text-2xl text-[#ffe36e]">this page doesn&apos;t exist (yet)</p>
        <p aria-hidden className="mt-4 font-display text-[clamp(6rem,22vw,16rem)] font-extrabold leading-none tracking-tighter text-chalk [font-stretch:75%]">404</p>
        <h1 className="t-display mt-2 max-w-3xl">We couldn’t find that page.</h1>
        <p className="t-lead mt-6 max-w-xl text-ink-soft">The link may be old or mistyped. Here are some places that do exist.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Go to the homepage
          </Link>
          <Link href="/programs" className="btn btn-ghost">
            Explore cohorts
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Contact the team
          </Link>
        </div>
      </div>
    </section>
  );
}
