import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Accordion } from "@/components/ui/Accordion";
import { ProgramTabs } from "@/components/home/ProgramTabs";
import { CentreMap } from "@/components/shell/CentreMap";
import { ContactActions } from "@/components/shell/ContactActions";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { MediaFrame } from "@/components/media/MediaFrame";
import { AddressNote } from "@/components/shell/AddressNote";
import { JsonLd } from "@/components/shell/JsonLd";
import { CentreTour } from "@/components/centre/CentreTour";
import { BringAFriend } from "@/components/centre/BringAFriend";
import { ReachScene } from "@/components/centre/ReachScene";
import { hasCentreTour } from "@/content/centre-tour";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { sortPrograms, visiblePrograms } from "@/lib/programs";
import { absoluteUrl, pageMeta } from "@/lib/seo";
import { fullAddress, placeLd } from "@/lib/contact";
import { centreTour } from "@/content/centre-tour";
import { fitDescription } from "@/lib/search";

export const metadata = pageMeta({
  title: `Coding, AI & digital marketing classes in ${site.location.city}`,
  description: fitDescription(
    `${site.name}'s ${site.location.city} centre on Beema Road: in-person classes in coding, Python, Java, full stack, DSA, data, AI and digital marketing, with real projects.`,
  ),
  path: "/dewas",
});

/** Reasons to learn in person. Not a sequence, so ticks rather than numbers. */
const why = [
  ["A mentor in the room", "When you're stuck you put your hand up, and someone sits down next to you. Minutes, not days."],
  ["You code from the first class", "Laptops open from day one, and every module ends with something you made."],
  ["Demo days", "You present your project to the batch. It's the best interview practice there is."],
  ["People to learn with", "Other students from Dewas and nearby, at the next desk instead of in a comment section."],
  ["Hindi and English", "Explained in whichever makes it click. Code and notes are in English."],
  ["Batches that fit around college", "Weekday morning, weekday evening and weekend batches, plus a full-time bootcamp."],
];

const names = (list: { name: string }[]) => {
  const n = list.map((p) => p.name);
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} and ${n.at(-1)}` : (n[0] ?? "");
};

const localFaqs = (programs: ReturnType<typeof visiblePrograms>) => [
  { q: `Where exactly is the ${site.location.city} centre?`, a: `${fullAddress() ?? `${site.location.city}, ${site.location.region}`}. It's opposite Pioneer Public School. Tap Directions on this page for the map, and call before you come.` },
  { q: "What are the batch timings?", a: "Most cohorts run weekday morning, weekday evening and weekend batches. Exact timings for the next batch are shared on enquiry." },
  { q: "Can I visit before joining?", a: "Yes, please do. Call, WhatsApp or use the form on this page and we'll fix a time. You can also book a demo class first, then start with one month at a very affordable price if it feels right." },
  { q: "Are classes taught in Hindi or English?", a: "Both. Classes are mostly in Hinglish, with all code, notes and material in English." },
  {
    q: `Which coding classes in ${site.location.city} suit a complete beginner?`,
    a: `${names(programs.filter((p) => p.level === "Beginner" && (p.category === "programming" || p.category === "web")))} assume no coding background. Not sure which? The cohort finder suggests one in a minute, or ask us when you visit.`,
  },
  {
    q: `Do you teach AI and data science in ${site.location.city}?`,
    a: `Yes. ${names(programs.filter((p) => p.category === "ai" || p.category === "data"))} all run in person at the ${site.location.city} centre.`,
  },
  {
    q: "Do cohorts include a practical internship?",
    a: "Many cohorts end with an internship-style project: you build something for a real or realistic business problem, document it and present it. It's hands-on experience, not a job offer or a paid internship unless we say so in writing.",
  },
  { q: "Is there an online option?", a: "Not yet. Online batches are being planned; until then every cohort runs in person in Dewas. You can join the online waitlist." },
];

