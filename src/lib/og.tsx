import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * The share card for cohort and guide pages (what WhatsApp, LinkedIn and X show when a link
 * is shared): the same navy, wordmark and cream label as the homepage card, with the page's
 * own title. Used from each route's opengraph-image.tsx.
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// These don't change between requests, so they're read once. The font is the site's display
// face, Anek Latin (SIL Open Font License, see src/assets/fonts), as .woff: the image renderer
// can't read .woff2 or variable fonts.
const logo = readFile(path.join(process.cwd(), "public/media/brand/skilastra-mark.png")).then((b) => `data:image/png;base64,${b.toString("base64")}`);
const font = (w: number) => readFile(path.join(process.cwd(), `src/assets/fonts/anek-latin-latin-${w}-normal.woff`));
const fonts = Promise.all([font(500), font(800)]).then(([regular, bold]) => [
  { name: "Anek Latin", data: regular, weight: 500 as const, style: "normal" as const },
  { name: "Anek Latin", data: bold, weight: 800 as const, style: "normal" as const },
]);

/** Options for ImageResponse: size plus the brand font. */
export async function ogOptions() {
  return { ...ogSize, fonts: await fonts };
}

export const ogLogo = () => logo;

export async function ogCard({ kicker, title, note, tag }: { kicker?: string; title: string; note?: string; tag?: string }) {
  const src = await logo;
  const options = await ogOptions();
  const fontSize = title.length > 44 ? 70 : title.length > 30 ? 84 : title.length > 14 ? 98 : 112;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#eef1fb", background: "#0e1430", fontFamily: "Anek Latin", fontWeight: 500 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, letterSpacing: 6, fontWeight: 800 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG by ImageResponse, not a page image */}
          <img src={src} width={60} height={60} alt="" />
          {site.wordmark}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {kicker ? <div style={{ display: "flex", fontSize: 26, letterSpacing: 5, fontWeight: 700, color: "#b9b4ff", textTransform: "uppercase" }}>{kicker}</div> : null}
          <div style={{ display: "flex", fontSize, fontWeight: 800, lineHeight: 0.98, letterSpacing: -1, maxWidth: 1050 }}>{title}</div>
          {note ? <div style={{ display: "flex", fontSize: 32, color: "#c0c7e4" }}>{note}</div> : null}
        </div>
        {tag ? (
          <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 27, color: "#2b2a26", background: "#efe5c8", padding: "14px 26px", transform: "rotate(-1.5deg)" }}>{tag}</div>
        ) : (
          <div style={{ display: "flex" }} />
        )}
      </div>
    ),
    options,
  );
}
