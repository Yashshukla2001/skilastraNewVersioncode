import { PageHero } from "@/components/ui/PageHero";
import { LegalDoc } from "@/components/legal/LegalDoc";
import { terms } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms & conditions",
  description: "Terms for using the Skilastra website and joining our cohorts, workshops and events: fees, refunds, conduct, certificates and more.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero video="bigScreen" photo="javaMonitor" title={terms.title} crumbs={[{ href: "/terms", label: "Terms & conditions" }]} intro={terms.summary} />
      <LegalDoc doc={terms} other={{ href: "/privacy", label: "Privacy Policy" }} />
    </>
  );
}
