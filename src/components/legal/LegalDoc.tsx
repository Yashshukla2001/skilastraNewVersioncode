"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, MapPin, Phone, Printer } from "lucide-react";
import type { LegalBlock, LegalDoc as Doc } from "@/content/legal";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { photos } from "@/content/stock";
import { site } from "@/content/site";
import { fullAddress, mapsUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/cn";

function Block({ b }: { b: LegalBlock }) {
  if (typeof b === "string") return <p>{b}</p>;
  if ("list" in b)
    return (
      <ul className="flex flex-col gap-2.5">
        {b.list.map((li) => (
          <li key={li} className="relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:size-2 before:rounded-full before:bg-[image:var(--grad)] before:content-['']">
            {li}
          </li>
        ))}
      </ul>
    );
  return <p className="rounded-2xl border border-violet/40 bg-violet/10 p-4 text-[0.95em] text-chalk">{b.note}</p>;
}

/** Long-form legal page: sticky contents with scroll-spy, readable measure, contact card. */
export function LegalDoc({ doc, other }: { doc: Doc; other: { href: string; label: string } }) {
  const [active, setActive] = useState(doc.sections[0].id);

  useEffect(() => {
    const els = doc.sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [doc]);

  const tel = telUrl();
  const wa = whatsappUrl(`Hi ${site.name}, I have a question about your ${doc.title}.`);

  return (
    <section className="pb-24 pt-20 lg:pt-24">
      <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="min-w-0 lg:col-span-4">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24">
            <nav aria-label="On this page" className="card hidden p-5 lg:block">
              <p className="mb-3 text-sm font-semibold text-muted">On this page</p>
              <ol className="flex flex-col gap-1 text-sm">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={active === s.id ? "true" : undefined}
                      className={cn("block rounded-lg px-3 py-1.5 transition-colors", active === s.id ? "bg-white/10 text-chalk" : "text-ink-soft hover:text-chalk")}
                    >
                      {s.title.replace(/^\d+\.\s*/, "")}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="card overflow-hidden">
              <div className="relative aspect-[16/9]">
                <MediaFrame seed="legal-centre" src={photos.computerLab.url} alt="" className="absolute inset-0" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
                <span className="absolute bottom-2 right-3 text-xs text-white/50">Stock photo</span>
              </div>
              <div className="flex flex-col gap-3 p-5 text-sm">
                <p className="font-semibold">Questions? Talk to us.</p>
                {fullAddress() ? (
                  <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-ink-soft hover:text-chalk">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {fullAddress()}
                  </a>
                ) : null}
                {tel ? (
                  <a href={tel} className="flex items-center gap-2 font-semibold hover:text-accent">
                    <Phone className="size-4 text-accent" aria-hidden /> {site.contact.phoneDisplay}
                  </a>
                ) : null}
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 self-start !px-4 text-sm">
                    <WhatsAppIcon className="size-4" /> WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </aside>

        <article className="min-w-0 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-6">
            <p className="text-sm text-muted">
              Last updated: <span className="text-chalk">{doc.updated}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href={other.href} className="chip">
                {other.label}
              </Link>
              <button type="button" onClick={() => window.print()} className="chip">
                <Printer className="size-3.5" aria-hidden /> Print
              </button>
            </div>
          </div>
          <p className="mt-6 flex gap-3 rounded-2xl border border-warn/40 bg-warn/10 p-4 text-sm text-chalk">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden />
            Draft pending legal review. It describes how we intend to operate; your written enrolment and fee terms take precedence where they differ.
          </p>
          <div className="mt-10 flex flex-col gap-14">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24" aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`} className="font-display text-2xl font-semibold tracking-tight text-chalk md:text-[1.75rem]">
                  {s.title}
                </h2>
                <div className="mt-4 flex max-w-[68ch] flex-col gap-4 text-[1.05rem] leading-relaxed text-ink-soft">
                  {s.body.map((b, i) => (
                    <Block key={i} b={b} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
