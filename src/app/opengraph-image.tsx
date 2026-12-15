import { ImageResponse } from "next/og";

export const alt = "Verdant · Are the campaigns working?";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          padding: "64px 72px",
          backgroundColor: "#050807",
          backgroundImage:
            "radial-gradient(ellipse at 50% 0%, rgba(16,185,129,0.28), transparent 65%)",
          color: "#ECFDF5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M46.5 14H22.5C16.701 14 12 18.701 12 24.5V41.5C12 47.299 16.701 52 22.5 52H46.5"
              stroke="#10B981"
              strokeWidth="9.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M42.8 24.2L55.2 44.2C56.2 45.8 55.05 47.8 53.15 47.8H46.9C45.95 47.8 45.1 47.28 44.65 46.45L41.2 40.2L37.75 46.45C37.3 47.28 36.45 47.8 35.5 47.8H29.25C27.35 47.8 26.2 45.8 27.2 44.2L39.6 24.2C40.35 22.98 42.05 22.98 42.8 24.2Z"
              fill="#FAFAFA"
            />
            <rect
              x="41.2"
              y="30.6"
              width="6.4"
              height="6.4"
              rx="1.1"
              transform="rotate(45 41.2 30.6)"
              fill="#10B981"
            />
          </svg>
          <span style={{ fontSize: "44px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Verdant
          </span>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ECFDF5",
            }}
          >
            Are the campaigns working?
          </div>
          <div style={{ fontSize: "28px", color: "#8FA39B" }}>
            AI campaign budget allocation evaluated across 30 client campaigns
          </div>
        </div>

        {/* Bottom stats pills */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 24px",
              borderRadius: "999px",
              border: "1px solid rgba(16,185,129,0.45)",
              backgroundColor: "rgba(16,185,129,0.14)",
              color: "#6EE7B7",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            500 budget decisions · 100% hard checks
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 24px",
              borderRadius: "999px",
              border: "1px solid rgba(16,185,129,0.25)",
              backgroundColor: "rgba(10,16,14,0.85)",
              color: "#34D399",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            100% optimum match · $0 cost
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
