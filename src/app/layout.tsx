import { BatchPopup } from "@/components/shell/BatchPopup";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anek-latin/wdth.css";
import "@fontsource-variable/anek-devanagari/wdth.css";
import "@fontsource/kalam/400.css";
import "@fontsource/kalam/700.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { JsonLd } from "@/components/shell/JsonLd";
import { AnnouncementBar } from "@/components/shell/AnnouncementBar";
import { announcement } from "@/lib/programs";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { BrandFinale } from "@/components/shell/BrandFinale";
import { Loader } from "@/components/shell/Loader";
import { FloatingContact } from "@/components/shell/FloatingContact";
import { CardFx } from "@/components/fx/CardFx";
import { SectionJoins } from "@/components/fx/SectionJoins";
import { Analytics } from "@/components/shell/Analytics";
import { site } from "@/content/site";
import { placeLd } from "@/lib/contact";
import { isPreview } from "@/lib/deploy";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Tech, AI & Career Ecosystem in ${site.location.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.seoDescription,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    title: `${site.name} — ${site.positioning}`,
    description: site.seoDescription,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.positioning}`, description: site.seoDescription },
  // Search Console ownership check, if you verify with the HTML tag method instead of DNS.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  formatDetection: { telephone: false },
  // Preview deployments (branch and pull-request URLs on Vercel) stay out of search results.
  ...(isPreview ? { robots: { index: false, follow: false } } : {}),
};

const INTRO_SCRIPT = `try{var d=document.documentElement,off=localStorage.getItem("sk-motion-off")==="1";if(off)d.setAttribute("data-motion","off");if(location.search.indexOf("nointro")>-1||off){d.classList.add("sk-skip-loader")}else{d.classList.add("sk-loading")}}catch(e){document.documentElement.classList.add("sk-skip-loader")}`;

export const viewport: Viewport = {
  themeColor: "#0e1430",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const bar = announcement();
  const org = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${site.url}/#org`,
    alternateName: site.location.googleListing,
    name: site.name,
    url: site.url,
    description: site.description,
    slogan: site.positioning,
    ...(site.media.logo ? { logo: new URL(site.media.logo, site.url).toString(), image: new URL(site.media.logo, site.url).toString() } : {}),
    knowsLanguage: ["en", "hi"],
    ...(site.contact.phone
      ? { contactPoint: { "@type": "ContactPoint", telephone: site.contact.phone, contactType: "admissions", areaServed: "IN", availableLanguage: ["English", "Hindi"] } }
      : {}),
    founder: [
      ...(site.founder.name ? [{ "@type": "Person", name: site.founder.name, jobTitle: "Founder" }] : []),
      { "@type": "Person", name: site.cofounder.name, jobTitle: "Co-founder" },
    ],
    parentOrganization: { "@type": "Organization", name: site.poweredBy },
    areaServed: { "@type": "City", name: site.location.city },
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...placeLd(),
    ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
  };

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether the intro loader plays (every full page load; `?nointro` skips it). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <noscript>
          <style>{"#sk-loader{display:none!important}"}</style>
        </noscript>
      </head>
      {/* Browser extensions (password managers, Grammarly, colour pickers…) often add attributes
          to <body> before React loads; this only ignores attribute differences on <body> itself. */}
      <body className="antialiased" suppressHydrationWarning>
        <Loader />
        <a href="#main" className="skip-link btn btn-primary">
          Skip to content
        </a>
        <JsonLd data={org} />
        <SmoothScroll />
        <div className="relative overflow-x-clip bg-deep">
          {bar ? <AnnouncementBar {...bar} /> : null}
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <BrandFinale />
        </div>
        <Footer />
        <FloatingContact />
        <BatchPopup />
        <CardFx />
        <SectionJoins />
        <Analytics />
      </body>
    </html>
  );
}
