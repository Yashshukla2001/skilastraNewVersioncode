import Link from "next/link";
import { Building2, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { CentreMap } from "@/components/shell/CentreMap";
import { SocialIcon, WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { generalTopics } from "@/lib/enquiry";
import { mailUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { MediaFrame } from "@/components/media/MediaFrame";
import { AddressNote } from "@/components/shell/AddressNote";
import { photos, videos } from "@/content/stock";
import { visiblePrograms } from "@/lib/programs";
import { pageMeta } from "@/lib/seo";
import { fitDescription } from "@/lib/search";

export const metadata = pageMeta({
  title: `Contact: call, WhatsApp or visit us in ${site.location.city}`,
  description: fitDescription(
    `${site.contact.phoneDisplay ? `Call or WhatsApp ${site.contact.phoneDisplay}, or visit` : "Visit"} ${site.name}'s ${site.location.city} centre. Book a demo, or ask about cohorts, fees, the first month, campus workshops or partnerships.`,
  ),
  path: "/contact",
});

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  const defaultTopic = generalTopics.some((t) => t.value === topic) ? topic : undefined;
  const programs = visiblePrograms();
  const tel = telUrl();
  const wa = whatsappUrl(site.whatsappMessages.general);
  const mail = mailUrl("Enquiry from the Skilastra website");

  const channels = [
    tel && { icon: <Phone className="size-5" aria-hidden />, label: "Call", value: site.contact.phoneDisplay ?? site.contact.phone!, href: tel },
    wa && { icon: <WhatsAppIcon className="size-5" />, label: "WhatsApp", value: "Message the team", href: wa, external: true },
    mail && { icon: <Mail className="size-5" aria-hidden />, label: "Email", value: site.contact.email!, href: mail },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string; href: string; external?: boolean }[];

  return (
    <>
      <PageHero
        video="studying"
        photo="classroomLaptop"
        size="mega"
        title={"Talk to us"}
        note="Hindi ya English, dono chalega"
        crumbs={[{ href: "/contact", label: "Contact" }]}
        intro="To book a demo, ask about a cohort, the first-month price, a workshop for your college or anything else. Calling or WhatsApp is quickest; the form below works too."
        aside={<AddressNote />}
      />

      <section className="pb-14 pt-20 lg:pt-28" aria-labelledby="channels-title">
        <div className="shell">
          <h2 id="channels-title" className="sr-only">
            Ways to reach Skilastra
          </h2>
          {channels.length ? (
            <ul className="border-t border-line">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-line">
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex flex-wrap items-center justify-between gap-4 py-6"
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-muted">{c.icon}</span>
                      <span className="text-lg text-muted">{c.label}</span>
                    </span>
                    <span className="font-display text-[clamp(1.6rem,3.6vw,2.8rem)] font-bold [font-stretch:85%] group-hover:underline group-hover:decoration-[#ffe36e] group-hover:decoration-4 group-hover:underline-offset-8">
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl border border-line p-6 text-chalk/75">
              Phone, WhatsApp and email details will be listed here once they’re published. For now, the enquiry form below is the way to reach
              the team.
            </p>
          )}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
            <CentreMap className="min-w-0 lg:col-span-3" />
            <div className="relative min-h-[18rem] overflow-hidden rounded-[1.4rem] border border-white/10 lg:col-span-2">
              <MediaFrame seed="contact-side" src={photos.classroomLaptop.url} video={videos.coffeeDev.base} alt={videos.coffeeDev.title} className="absolute inset-0" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="t-h3">Come and see the centre</p>
                <p className="mt-1 text-sm text-ink-soft">Call or WhatsApp first so a mentor is free to show you around.</p>
                <p className="mt-3 text-xs text-white/50">Stock footage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-night" aria-labelledby="form-title">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="form-title" className="t-display">
              Send a message
            </h2>
            <p className="t-lead mt-6 text-ink-soft">Pick what it’s about so the right person replies.</p>

            <h3 className="mt-12 text-sm font-semibold text-ink-soft">Asking about a cohort?</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {programs.map((p) => (
                <li key={p.slug}>
                  <Link href={`/programs/${p.slug}#enquire`} className="chip !py-1.5 hover:border-white/40">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-semibold text-ink-soft">Representing an institution?</h3>
            <Link href="/institutions#plan" className="btn btn-ink mt-3">
              <Building2 className="size-4" aria-hidden /> Plan a campus session
            </Link>

            {site.social.length ? (
              <>
                <h3 className="mt-8 text-sm font-semibold text-ink-soft">Follow Skilastra</h3>
                <ul className="mt-3 flex gap-2">
                  {site.social.map((s) => (
                    <li key={s.platform}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-ink/25 hover:border-violet hover:bg-violet/15">
                        <SocialIcon platform={s.platform} className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
          <div className="lg:col-span-8">
            <Enquiry kind="general" defaultTopic={defaultTopic} enquiryType="Contact page" />
          </div>
        </div>
      </section>
    </>
  );
}
