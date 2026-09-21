import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The seal, at the size iOS pins to a home screen. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#9e3b2e",
          color: "#f6f1e8",
          fontSize: 110,
          fontWeight: 600,
          fontFamily: "serif",
        }}
      >
        N
      </div>
    ),
    size,
  );
}
