import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { footerNav } from "@/content/navigation";
import { site } from "@/content/site";
import { SocialIcon, WhatsAppIcon } from "@/components/icons";
import { visiblePrograms } from "@/lib/programs";
import { fullAddress, mailUrl, mapsUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { Logo } from "./Logo";
import { MotionSwitch } from "@/components/fx/MotionSwitch";

/**
 * Footer: an ordinary block at the very bottom of the page (it doesn't stick or take over the
 * screen). Brand and contact on the left, four short link columns on the right, legal line
 * underneath. On phones the link columns sit two by two to keep it short.
 */
export function Footer() {
  const programs = visiblePrograms();
  const featured = programs.filter((p) => p.featured).slice(0, 5);
  const tel = telUrl();
  const mail = mailUrl();
  const wa = whatsappUrl();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-abyss">
      <div className="shell grid gap-x-10 gap-y-12 pb-10 pt-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-4 max-w-sm text-[0.98rem] leading-relaxed text-ink-soft">
            Tech skills. AI applications. Career preparation. A community to build with. {site.name} brings them together, starting in {site.location.city}.
          </p>
          <p className="mt-4 flex items-center gap-2.5 text-sm text-ink-soft">
            Powered by
            <Image src={site.poweredByLogo} alt="" width={48} height={32} className="h-7 w-auto" />
            <span className="font-semibold text-chalk">{site.poweredBy}</span>
          </p>
          <ul className="mt-5 flex flex-col gap-2.5 text-[0.95rem]">
            {tel ? (
              <li>
                <a href={tel} className="inline-flex items-center gap-2.5 font-semibold text-chalk hover:text-white">
                  <Phone className="size-4 text-accent" aria-hidden /> {site.contact.phoneDisplay}
                </a>
              </li>
            ) : null}
            {wa ? (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-chalk hover:text-white">
                  <WhatsAppIcon className="size-4 text-[#25d366]" /> WhatsApp the team
                </a>
              </li>
            ) : null}
            {fullAddress() ? (
              <li>
                <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2.5 text-chalk">
                  <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                  <span className="transition-colors group-hover:text-white">
                    First centre: {site.location.city}, {site.location.region} <span className="text-ink-soft">· Get Directions</span>
                  </span>
                </a>
              </li>
            ) : null}
            {mail ? (
              <li>
                <a href={mail} className="text-chalk hover:text-white">
                  {site.contact.email}
                </a>
              </li>
            ) : null}
          </ul>
          {site.social.length ? (
            <div className="mt-5 flex gap-3">
              {site.social.map((s) => (
                <a key={s.platform} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/50">
                  <SocialIcon platform={s.platform} className="size-4" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
          <FooterCol title="Cohorts">
            {featured.map((p) => (
              <FooterLink key={p.slug} href={`/programs/${p.slug}`}>
                {p.name}
              </FooterLink>
            ))}
            <FooterLink href="/programs">All {programs.length} cohorts</FooterLink>
            {footerNav.cohorts.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Learn and build">
            {footerNav.learn.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title={site.name}>
            {footerNav.skilastra.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Colleges and schools">
            {footerNav.institutions.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterCol>
        </nav>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="shell flex flex-col gap-3 py-5 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}, powered by{" "}
            {site.poweredByUrl ? (
              <a href={site.poweredByUrl} className="link-u text-ink-soft" target="_blank" rel="noopener noreferrer">
                {site.poweredBy}
              </a>
            ) : (
              site.poweredBy
            )}
            . Photos and videos are from our Dewas centre; topic images on cohort pages are licence-free stock.
          </p>
          <ul className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-u hover:text-chalk">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <MotionSwitch />
            </li>
            <li>
              <a href="#main" className="link-u hover:text-chalk">
                Back to top <span aria-hidden>↑</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <h2 className="mb-3.5 font-semibold text-chalk">{title}</h2>
      <ul className="flex flex-col gap-2 text-[0.95rem]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = "link-u text-ink-soft transition-colors hover:text-chalk";
  return (
    <li>
      {external ? (
        <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {children}
        </Link>
      )}
    </li>
  );
}
