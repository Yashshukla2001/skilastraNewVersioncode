"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CityLockup } from "@/components/partner/CityLockup";
import { TechSky } from "@/components/partner/Tech";
import { site } from "@/content/site";
import { setPartnerCity } from "@/lib/partner-city";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Homepage invitation to the partner page: a Skilastra sign with the visitor's city on it,
 * set letter by letter as they type. "Preview" carries the city over to /partner, where the
 * cover slide opens with it.
 */
export function PartnerBand() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [city, setCity] = useState("");
  const shown = city.trim().slice(0, 22);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (shown) setPartnerCity(shown);
    router.push("/partner");
  };

  return (
    <section aria-labelledby="partner-band-title" className="relative isolate overflow-hidden bg-[#060912]">
      <TechSky runs={false} className="tx-fade-y" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(4rem,8vw,7rem)] bg-gradient-to-b from-deep to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(4rem,8vw,7rem)] bg-gradient-to-t from-deep to-transparent" />

      <div className="shell relative grid items-center gap-12 py-[clamp(4.5rem,9vw,7.5rem)] lg:grid-cols-12">
        <div className="min-w-0 lg:order-2 lg:col-span-6">
          <p className="font-display text-lg font-semibold text-[#9db7ff] [font-stretch:92%]">City partnerships</p>
          <h2 id="partner-band-title" className="t-display mt-2">
            Build your city&apos;s {site.name} centre.
          </h2>
          <p className="t-lead mt-4 max-w-xl text-chalk/75">
            Our first centre is in {site.location.city}. We&apos;re exploring partnerships with people who can provide suitable space and systems, with {site.name}
            coordinating agreed learning and operations. Discuss the model for your city.
          </p>

          <form onSubmit={submit} className="mt-8 max-w-md">
            <label htmlFor="band-city" className="text-sm font-semibold text-ink-soft">
              See it with your city
            </label>
            <div className="mt-2.5 flex gap-2 rounded-full border border-white/15 bg-[#0a0f20]/80 p-1.5 transition-[border-color,box-shadow] focus-within:border-[#5b8cff]/80 focus-within:shadow-[0_0_0_4px_rgba(91,140,255,0.15)]">
              <input
                id="band-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Type your city"
                maxLength={22}
                autoComplete="address-level2"
                className="min-w-0 flex-1 bg-transparent px-4 text-lg text-chalk outline-none placeholder:text-white/35"
              />
              <button type="submit" className="btn btn-primary !min-h-11 shrink-0 !px-6 text-sm">
                Preview
              </button>
            </div>
          </form>
          <Link href="/partner" className="mt-6 inline-flex font-semibold text-[#9db7ff] underline decoration-[#5b8cff]/50 underline-offset-[6px] transition-colors hover:text-white">
            Explore city partnerships
          </Link>
        </div>

        <div className="min-w-0 lg:order-1 lg:col-span-6">
          <CityLockup city={shown} lit={false} still={reduce} className="mx-auto max-w-[32rem] lg:ml-0" />
        </div>
      </div>
    </section>
  );
}
