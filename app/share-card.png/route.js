import { ImageResponse } from "next/og";
import { siteName } from "../seo";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 88,
        background: "linear-gradient(122deg, #28124c 12%, #5730a3 100%)",
        color: "#fff",
      }}>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>
          {siteName}
        </div>
        <div style={{ marginTop: 24, fontSize: 34, color: "#f3eef9" }}>
          Accessibility, responsive layouts, and frontend QA
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