export default function DewasPage() {
  const programs = sortPrograms(visiblePrograms(), "relevance");
  const batchTypes = Array.from(new Set(programs.flatMap((p) => p.batches)));

  return (
    <>
      {/* The centre as a place, part of the brand (#org in the root layout), with what it teaches. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": ["EducationalOrganization", "LocalBusiness"],
          "@id": absoluteUrl("/dewas#centre"),
          name: `${site.name}, ${site.location.city}`,
          url: absoluteUrl("/dewas"),
          parentOrganization: { "@id": `${site.url}/#org` },
          ...placeLd(),
          areaServed: { "@type": "City", name: site.location.city },
          knowsLanguage: ["en", "hi"],
          ...(centreTour.stops.length
            ? { image: centreTour.stops.map((s) => absoluteUrl(s.photo)) }
            : site.media.logo
              ? { image: absoluteUrl(site.media.logo) }
              : {}),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `Cohorts in ${site.location.city}`,
            itemListElement: programs.map((p) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Course", "@id": `${absoluteUrl(`/programs/${p.slug}`)}#course`, name: p.name, url: absoluteUrl(`/programs/${p.slug}`) },
            })),
          },
        }}
      />
      <PageHero
        video="classroomTeam"
        photo="computerLab"
        size="mega"
        title={`Tech & AI,\nbuilt in ${site.location.city}`}
        note="Beema Road, opposite Pioneer Public School"
        crumbs={[{ href: "/dewas", label: `${site.location.city} centre` }]}
        intro={`${programs.length} hands-on cohorts, from your first line of code to AI agents and growth marketing, plus hackathons and startup builds, all in person at Skilastra’s first centre, here in ${site.location.city}.`}
        actions={
          <>
            <a href="#visit" className="btn btn-primary">
              Plan a visit
            </a>
            <Link href="/programs" className="btn btn-ghost">
              See all cohorts
            </Link>
          </>
        }
        aside={<AddressNote />}
      />

      <section className="section !pt-24 lg:!pt-28" aria-labelledby="why-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead title="Why learn in person?" id="why-title">
              Recorded videos are easy to start and easy to abandon. In the room you turn up, build the thing, get help and finish.
            </SectionHead>
            <div className="relative mt-10 -rotate-1 overflow-hidden rounded-xl border border-white/10">
              <div className="relative aspect-[4/3]">
                <MediaFrame seed="dewas-class" src={photos.computerLab.url} video={videos.classroomTeam.base} alt={videos.classroomTeam.title} className="absolute inset-0" />
              </div>
              <span className="absolute bottom-2 right-3 text-xs text-white/60">Stock footage</span>
            </div>
          </div>
          <div className="paper torn-top sheet-shadow rounded-b-xl lg:col-span-7 lg:rotate-[0.6deg]">
            <ul className="paper-body pb-10 pt-12">
              {why.map(([title, body]) => (
                <li key={title} className="relative py-4">
                  <svg aria-hidden viewBox="0 0 24 20" className="absolute -left-9 top-6 h-4 w-5">
                    <path d="M2 11.5 8.5 17 22 2.5" fill="none" stroke="#d9302c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h3 className="font-display text-[1.4rem] font-bold [font-stretch:90%]">{title}</h3>
                  <p className="mt-1 text-ink-soft">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CentreTour />

      {/* Straight after "Why learn in person?" the two share one gap; after the tour's band it needs its own. */}
      <section className={hasCentreTour() ? "section" : "section !pt-0"} aria-labelledby="courses-title">
        <div className="shell">
          <SectionHead title={`Cohorts in ${site.location.city}`} id="courses-title">
            Coding, AI, data and digital marketing classes, every one of them in person at the {site.location.city} centre.
          </SectionHead>
          <div className="mt-10">
            <ProgramTabs programs={programs} limit={12} />
          </div>
        </div>
      </section>

      <section className="section bg-night" aria-labelledby="batches-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead title="Batch timings" id="batches-title">
              Pick the slot that fits around college or work. Exact times change from batch to batch, so ask us for the current ones.
            </SectionHead>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {batchTypes.map((b) => {
              const n = programs.filter((p) => p.batches.includes(b)).length;
              return (
                <li key={b} className="flex items-center justify-between gap-4 border-b border-line py-4">
                  <span className="text-lg font-semibold">{b}</span>
                  <span className="text-sm text-muted">{n} cohorts</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="visit" className="section scroll-mt-20" aria-labelledby="visit-title">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead title="Book your demo, or visit us" id="visit-title">
              Tell us what you want to learn and when you can come. We&apos;ll fix your demo class, show you around, answer everything and share the first-month price. We&apos;ll call
              or WhatsApp to confirm a time.
            </SectionHead>
            <CentreMap className="mt-8" />
            <ContactActions className="mt-6" message={site.whatsappMessages.visit} subject={`Visit — ${site.location.city} centre`} />
          </div>
          <div className="card p-5 sm:p-8 lg:col-span-7">
            <Enquiry kind="student" enquiryType={`${site.location.city} centre: demo / visit / first month`} defaultTopic="Book a demo" submitLabel="Book your demo" />
          </div>
        </div>
      </section>

      <ReachScene />

      <BringAFriend />

      <section className="section !pt-0" aria-labelledby="dfaq">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <h2 id="dfaq" className="t-h2 lg:col-span-4">
            {site.location.city} centre FAQs
          </h2>
          <div className="card px-6 lg:col-span-8">
            <Accordion items={localFaqs(programs)} className="!border-t-0 [&>div:last-child]:border-b-0" />
          </div>
        </div>
      </section>

      <section className="shell pb-[var(--section-y)]" aria-label="Online coming soon">
        <Link href="/online" className="sticky-note group relative block -rotate-1 p-8 text-[#2b2a1f] transition-transform hover:rotate-0 md:p-10">
          <span className="hand block text-2xl text-[#2340c7]">not in {site.location.city}?</span>
          <span className="mt-1 block font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight [font-stretch:88%]">Online batches are coming. Join the waitlist and we&apos;ll message you first.</span>
          <span className="mt-4 inline-block font-semibold underline decoration-2 underline-offset-4">Join the online waitlist</span>
        </Link>
      </section>
    </>
  );
}
