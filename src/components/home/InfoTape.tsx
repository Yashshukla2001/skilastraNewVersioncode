"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Clock, Languages, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { mapsUrl, telUrl } from "@/lib/contact";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** A strip of masking tape laid across the hero's diagonal edge, carrying the practical details. */
export function InfoTape() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(p, [0, 1], [-4.5, -1]);
  const x = useTransform(p, [0, 1], ["-2%", "2%"]);
  const tel = telUrl();
  const a = site.contact.address;

  const items = [
    a ? { icon: MapPin, text: `First centre: ${site.location.city}, ${site.location.regionShort}`, href: mapsUrl(), external: true } : null,
    tel ? { icon: Phone, text: site.contact.phoneDisplay ?? "", href: tel } : null,
    { icon: Clock, text: "1 hour a day: morning, evening or weekend" },
    { icon: MapPin, text: "100% offline learning" },
    { icon: Languages, text: "Taught in Hindi and English" },
  ].filter(Boolean) as { icon: typeof MapPin; text: string; href?: string; external?: boolean }[];

  return (
    <div ref={ref} className="relative z-30 -mb-6 -mt-[clamp(5.5rem,9vw,8.5rem)] lg:-mt-[clamp(3rem,5vw,5rem)]">
      <motion.div style={reduce ? { rotate: -2.5 } : { rotate, x }} className="tape relative -mx-[4vw] py-4 md:py-5">
        <ul className="shell flex flex-wrap items-center justify-center gap-x-9 gap-y-2 text-[1.02rem] font-semibold md:text-[1.1rem]">
          {items.map((it) => (
            <li key={it.text}>
              {it.href ? (
                <a href={it.href} {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                  <it.icon className="size-[1.1em] text-[#2340c7]" aria-hidden />
                  {it.text}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <it.icon className="size-[1.1em] text-[#2340c7]" aria-hidden />
                  {it.text}
                </span>
              )}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
