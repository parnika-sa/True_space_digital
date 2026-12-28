import { ImageResponse } from "next/og";

export const alt =
  "True Space Digital — Practical online marketing for India and the US.";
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
          backgroundColor: "#12302A",
          color: "#F4F0E8",
          padding: "72px 84px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(244, 240, 232, 0.25)",
            paddingBottom: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              fontFamily: "sans-serif",
              fontSize: "20px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: "14px",
                height: "14px",
                backgroundColor: "#E4572E",
                display: "flex",
              }}
            />
            <span>True Space Digital</span>
          </div>
          <span
            style={{
              fontFamily: "sans-serif",
              fontSize: "18px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(244, 240, 232, 0.78)",
            }}
          >
            India &amp; United States
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "66px",
              lineHeight: 1.08,
              fontWeight: 500,
              maxWidth: "940px",
            }}
          >
            You&apos;re posting. You&apos;re running ads. Do you know
            what&apos;s working?
          </h1>
          <p
            style={{
              margin: 0,
              fontFamily: "sans-serif",
              fontSize: "26px",
              lineHeight: 1.4,
              color: "rgba(244, 240, 232, 0.84)",
              maxWidth: "840px",
            }}
          >
            Online digital marketing across SEO, social media, Google and Meta
            ads, content, email, and conversion websites.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 240, 232, 0.25)",
            paddingTop: "24px",
            fontFamily: "sans-serif",
            fontSize: "18px",
            color: "rgba(244, 240, 232, 0.75)",
          }}
        >
          <span>truespacedigital.com</span>
          <span style={{ color: "#E4572E", fontWeight: 600 }}>
            info@truespacedigital.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
