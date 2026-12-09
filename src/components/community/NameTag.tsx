import { cn } from "@/lib/cn";

const TONES = ["#c7303a", "#2346d6", "#157a43", "#b45309", "#6d28d9", "#a21caf"];

/** A meetup "Hello, I'm…" sticker with a handwritten line. `tiny` is the phone wall's size. */
export function NameTag({ text, tone = 0, small, tiny, className }: { text: string; tone?: number; small?: boolean; tiny?: boolean; className?: string }) {
  const c = TONES[tone % TONES.length];
  return (
    <div className={cn("overflow-hidden bg-[#fbfbf8] text-[#1f2433] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.7)]", tiny ? "rounded-lg" : "rounded-xl", small ? "w-56" : "w-full", className)}>
      <div className={cn("text-center text-white", tiny ? "px-1.5 pb-1 pt-1.5" : "px-4 pb-2 pt-2.5")} style={{ background: c }}>
        <p className={cn("font-display font-extrabold leading-none [font-stretch:85%]", tiny ? "text-[1rem]" : small ? "text-2xl" : "text-[1.9rem]")}>HELLO</p>
        <p className={cn("font-semibold", tiny ? "text-[0.6rem] leading-tight" : "mt-0.5 text-xs")}>I&apos;m</p>
      </div>
      <p
        className={cn(
          "hand text-center leading-tight text-[#2340c7]",
          tiny ? "px-1.5 py-1.5 text-[0.92rem]" : small ? "px-4 py-3 text-[1.25rem]" : "px-4 py-5 text-[1.55rem] low:py-3.5 low:text-[1.4rem]",
        )}
      >
        {text}
      </p>
      <div className={tiny ? "h-1.5" : "h-2"} style={{ background: c }} />
    </div>
  );
}
