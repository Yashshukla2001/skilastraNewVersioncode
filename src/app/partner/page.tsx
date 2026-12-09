import { Accordion } from "@/components/ui/Accordion";
import { Enquiry } from "@/components/enquiry/Enquiry";
import { JsonLd } from "@/components/shell/JsonLd";
import { WhatsAppIcon } from "@/components/icons";
import { DeckHud } from "@/components/partner/DeckHud";
import { PartnerDeck } from "@/components/partner/PartnerDeck";
import { PartnerHero } from "@/components/partner/PartnerHero";
import { PartnerSteps } from "@/components/partner/PartnerSteps";
import { RoomFill } from "@/components/partner/RoomFill";
import { TechSky } from "@/components/partner/Tech";
import { YouUs } from "@/components/partner/YouUs";
import { partner } from "@/content/partner";
import { site } from "@/content/site";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Partner with us: bring Skilastra to your city",
  description: `Bring ${site.name}, a tech, AI and marketing startup ecosystem, to your city. You provide the infrastructure (space, computer systems, furniture); we bring and run the brand, cohorts, mentors, marketing, events and support. Apply to become a city partner.`,
  path: "/partner",
});

/**
 * The partner page reads like a presentation: a cover slide (the visitor's city on a
 * Skilastra sign), the split, the room being built, the case for the city as a deck of
 * slides, the steps as a sideways sequence, then the application. A small counter in the
 * corner shows where you are (desktop).
 */
export default function PartnerPage() {
  const tel = telUrl();
  const wa = whatsappUrl(site.whatsappMessages.partner);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: absoluteUrl("/partner"),
          mainEntity: partner.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PartnerHero />
      <YouUs />
      <RoomFill />
      <PartnerDeck />
      <PartnerSteps />

      {/* FAQs and application */}
      <section id="apply" aria-labelledby="apply-title" data-deck="Apply" className="section relative isolate scroll-mt-20 overflow-hidden bg-[#060912]">
        <TechSky runs={false} className="tx-fade-y" />
        <div className="shell relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="apply-title" className="t-display">
              Apply to partner
            </h2>
            <p className="t-lead mt-5 text-chalk/75">Tell us about your city and your infrastructure. We&apos;ll call you to talk it through, with no obligation.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </a>
              ) : null}
              {tel ? (
                <a href={tel} className="btn btn-ghost">
                  Call {site.contact.phoneDisplay}
                </a>
              ) : null}
            </div>
            <div className="mt-12 border-t border-white/15">
              <h3 className="sr-only">Questions partners ask</h3>
              <Accordion items={partner.faqs} className="!border-t-0" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-white/10 bg-[#0a0f20]/85 p-5 shadow-[0_40px_90px_-45px_rgba(0,0,0,0.85)] backdrop-blur sm:p-8">
              <Enquiry
                kind="general"
                defaultTopic="partner"
                enquiryType="Partner centre enquiry"
                showCity
                messagePlaceholder="Tell us about your infrastructure: the space (area, floor, location), how many computer systems, the furniture, and when you'd like to start."
                submitLabel="Send partner enquiry"
              />
            </div>
          </div>
        </div>
      </section>
      <DeckHud />
    </>
  );
}
