import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

const certificates = [
  {
    src: "/media/certificates/skilastra-cohort-certificate.webp",
    alt: "Skilastra Certificate of Excellence with placeholders for your name and your cohort",
    title: "Skilastra certificate",
    body: "Your name and cohort, signed by our founder. Earned with 90% attendance, your module projects and a final assessment.",
  },
  {
    src: "/media/certificates/exsora-internship-certificate.webp",
    alt: `Internship completion certificate from ${site.poweredBy} with placeholders for your name and reference number`,
    title: "Internship certificate",
    body: `From ${site.poweredBy}, our technology partner, when you complete an internship through the Career Desk. It names your role, dates and the work you did.`,
  },
];

/** The two certificates a student can earn, shown with placeholder names. */
export function Certificates({ name }: { name: string }) {
  return (
    <section id="certificates" className="scroll-mt-28" aria-labelledby="certificates-title">
      <h2 id="certificates-title" className="t-h2">
        Your certificates
      </h2>
      <p className="mt-3 max-w-2xl text-ink-soft">
        What you take home after {name}. Your name, cohort and certificate ID are printed on each one.
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {certificates.map((c) => (
          <li key={c.src}>
            <figure className="h-full">
              <a
                href={c.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the ${c.title.toLowerCase()} full size`}
                className="group relative block overflow-hidden rounded-xl border border-white/10 bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1"
              >
                <Image src={c.src} alt={c.alt} width={1600} height={1132} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 92vw" className="h-auto w-full" />
                <span className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-deep/80 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </a>
              <figcaption className="mt-4">
                <span className="block font-display text-lg font-bold text-chalk [font-stretch:90%]">{c.title}</span>
                <span className="mt-1 block text-[0.95rem] text-ink-soft">{c.body}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
