import { ImageResponse } from "next/og";

export const alt =
  "Grow Online India — website design and development for Indian businesses, from ₹5,999";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social / search preview card. Generated at build time so shared links and
// AI answer engines show the brand, the offer and the price instead of a
// blank preview.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 76px",
          background:
            "radial-gradient(circle at 18% 12%, #2b1d63 0%, #120f2c 46%, #0b0918 100%)",
          color: "#f4f1ff",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 62,
              height: 62,
              borderRadius: 18,
              background: "#c8ff5a",
              color: "#0b0918",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            G
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 1 }}>
              GROW ONLINE
            </span>
            <span style={{ fontSize: 16, letterSpacing: 7, opacity: 0.65 }}>
              INDIA
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            Website Design in India, built to grow your business
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#c9c2ee" }}>
            Fast, mobile-first business websites · Dashboards · Online stores
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {["Basic Rs 5,999", "Business Pro Rs 12,000", "E-commerce Rs 12,000+"].map(
            (label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "16px 26px",
                  borderRadius: 999,
                  border: "1px solid rgba(244,241,255,0.24)",
                  background: "rgba(255,255,255,0.06)",
                  fontSize: 26,
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    size,
  );
}
