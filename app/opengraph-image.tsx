import { ImageResponse } from "next/og";
import { getStaticContent } from "@/lib/content";

// Preview image shown when the portfolio link is shared.
const profile = getStaticContent().profile;
export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a1220",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
          borderTop: "10px solid #2f5fb3",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 3, color: "#7fb0f5", fontWeight: 600 }}>
          {profile.location.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 42, color: "#7fb0f5", marginTop: 10, fontWeight: 600 }}>{profile.headline}</div>
          <div style={{ fontSize: 28, color: "#a8b6c8", marginTop: 22, lineHeight: 1.4 }}>{profile.tagline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a8b6c8" }}>
          {profile.proofStrip.slice(0, 3).join("  ·  ")}
        </div>
      </div>
    ),
    size
  );
}
