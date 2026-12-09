import Link from "next/link";
import type { ReactNode } from "react";
import type { GuideBlock } from "@/content/guides";

/** **bold** and [text](href) inside guide text. Internal paths stay in the tab; full URLs open a new one. */
export function Rich({ text }: { text: string }) {
  const token = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = token.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      out.push(
        <strong key={m.index} className="font-semibold text-chalk">
          {m[1]}
        </strong>,
      );
    } else if (m[3].startsWith("/")) {
      out.push(
        <Link key={m.index} href={m[3]} className="guide-link">
          {m[2]}
        </Link>,
      );
    } else {
      out.push(
        <a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer" className="guide-link">
          {m[2]}
        </a>,
      );
    }
    last = token.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** The same text without the markup, for descriptions and structured data. */
export const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

/** A guide's body: paragraphs, section headings, lists, numbered steps and sticky-note asides. */
export function GuideBody({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <div className="flex max-w-[68ch] flex-col gap-6 text-[1.075rem] leading-[1.75] text-ink-soft">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className={i === 0 ? "text-[1.18rem] text-chalk/90" : undefined}>
                <Rich text={b.text} />
              </p>
            );
          case "h2":
            return (
              <h2 key={i} id={b.id} className="mt-8 scroll-mt-28 font-display text-[clamp(1.6rem,2.5vw,2.1rem)] font-bold leading-[1.1] text-chalk [font-stretch:88%]">
                {b.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="flex flex-col gap-3">
                {b.items.map((it) => (
                  <li key={it} className="relative pl-7 before:absolute before:left-1 before:top-[0.72em] before:size-2 before:rounded-full before:bg-[#ffe36e] before:content-['']">
                    <Rich text={it} />
                  </li>
                ))}
              </ul>
            );
          case "steps":
            return (
              <ol key={i} className="flex flex-col gap-6">
                {b.items.map((s, n) => (
                  <li key={s.title} className="grid grid-cols-[2.6rem_minmax(0,1fr)] gap-x-3">
                    <span aria-hidden className="font-display text-[2rem] font-extrabold leading-[1.05] text-[#ffe36e] [font-stretch:78%]">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-semibold leading-snug text-chalk">
                        <span className="sr-only">{n + 1}. </span>
                        <Rich text={s.title} />
                      </h3>
                      <p className="mt-1">
                        <Rich text={s.text} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          case "note":
            return (
              <aside key={i} className="sticky-note relative my-3 -rotate-[0.5deg] rounded-sm px-6 pb-6 pt-7 text-[1.02rem] leading-relaxed sm:px-8">
                <span aria-hidden className="tape absolute -top-3 left-8 h-6 w-24 rotate-2" />
                <Rich text={b.text} />
              </aside>
            );
        }
      })}
    </div>
  );
}
