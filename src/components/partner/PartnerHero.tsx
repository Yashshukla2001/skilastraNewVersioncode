"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { WhatsAppIcon } from "@/components/icons";
import { MediaFrame } from "@/components/media/MediaFrame";
import { CityLockup } from "@/components/partner/CityLockup";
import { partner } from "@/content/partner";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { whatsappUrl } from "@/lib/contact";
import { useIntroDone } from "@/lib/intro";
import { setPartnerCity, usePartnerCity } from "@/lib/partner-city";
import { useMedia } from "@/lib/use-media";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Partner hero, the cover slide: coding footage behind a Skilastra sign for the visitor's
 * city. Typing a city sets it on the sign letter by letter; "Preview" confirms it (a light
 * passes over the sign) and the main button becomes "Apply for {city}". The sign leans
 * gently towards the mouse on desktop.
 */
export function PartnerHero() {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const go = ready && !reduce;
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const saved = usePartnerCity();
  const [typed, setTyped] = useState<string | null>(null);
  const value = typed ?? saved;
  const shown = value.trim().slice(0, 22);
  const lit = Boolean(saved) && shown === saved;
  const wa = whatsappUrl(saved ? `${site.whatsappMessages.partner} My city: ${saved}.` : site.whatsappMessages.partner);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, (v) => v * 8), { stiffness: 60, damping: 16 });
  const rotX = useSpring(useTransform(py, (v) => v * -6), { stiffness: 60, damping: 16 });
  const tilt = fine && !reduce;

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!tilt || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shown) return;
    setPartnerCity(shown);
    setTyped(null);
    // Pre-fill the application form's city, if it's still empty.
    const field = document.querySelector<HTMLInputElement>('#apply input[name="city"]');
    if (field && !field.value) field.value = shown;
  };

  const rise = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }, transition: { duration: 0.8, ease, delay } });

  return (
    <section
      aria-labelledby="partner-title"
      data-deck="Your city"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative isolate overflow-hidden bg-[#060912] pt-12 lg:min-h-[calc(100svh_-_var(--header-h))] lg:pt-16"
    >
      {/* footage, kept dark so the sign and the words carry the slide */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <MediaFrame seed="partner-cover" src={photos.macbookCode.url} video={videos.devScreen.base} alt="" priority reveal={false} className="absolute inset-0 opacity-45" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#060912_0%,rgba(6,9,18,0.92)_38%,rgba(6,9,18,0.6)_70%,rgba(6,9,18,0.8)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#060912] to-transparent" />
        <div className="tx-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_70%_40%,#000,transparent_75%)]" />
      </div>
      <span className="absolute bottom-4 right-5 text-[10px] text-white/45">Stock footage</span>

      <div className="shell relative grid items-center gap-14 pb-20 lg:grid-cols-12 lg:pb-28">
        <div className="min-w-0 lg:col-span-6">
          <motion.p {...rise(0)} className="font-display text-lg font-semibold text-[#9db7ff] [font-stretch:92%]">
            Partner with {site.name}
          </motion.p>
          <motion.h1 {...rise(0.06)} id="partner-title" className="t-mega mt-3 max-w-[12ch]">
            {partner.title}
          </motion.h1>
          <motion.p {...rise(0.16)} className="t-lead mt-7 max-w-xl text-chalk/75">
            {partner.intro}
          </motion.p>

          <motion.form {...rise(0.26)} onSubmit={submit} className="mt-9 max-w-md">
            <label htmlFor="partner-city" className="text-sm font-semibold text-ink-soft">
              See it with your city
            </label>
            <div className="mt-2.5 flex gap-2 rounded-full border border-white/15 bg-[#0a0f20]/80 p-1.5 backdrop-blur transition-[border-color,box-shadow] focus-within:border-[#5b8cff]/80 focus-within:shadow-[0_0_0_4px_rgba(91,140,255,0.15)]">
              <input
                id="partner-city"
                value={value}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Type your city"
                maxLength={22}
                autoComplete="address-level2"
                className="min-w-0 flex-1 bg-transparent px-4 text-lg text-chalk outline-none placeholder:text-white/35"
              />
              <button type="submit" className="btn btn-primary !min-h-11 shrink-0 !px-6 text-sm">
                Preview
              </button>
            </div>
          </motion.form>

          <motion.div {...rise(0.34)} className="mt-6 flex flex-wrap gap-3">
            <a href="#apply" className={lit ? "btn btn-primary" : "btn btn-ghost"}>
              {lit ? `Apply for ${saved}` : "Apply to partner"}
            </a>
            {lit && wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon className="size-4" /> WhatsApp us
              </a>
            ) : (
              <a href="#how" className="btn btn-ghost">
                How it works
              </a>
            )}
          </motion.div>
          <p aria-live="polite" className="sr-only">
            {lit ? `Preview set for ${saved}.` : ""}
          </p>
        </div>

        <div className="relative min-w-0 lg:col-span-6 [perspective:1400px]">
          <motion.div {...rise(0.2)}>
            <motion.div style={tilt ? { rotateX: rotX, rotateY: rotY } : undefined} className="mx-auto w-full max-w-[34rem] lg:mr-0">
              <CityLockup city={shown} lit={lit} still={reduce} />
            </motion.div>
          </motion.div>
          <p className="mx-auto mt-5 max-w-[34rem] text-center text-sm text-white/45 lg:mr-0">How your centre&apos;s sign would read.</p>
        </div>
      </div>
    </section>
  );
}
