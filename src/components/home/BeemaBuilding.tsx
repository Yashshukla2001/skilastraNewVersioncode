"use client";

import Image from "next/image";
import { forwardRef } from "react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { site } from "@/content/site";
import { photos, videos, type PhotoKey, type VideoKey } from "@/content/stock";
import { cn } from "@/lib/cn";

type Win = { photo?: PhotoKey; video?: VideoKey; dark?: boolean; curtain?: boolean; ac?: boolean };

/** 3 floors × 5 windows. Index 7 (middle floor, middle window) is where the camera dives. */
export const TARGET = 7;
const WINDOWS: Win[] = [
  { photo: "codeChris", ac: true },
  { photo: "vAiAgents", video: "aiAgents" },
  { photo: "dataScreen", video: "devScreen" },
  { photo: "reactEditor" },
  { photo: "vPresenting", video: "presenting" },
  { photo: "javaMonitor" },
  { photo: "codeText", video: "codeScreen" },
  { photo: "computerLab", video: "classroomTeam" },
  { photo: "laptopColour", ac: true },
  { photo: "htmlLines", video: "handsCoding" },
  { photo: "vPairLaptop", video: "pairLaptop" },
  { photo: "pairCoding" },
  { photo: "laptopsRoom" },
  { photo: "aiBrain", video: "engineer", ac: true },
  { photo: "macbookCode" },
];

function AcUnit() {
  return (
    <span aria-hidden className="absolute -bottom-[22%] right-[6%] z-10 h-[18%] w-[46%] rounded-[2px] bg-[#c9cdd8] shadow-[0_3px_0_rgba(0,0,0,0.35)]">
      <span className="absolute inset-y-[18%] left-[8%] w-[52%] bg-[repeating-linear-gradient(90deg,#9aa0b0_0_2px,transparent_2px_5px)]" />
      <span className="absolute right-[8%] top-1/2 aspect-square h-[70%] -translate-y-1/2 rounded-full border-2 border-[#9aa0b0]" />
    </span>
  );
}

/**
 * The building at night: a neon SKILASTRA sign on the roof, lit windows with
 * coding footage, AC units, the ground-floor shutters and the street with a green road sign.
 * Purely visual (aria-hidden); the hero carries the words.
 */
type BuildingProps = {
  neonOn: boolean;
  compact?: boolean;
  note?: React.ReactNode;
};

export const BeemaBuilding = forwardRef<HTMLDivElement, BuildingProps>(function BeemaBuilding({ neonOn, compact, note }, targetRef) {
  return (
    <div aria-hidden className="@container relative">
      {/* Neon sign on the roof */}
      <div className="relative mx-auto w-[74%]">
        <div className="absolute -bottom-[3cqw] left-[18%] h-[3cqw] w-[0.6cqw] bg-[#3a4066]" />
        <div className="absolute -bottom-[3cqw] right-[18%] h-[3cqw] w-[0.6cqw] bg-[#3a4066]" />
        <div className="relative flex items-center justify-center gap-[3%] rounded-md border-2 border-[#2c3358] bg-[#090c1d] px-[5%] py-[3.2%] shadow-[0_0_60px_rgba(123,61,255,0.35)]">
          <Image src={site.media.logo ?? "/media/brand/skilastra-mark.png"} alt="" width={64} height={64} className={cn("size-[7cqw]", neonOn ? "neon-on" : "opacity-20")} />
          <p className={cn("neon-text whitespace-nowrap font-display text-[7.4cqw] font-extrabold leading-none tracking-[0.12em] [font-stretch:90%]", neonOn ? "neon-on" : "opacity-15")}>
            {site.wordmark}
          </p>
        </div>
      </div>

      {/* Building */}
      <div className="relative mx-auto mt-[3cqw]">
        <div className="h-3 rounded-t-sm bg-[#2b3154] shadow-[0_-1px_0_rgba(255,255,255,0.08)]" />
        <div className="facade relative grid gap-x-[4cqw] gap-y-[5cqw] px-[5cqw] pb-[7cqw] pt-[6cqw]" style={{ gridTemplateColumns: compact ? "repeat(3, minmax(0,1fr))" : "repeat(5, minmax(0,1fr))" }}>
          {WINDOWS.map((w, i) => {
            const col = i % 5;
            if (compact && (col === 0 || col === 4)) return null;
            const isTarget = i === TARGET;
            const p = w.photo ? photos[w.photo] : null;
            const v = w.video ? videos[w.video] : null;
            return (
              <div key={i} className="relative">
                <div ref={isTarget ? targetRef : undefined} className={cn(
                    "relative aspect-[4/5] rounded-[3px] bg-[#c3c8d4] p-[6%]",
                    isTarget ? "shadow-[0_6px_0_rgba(0,0,0,0.35),0_0_0_2px_rgba(255,227,110,0.6),0_0_44px_rgba(255,214,120,0.4)]" : "shadow-[0_6px_0_rgba(0,0,0,0.35)]",
                  )}>
                  <div className="relative h-full overflow-hidden bg-[#05070f]">
                    {w.dark ? (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#121733] to-[#05070f]" />
                        {w.curtain ? <div className="absolute inset-y-0 left-0 w-[46%] bg-[repeating-linear-gradient(90deg,#3b2a4a_0_6px,#2c1f38_6px_12px)] opacity-80" /> : null}
                      </>
                    ) : p ? (
                      <>
                        <MediaFrame seed={`win-${i}`} src={p.url} video={v?.base} alt="" reveal={false} eager={Boolean(v)} className="absolute inset-0" sizes="12rem" />
                        {/* warm room light + glass reflection */}
                        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_100%,rgba(255,200,120,0.28),transparent_60%)] mix-blend-screen" />
                        <div className="absolute -inset-x-1/2 top-0 h-[40%] -rotate-12 bg-gradient-to-b from-white/10 to-transparent" />
                      </>
                    ) : null}
                    {/* window bars */}
                    <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#c3c8d4]/80" />
                  </div>
                </div>
                {w.ac ? <AcUnit /> : null}
                {isTarget && note ? note : null}
                {!w.dark ? <div className="pointer-events-none absolute -inset-[30%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(255,196,120,0.16),transparent)]" /> : null}
              </div>
            );
          })}
        </div>

        {/* Ground floor */}
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-end gap-[3%] border-t-4 border-[#2b3154] bg-[#161a33] px-[5%] pt-[3%]">
          <div className="h-[10cqw] rounded-t-sm bg-[repeating-linear-gradient(to_bottom,#59607e_0_3px,#3d4363_3px_7px)]" />
          <div className="flex flex-col items-center">
            <p className="mb-2 whitespace-nowrap rounded-sm bg-[#efe5c8] px-3 py-1 font-display text-[2.1cqw] font-bold text-[#2b2a26] [font-stretch:90%]">
              Offline · {site.location.city}
            </p>
            <div className="h-[12cqw] w-[10cqw] rounded-t-md bg-gradient-to-b from-[#ffd27a]/70 to-[#ff9f43]/40 shadow-[0_0_40px_rgba(255,190,110,0.45)]" />
          </div>
          <div className="h-[10cqw] rounded-t-sm bg-[repeating-linear-gradient(to_bottom,#59607e_0_3px,#3d4363_3px_7px)]" />
        </div>
      </div>
    </div>
  );
});

