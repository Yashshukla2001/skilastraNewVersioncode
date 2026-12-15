import Link from "next/link";
import { consultationHref } from "@/lib/contact";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/shell/JsonLd";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { GuideBody, plain } from "@/components/guides/GuideBody";
import { GuideToc } from "@/components/guides/GuideToc";
import { guideBySlug, guides, readMinutes } from "@/content/guides";
import { firstMonth } from "@/content/first-month";
import { site } from "@/content/site";
import { visiblePrograms } from "@/lib/programs";
import { absoluteUrl, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return {};
  return pageMeta({ title: g.title, description: g.description, path: `/guides/${g.slug}`, ownImage: true, type: "article" });
}

const date = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();

  const url = absoluteUrl(`/guides/${g.slug}`);
  const toc = g.blocks.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));
  const programs = visiblePrograms();
  const related = g.cohorts.map((s) => programs.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const others = guides.filter((x) => x.slug !== g.slug);
  const minutes = readMinutes(g);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: g.title,
          description: plain(g.description),
          url,
          mainEntityOfPage: url,
          image: `${url}/opengraph-image`,
          datePublished: g.published,
          dateModified: g.updated ?? g.published,
          inLanguage: "en-IN",
          articleSection: g.topic,
          author: { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url },
          publisher: { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, ...(site.media.logo ? { logo: { "@type": "ImageObject", url: absoluteUrl(site.media.logo) } } : {}) },
          isPartOf: { "@id": absoluteUrl("/guides#blog") },
        }}
      />
      <PageHero
        title={g.title}
        note={g.forWhom}
        crumbs={[
          { href: "/guides", label: "Guides" },
          { href: `/guides/${g.slug}`, label: g.short },
        ]}
        intro={g.description}
      />

      <section className="pb-[var(--section-y)] pt-14 lg:pt-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="min-w-0 lg:col-span-3">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              <dl className="grid grid-cols-3 gap-4 border-y border-white/10 py-5 text-sm lg:grid-cols-1 lg:gap-3 lg:border-t-0 lg:pt-0">
                <div>
                  <dt className="text-muted">Written by</dt>
                  <dd className="mt-0.5 font-semibold text-chalk">The {site.name} team</dd>
                </div>
                <div>
                  <dt className="text-muted">{g.updated ? "Updated" : "Published"}</dt>
                  <dd className="mt-0.5 text-chalk">
                    <time dateTime={g.updated ?? g.published}>{date(g.updated ?? g.published)}</time>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Reading time</dt>
                  <dd className="mt-0.5 text-chalk">{minutes} min</dd>
                </div>
              </dl>
              <GuideToc items={toc} />
            </div>
          </aside>
          <article className="min-w-0 lg:col-span-8 lg:col-start-5">
            <GuideBody blocks={g.blocks} />
          </article>
        </div>
      </section>

      {related.length ? (
        <section className="section !pt-0" aria-labelledby="guide-cohorts">
          <div className="shell">
            <h2 id="guide-cohorts" className="t-h2">
              Learn it in person in {site.location.city}
            </h2>
            <p className="t-lead mt-3 max-w-2xl text-ink-soft">Missions that go with this guide, each built around projects, with a mentor in the room.</p>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <ProgramCard program={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="shell pb-[var(--section-y)]" aria-labelledby="guide-month">
        <div className="grid items-center gap-8 rounded-[1.75rem] border border-white/10 bg-[#0a0e22] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <p className="hand -rotate-1 text-[1.5rem] text-[#ffe36e]">free first consultation</p>
            <h2 id="guide-month" className="t-h2 mt-1">
              Book Your Free Consultation
            </h2>
            <p className="mt-4 max-w-xl text-ink-soft">
              Your first consultation is free. Get career counselling, résumé reviews, interview preparation and referrals for suitable internships and jobs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a href={consultationHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book Your Free Consultation
            </a>
            <Link href="/cohort-finder" className="btn btn-ghost">
              Find your cohort
            </Link>
          </div>
        </div>
      </section>

      <section className="section !pt-0" aria-labelledby="more-guides">
        <div className="shell">
          <h2 id="more-guides" className="font-display text-[1.6rem] font-bold [font-stretch:90%]">
            More guides
          </h2>
          <ul className="mt-6 grid border-t border-white/10 md:grid-cols-2 md:gap-x-10">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-white/10">
                <Link href={`/guides/${o.slug}`} className="group flex items-start justify-between gap-4 py-5">
                  <span>
                    <span className="block text-sm text-muted">
                      {o.topic} · {readMinutes(o)} min read
                    </span>
                    <span className="mt-1 block font-semibold leading-snug text-chalk group-hover:underline group-hover:underline-offset-4">{o.title}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chalk" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
