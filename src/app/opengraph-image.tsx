import { ImageResponse } from "next/og";

export const alt = "AGINPRO: licencias de música grabada en Guatemala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image shown when the site is shared on WhatsApp, Facebook, LinkedIn, etc. */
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
          padding: "0 90px",
          background: "linear-gradient(135deg, #0b0e22 0%, #181b31 55%, #2830a6 140%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 36 }}>
          <svg width="84" height="84" viewBox="0 0 100 100">
            <rect x="18" y="6" width="20" height="74" rx="10" fill="#2830a6" transform="rotate(22 28 43)" />
            <path d="M62 94 L78 56 L94 94 Z" fill="#00ef9d" stroke="#00ef9d" strokeWidth="10" strokeLinejoin="round" />
          </svg>
          <div style={{ fontSize: 56, fontWeight: 800 }}>aginpro</div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.05, display: "flex", flexWrap: "wrap" }}>
          <span>Tu negocio suena mejor&nbsp;</span>
          <span style={{ color: "#00ef9d" }}>con licencia.</span>
        </div>
        <div style={{ fontSize: 30, color: "#bebebe", marginTop: 28 }}>
          Licencias de música grabada · Guatemala · Desde 2004
        </div>
      </div>
    ),
    { ...size },
  );
}
