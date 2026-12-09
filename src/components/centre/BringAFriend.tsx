"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { referral, referralLine } from "@/content/referral";
import { site } from "@/content/site";
import { cleanReferrer, referralLink } from "@/lib/referral";
import { track } from "@/lib/track";

const noop = () => () => {};

/**
 * "Bring a friend": type your name, get a link with it, send it on WhatsApp (or copy it).
 * Whoever opens it has "Referred by" filled in when they enquire. A reward is only mentioned
 * once one is set in content/referral.ts.
 */
export function BringAFriend() {
  const uid = useId();
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  // The link uses the address the site is actually served from (a preview URL before the domain is set).
  const origin = useSyncExternalStore(noop, () => window.location.origin, () => site.url);
  const canShare = useSyncExternalStore(noop, () => typeof navigator.share === "function", () => false);

  const clean = cleanReferrer(name);
  const link = referralLink(clean ?? "", referral.landing, origin);
  const text = `${referral.message} ${link}`;
  const wa = `https://wa.me/?text=${encodeURIComponent(text)}`;
  const shown = link.replace(/^https?:\/\//, "");
  const sent = (method: string) => track("referral_share", { method, has_name: Boolean(clean) });

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      sent("copy");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function share() {
    try {
      await navigator.share({ title: site.name, text: referral.message, url: link });
      sent("native");
    } catch {
      // Closing the share sheet isn't an error worth showing.
    }
  }

  return (
    <section id="bring-a-friend" aria-labelledby="friend-title" className="section scroll-mt-24 !pt-0">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="hand -rotate-1 text-[1.6rem] text-[#ffe36e]">better with a friend</p>
          <h2 id="friend-title" className="t-h2 mt-1">
            Bring a friend
          </h2>
          <p className="t-lead mt-5 text-ink-soft">{referralLine()}</p>
          {referral.terms && (referral.reward || referral.friendReward) ? <p className="t-small mt-3 text-muted">{referral.terms}</p> : null}
        </div>

        {/* The invite, as a ticket with a tear-off stub */}
        <div className="relative lg:col-span-7">
          <div className="relative grid overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0a0e22] md:grid-cols-[minmax(0,1fr)_11rem]">
            <div className="p-6 sm:p-8">
              <label htmlFor={`${uid}-name`} className="field-label">
                Your name
              </label>
              <input
                id={`${uid}-name`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                autoComplete="given-name"
                className="field"
                placeholder="So your friend knows it's from you"
                aria-describedby={`${uid}-hint`}
              />
              <p id={`${uid}-hint`} className="t-small mt-3 text-muted">
                {clean ? "Their link, with your name in it:" : "Add your name so we know who sent them. You can share without it too."}
              </p>
              <p className="mt-2 break-all rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-chalk/90">{shown}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa" onClick={() => sent("whatsapp")}>
                  <WhatsAppIcon className="size-4" /> Send on WhatsApp
                </a>
                <button type="button" onClick={copy} className="btn btn-ghost">
                  {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                  {copied ? "Link copied" : "Copy link"}
                </button>
                {canShare ? (
                  <button type="button" onClick={share} className="btn btn-ghost">
                    <Share2 className="size-4" aria-hidden /> More ways to share
                  </button>
                ) : null}
              </div>
              <p aria-live="polite" className="sr-only">
                {copied ? "Link copied" : ""}
              </p>
            </div>
            {/* Stub */}
            <div aria-hidden className="relative hidden flex-col items-center justify-center gap-1 border-l-2 border-dashed border-[#1f1d14]/25 bg-[#ffe36e] text-[#1f1d14] md:flex">
              <span className="font-display text-[4.2rem] font-extrabold leading-none [font-stretch:78%]">+1</span>
              <span className="hand text-[1.35rem] leading-none text-[#2340c7]">a friend</span>
            </div>
          </div>
          {/* Punched notches where the stub tears off */}
          <span aria-hidden className="pointer-events-none absolute -top-3 right-[calc(11rem-0.75rem)] hidden size-6 rounded-full bg-deep md:block" />
          <span aria-hidden className="pointer-events-none absolute -bottom-3 right-[calc(11rem-0.75rem)] hidden size-6 rounded-full bg-deep md:block" />
        </div>
      </div>
    </section>
  );
}
