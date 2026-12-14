import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/shell/JsonLd";
import { guides, readMinutes } from "@/content/guides";
import { site } from "@/content/site";
import { absoluteUrl, pageMeta } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMeta({
  title: "Technology & Career Guides for Students | Skilastra",
  absolute: true,
  description: "Explore Skilastra guides on technology careers, coding practice and learning decisions. Practical questions for students and parents, starting in Dewas.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": absoluteUrl("/guides#blog"),
          name: `${site.name} guides`,
          url: absoluteUrl("/guides"),
          publisher: { "@id": `${site.url}/#org` },
          blogPost: guides.map((g) => ({ "@type": "BlogPosting", headline: g.title, url: absoluteUrl(`/guides/${g.slug}`), datePublished: g.published })),
        }}
      />
      <PageHero
        title={"Better information.\nBetter next steps."}
        size="mega"
        note="Make your next education or career decision with better information."
        crumbs={[{ href: "/guides", label: "Guides" }]}
        intro="Straight answers to what students and parents ask us most: what to study, what to learn alongside it, and how to practise."
      />

      <section className="section !pt-16 lg:!pt-24" aria-label="All guides">
        <div className="shell">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <li key={g.slug} className={cn(i === 0 && "md:col-span-2")}>
                <article className="card card-hover group relative flex h-full flex-col overflow-hidden p-7 md:p-8">
                  {/* Decorative index number, drawn as CSS content so it isn't read or contrast-checked as text */}
                  <span
                    aria-hidden
                    data-n={String(i + 1).padStart(2, "0")}
                    className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-extrabold leading-none text-white/[0.04] [font-stretch:75%] before:content-[attr(data-n)]"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                    <span className="chip !py-1">{g.topic}</span>
                    <span className="text-muted">{readMinutes(g)} min read</span>
                  </div>
                  <h2 className={cn("mt-5 font-display font-bold leading-[1.08] text-chalk [font-stretch:88%]", i === 0 ? "text-[clamp(1.8rem,3vw,2.6rem)]" : "text-[1.55rem]")}>
                    <Link href={`/guides/${g.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {g.title}
                    </Link>
                  </h2>
                  {i === 0 ? <p className="hand mt-3 -rotate-1 text-[1.4rem] text-[#ffe36e]">{g.forWhom}</p> : null}
                  <p className="mt-4 flex-1 text-ink-soft">{g.description}</p>
                  <span aria-hidden className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-chalk">
                    Read the guide <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