/** Street, footpath, a lamp post, passing headlights and the green road sign. */
export function BeemaStreet() {
  return (
    <div aria-hidden className="relative h-[clamp(4.5rem,9vw,7.5rem)] overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[22%] bg-[#2a2f45]" />
      <div className="absolute inset-x-0 bottom-0 top-[22%] bg-[#10131f]" />
      <div className="absolute inset-x-0 top-[60%] h-[4px] bg-[repeating-linear-gradient(90deg,#d9d4c0_0_40px,transparent_40px_80px)] opacity-70" />
      <div className="headlights absolute top-[38%] h-[30%] w-[22%] rounded-full bg-[radial-gradient(closest-side,rgba(255,244,214,0.75),transparent)] blur-md" />
      <div className="headlights-rev absolute top-[64%] h-[22%] w-[16%] rounded-full bg-[radial-gradient(closest-side,rgba(255,90,90,0.55),transparent)] blur-md" />
    </div>
  );
}

export function RoadSign({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex flex-col items-center", className)}>
      <div className="rounded-md border-2 border-white bg-[#1b7a3e] px-3 py-1.5 text-center text-white shadow-lg">
        <p className="font-display text-[clamp(0.8rem,1.4vw,1.1rem)] font-bold leading-none [font-stretch:90%]">{site.location.city}</p>
        <p className="mt-0.5 text-[clamp(0.55rem,0.9vw,0.7rem)] leading-none">{site.location.region}</p>
      </div>
      <div className="h-[clamp(3rem,6vw,5rem)] w-1.5 bg-[#8a8fa3]" />
    </div>
  );
}

export function LampPost({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex flex-col items-center", className ?? "relative")}>
      <div className="absolute -top-16 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,140,0.35),transparent)]" />
      <div className="relative h-3 w-10 rounded-full bg-[#ffe3a3] shadow-[0_0_30px_rgba(255,214,140,0.9)]" />
      <div className="h-[clamp(8rem,16vw,14rem)] w-1.5 bg-[#5c6178]" />
    </div>
  );
}

/** Distant buildings either side: a stepped silhouette with a scatter of lit windows. */
export function Skyline({ side }: { side: "left" | "right" }) {
  const left = "polygon(0 18%, 22% 18%, 22% 0, 46% 0, 46% 34%, 62% 34%, 62% 12%, 84% 12%, 84% 46%, 100% 46%, 100% 100%, 0 100%)";
  const right = "polygon(0 40%, 18% 40%, 18% 8%, 40% 8%, 40% 26%, 58% 26%, 58% 0, 80% 0, 80% 30%, 100% 30%, 100% 100%, 0 100%)";
  return (
    <div
      aria-hidden
      className={cn("absolute bottom-0 h-[48%] w-[26%] bg-[#0b0f26]", side === "left" ? "left-0" : "right-0")}
      style={{
        clipPath: side === "left" ? left : right,
        backgroundImage:
          "radial-gradient(circle at 20% 30%, rgba(255,210,140,.42) 0 1.5px, transparent 2.5px), radial-gradient(circle at 60% 55%, rgba(255,210,140,.32) 0 1.5px, transparent 2.5px), radial-gradient(circle at 80% 20%, rgba(170,200,255,.32) 0 1.5px, transparent 2.5px)",
        backgroundSize: "46px 38px, 58px 52px, 50px 66px",
      }}
    />
  );
}
