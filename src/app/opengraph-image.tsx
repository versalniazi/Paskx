import { ImageResponse } from "next/og";

export const alt = "PASKX LIMITED — Digital Marketing, SEO & Website Development UK";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0A1226 0%, #101B35 55%, #1D3B8F 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "linear-gradient(135deg, #2864F0, #28C7D9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 800,
            }}
          >
            P
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 4 }}>PASKX</div>
            <div style={{ fontSize: 16, letterSpacing: 10, opacity: 0.6 }}>LIMITED</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, maxWidth: 950 }}>
            Digital Solutions That Move Your Business Forward.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#7EE0EA" }}>
            Digital Marketing · SEO · Website Development — for UK businesses
          </div>
        </div>
      </div>
    ),
    size,
  );
}
