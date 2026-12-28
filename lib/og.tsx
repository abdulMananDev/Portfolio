import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Share-preview card used by the home page and every case study. */
export function renderOgImage(title: string, subtitle: string) {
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
          background: "#09090B",
          color: "#FAFAFA",
        }}
      >
        <div style={{ width: 96, height: 8, background: "#2563EB" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.1, letterSpacing: -2 }}>
            {title}
          </div>
          <div style={{ fontSize: 36, marginTop: 28, color: "#A1A1AA" }}>
            {subtitle}
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#A1A1AA" }}>malikmanan.com</div>
      </div>
    ),
    OG_SIZE
  );
}
