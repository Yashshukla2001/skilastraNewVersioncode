"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { parents } from "@/content/parents";
import { whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/cn";

/**
 * "Questions to ask when you visit": a tickable list on a notebook page. The WhatsApp button
 * sends the ticked questions (or all of them, if none are ticked) so the team can answer
 * before the visit.
 */
export function AskList() {
  const qs = parents.ask.questions;
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const chosen = picked.size ? qs.filter((_, i) => picked.has(i)) : qs;
  const wa = whatsappUrl([parents.ask.messageIntro, ...chosen.map((q, i) => `${i + 1}. ${q}`)].join("\n"));

  const toggle = (i: number) =>
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div className="paper torn-top sheet-shadow rounded-b-xl">
      <div className="paper-body pb-12 pt-14">
        <fieldset>
          <legend className="sr-only">Questions to ask: tick the ones you want answered</legend>
          <ul>
            {qs.map((q, i) => {
              const on = picked.has(i);
              return (
                <li key={q}>
                  <label className="group flex min-h-[var(--rule)] cursor-pointer items-center gap-4 py-2 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#2340c7]">
                    <input type="checkbox" checked={on} onChange={() => toggle(i)} className="sr-only" />
                    <span aria-hidden className={cn("relative grid size-7 shrink-0 place-items-center rounded-md border-2 transition-colors", on ? "border-[#2340c7] bg-[#2340c7]/10" : "border-[#9aa6c6] group-hover:border-[#2340c7]")}>
                      {on ? (
                        <svg viewBox="0 0 24 20" className="absolute -top-2 left-0.5 h-7 w-8">
                          <path d="M2 11.5 8.5 17 22 2.5" fill="none" stroke="#d9302c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : null}
                    </span>
                    <span className={cn("text-[1.12rem] font-semibold leading-snug transition-colors", on ? "text-[#2340c7]" : "text-[#161b2e]")}>{q}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[3.2rem] whitespace-normal text-left">
              <WhatsAppIcon className="size-5" />
              {picked.size ? `Send these ${picked.size} on WhatsApp` : "Send all of them on WhatsApp"}
            </a>
          ) : null}
          <p className="text-sm text-[#59617e]">{picked.size ? "Sends only the ticked questions." : "Tick a few to send just those."}</p>
        </div>

        <div aria-hidden className="mt-12 flex items-end gap-4">
          <span lang="hi" className="hand text-[1.3rem] text-[#3d4560]">
            {parents.ask.signature}
          </span>
          <span className="mb-1.5 block h-px w-48 bg-[#161b2e]/40" />
        </div>
      </div>
    </div>
  );
}
