import { VideoBand } from "@/components/ui/VideoBand";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import { visibleProjects } from "@/lib/collections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Student Projects & Demonstrations | Skilastra",
  absolute: true,
  description: "Explore published Skilastra projects, their problems, technical decisions and contributors. See what learners can explain and demonstrate.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = visibleProjects();
  const onlySamples = projects.length > 0 && projects.every((p) => p.sample);
  return (
    <>
      <PageHero
        video="devScreen"
        photo="macbookCode"
        title={"Work with a name\nbehind it."}
        note="Project briefs, working demos and the people who built them."
        size="mega"
        crumbs={[{ href: "/projects", label: "Projects" }]}
        intro="Each project page shows the problem, what was built, the tools used and who built it."
      />
      <section className="section bg-night !pt-16" aria-labelledby="projects-list">
        <div className="shell">
          <h2 id="projects-list" className="sr-only">
            All projects
          </h2>
          {onlySamples ? (
            <p className="sticky-note mb-12 max-w-2xl -rotate-1 p-5 text-[#2b2a1f]">
              The entries below are <strong>samples</strong> that show how project pages work. Real student
              projects will replace them as they’re published.
            </p>
          ) : null}
          {projects.length ? (
            <ProjectBrowser projects={projects} />
          ) : (
            <div className="rounded-2xl border border-dashed border-ink/20 p-12 text-center">
              <p className="t-h3">The first projects are being built</p>
              <p className="mx-auto mt-3 max-w-md text-chalk/70">Showcased projects will appear here soon. Want yours to be one of them?</p>
              <Link href="/programs" className="btn btn-primary mt-6">
                Explore cohorts
              </Link>
            </div>
          )}
        </div>
      </section>
      <VideoBand
        video="engineer"
        photo="laptopTable"
        id="share-title"
        title={<>Built something with <span className="text-grad">Skilastra?</span></>}
        actions={
          <Link href="/contact?topic=general" className="btn btn-primary">
            Share your project
          </Link>
        }
      >
        Send us the link. With your permission, we’ll feature it here with credit to you and your team.
      </VideoBand>
    </>
  );
}
