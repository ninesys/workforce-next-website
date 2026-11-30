import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "Workforce Next";
  const sub =
    searchParams.get("sub") ?? "AI Automation Agency for Founders";

  return new ImageResponse(
    (
      <div
        style={{
          background: "#011D3D",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(20,110,245,0.35) 0%, rgba(20,110,245,0) 70%)",
          }}
        />

        {/* Brand */}
        <div
          style={{
            color: "#146EF5",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 28,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#146EF5",
            }}
          />
          Workforce Next
        </div>

        {/* Title */}
        <div
          style={{
            color: "#F5F5F7",
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 20,
            maxWidth: 900,
          }}
        >
          {title}
        </div>

        {/* Sub */}
        <div
          style={{
            color: "#7E7E91",
            fontSize: 24,
            fontWeight: 400,
          }}
        >
          {sub}
        </div>

        {/* Bottom rule */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #146EF5 0%, #022E5E 100%)",
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
