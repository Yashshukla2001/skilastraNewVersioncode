import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MediaFrame } from "@/components/media/MediaFrame";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SampleTag } from "@/components/ui/StatusBadge";
import { SocialIcon } from "@/components/icons";
import { projectBySlug } from "@/content/projects";
import { visibleProjects } from "@/lib/collections";
import { pathwayTitle } from "@/lib/programs";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visibleProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.summary, path: `/projects/${p.slug}`, noindex: p.sample });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = visibleProjects().find((x) => x.slug === slug);
  if (!p) notFound();
  const more = visibleProjects().filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={p.title}
        crumbs={[
          { href: "/projects", label: "Projects" },
          { href: `/projects/${p.slug}`, label: p.title },
        ]}
        intro={p.summary}
        actions={
          <>
            {p.sample ? <SampleTag className="!py-1.5 !px-3 !text-sm">Sample entry — not a real project</SampleTag> : null}
            {p.liveUrl ? (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Live demo <ExternalLink className="size-4" aria-hidden />
              </a>
            ) : null}
            {p.repoUrl ? (
              <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <SocialIcon platform="github" className="size-4" /> Repository
              </a>
            ) : null}
          </>
        }
      />
      <section className="bg-deep pb-20">
        <div className="shell">
          <MediaFrame seed={p.slug} hue={p.hue} src={p.image} video={p.video} alt={`${p.title} demo`} className="aspect-[16/9] rounded-xl" sizes="100vw" priority />
          {!p.video && !p.image ? <p className="mt-3 text-sm text-muted">Demo video or screenshots will appear here.</p> : null}
        </div>
      </section>
      <section className="section bg-night !pt-16">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-sm font-semibold text-muted">The problem</h2>
            <p className="t-statement mt-3">{p.problem}</p>
            <h2 className="mt-12 text-sm font-semibold text-muted">The build</h2>
            <p className="mt-3 text-lg text-chalk/80">{p.description}</p>
          </div>
          <dl className="flex flex-col gap-8 lg:col-span-4 lg:col-start-9">
            <div>
              <dt className="text-sm font-semibold text-muted">Pathway</dt>
              <dd className="mt-2">{pathwayTitle(p.pathway)}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Technology</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Team</dt>
              <dd className="mt-2">
                {p.team.length ? (
                  <ul>
                    {p.team.map((m) => (
                      <li key={m.name}>
                        {m.name}
                        {m.role ? <span className="text-muted"> — {m.role}</span> : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted">Credited with the builders’ permission</span>
                )}
              </dd>
            </div>
            {p.year ? (
              <div>
                <dt className="text-sm font-semibold text-muted">Year</dt>
                <dd className="mt-2">{p.year}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>
      {more.length ? (
        <section className="section bg-deep">
          <div className="shell">
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 className="t-h2">More projects</h2>
              <Link href="/projects" className="link-u text-sm font-semibold">
                All projects
              </Link>
            </div>
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((x) => (
                <li key={x.slug}>
                  <ProjectCard project={x} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
