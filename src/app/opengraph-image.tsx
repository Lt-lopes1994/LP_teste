import { ImageResponse } from "next/og";
import { site } from "@/lib/site-config";

export const runtime = "edge";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0f172a 0%, #064e3b 50%, #047857 100%)",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "#6ee7b7",
            letterSpacing: "0.05em",
            textTransform: "uppercase" as const,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 52,
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          Landing pages rápidas, SEO sólido, conversão no centro.
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 26,
            color: "#d6d3d1",
            maxWidth: 780,
            lineHeight: 1.4,
          }}
        >
          Next.js · metadata · performance · portfolio-ready
        </div>
      </div>
    ),
    { ...size }
  );
}
