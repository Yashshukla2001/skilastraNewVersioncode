"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { telUrl, visitHref, whatsappUrl } from "@/lib/contact";
import { PIN_MD, PIN_PHONE_SM, useMedia } from "@/lib/use-media";
import { useFit } from "@/lib/use-fit";
import { useImmersive } from "@/lib/immersive";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/cn";

/**
 * Closing call to action: a yellow circle grows out of the middle of the screen as you
 * scroll in, until it fills it. It closes on the demo and first-month promise.
 * Reduced motion shows the finished state as a plain block.
 */
export function CircleCta() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const wide = useMedia(PIN_MD);
  const phone = useMedia(PIN_PHONE_SM);
  // Reduced motion: the finished yellow block, in the flow of the page (no pause while it holds still).
  const pin = (wide || phone) && !reduce;
  const animate = pin;
  useImmersive(ref, animate && phone);
  // On a phone the words are drawn a little smaller if the screen is short, rather than cut.
  const box = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const fit = useFit(box, copy, pin);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clip = useTransform(p, [0.05, 0.6], ["circle(6% at 50% 55%)", "circle(80% at 50% 55%)"]);
  const textY = useTransform(p, [0.25, 0.65], [50, 0]);
  const textOpacity = useTransform(p, [0.3, 0.6], [0, 1]);
  const tel = telUrl();
  const wa = whatsappUrl(site.whatsappMessages.general);

  return (
    <section ref={ref} aria-labelledby="cta-title" className={cn("relative bg-night", pin && "h-[150vh]")}>
      <div ref={box} className={cn(pin ? "stage grid place-items-center overflow-hidden" : "relative bg-[#ffe36e]")}>
        {pin ? <motion.div style={animate ? { clipPath: clip } : undefined} className="sticky-note absolute inset-0" aria-hidden /> : null}
        <motion.div
          ref={copy}
          style={animate ? { y: textY, opacity: textOpacity } : undefined}
          className={cn("shell relative z-10 text-center text-[#1f1d14]", phone ? "py-8" : "py-24", pin && "short:py-[clamp(1.5rem,7vh,4rem)]")}
        >
          <div style={fit < 1 ? { scale: fit } : undefined}>
            <h2 id="cta-title" className="t-mega mx-auto max-w-[14ch]">
              Bring us your next question.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[1.08rem] text-[#3d3a2a] md:text-xl">
              Have a skill to learn, a career question or a campus plan? Talk with the {site.name} team and agree a practical starting point.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {tel ? (
                <a href={tel} className="btn bg-[#1f1d14] !text-[#ffe36e] shadow-[0_3px_0_#000] hover:bg-black">
                  <Phone className="size-4" aria-hidden /> Call {site.contact.phoneDisplay}
                </a>
              ) : null}
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </a>
              ) : null}
              <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn border-[#1f1d14]/40 text-[#1f1d14] hover:border-[#1f1d14]">
                Book a Campus Visit
              </a>
            </div>
            <Link
              href="/dewas#bring-a-friend"
              className="hand mt-8 inline-block text-2xl text-[#2340c7] underline decoration-[#2340c7]/35 decoration-2 underline-offset-4 hover:decoration-[#2340c7]"
            >
              bring a friend along: send them a link
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
