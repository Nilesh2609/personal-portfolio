import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/constants";

export const alt = `${SITE_NAME} — Product designer & design engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The card LinkedIn, Slack and WhatsApp render. Ink on the paper stock, so a
 * share reads as the site does — name, role, and what he is looking for.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#ede5d8",
          padding: "84px 96px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            color: "#695f55",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}
        >
          <div style={{ width: 46, height: 46, borderRadius: 6, background: "#9e3b2e" }} />
          Product designer &amp; design engineer
        </div>

        <div style={{ color: "#1c1917", fontSize: 108, marginTop: 34, lineHeight: 1.05 }}>
          {SITE_NAME}
        </div>

        <div style={{ height: 5, width: 300, background: "#1c1917", marginTop: 38 }} />

        <div style={{ color: "#4a423b", fontSize: 40, marginTop: 38, lineHeight: 1.3 }}>
          Product designer who ships the whole thing.
        </div>

        <div
          style={{
            color: "#9e3b2e",
            fontSize: 28,
            marginTop: 30,
            letterSpacing: 4,
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}
        >
          Looking for my next job
        </div>
      </div>
    ),
    size,
  );
}
