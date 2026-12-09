import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogLogo, ogOptions } from "@/lib/og";

export const alt = `${site.name} — ${site.positioning}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const src = await ogLogo();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#eef1fb", background: "#0e1430", fontFamily: "Anek Latin", fontWeight: 500 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, letterSpacing: 6, fontWeight: 800 }}>
          <img src={src} width={64} height={64} alt="" />
          {site.wordmark}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 800, lineHeight: 0.98, letterSpacing: -1.5 }}>
          <span>Code it. Train it.</span>
          <span style={{ color: "#b9b4ff" }}>Ship it. Pitch it.</span>
        </div>
        <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 28, color: "#2b2a26", background: "#efe5c8", padding: "14px 26px", transform: "rotate(-1.5deg)" }}>
          {`Coding, AI and startups · First centre: ${site.location.city}`}
        </div>
      </div>
    ),
    await ogOptions(),
  );
}
