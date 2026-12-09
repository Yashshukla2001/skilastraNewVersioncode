import { PageHero } from "@/components/ui/PageHero";
import { LegalDoc } from "@/components/legal/LegalDoc";
import { privacy } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy policy",
  description: "How Skilastra collects, uses, shares and protects personal data, and your rights under India's DPDP Act, 2023.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero video="handsCoding" photo="padlockLaptop" title={privacy.title} crumbs={[{ href: "/privacy", label: "Privacy policy" }]} intro={privacy.summary} />
      <LegalDoc doc={privacy} other={{ href: "/terms", label: "Terms & Conditions" }} />
    </>
  );
}
