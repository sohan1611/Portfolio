import { ImageResponse } from "next/og";

import { portfolioData } from "@/data/portfolio";

// Rendered once at build time for the static export.
export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sohan Mandal portfolio";

export default async function Image() {
  const focusLine = `${portfolioData.education[0].degree} @ ${portfolioData.education[0].institution}`;
  const siteUrl = portfolioData.personal.siteUrl.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "flex-start",
          background: "#121518",
          boxSizing: "border-box",
          color: "#EDF0F2",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "80px",
          border: "16px solid #1B2025",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              background: "#A96A49",
              height: "1px",
              marginBottom: "38px",
              width: "72px",
            }}
          />
          <div
            style={{
              color: "#EDF0F2",
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-3px",
              lineHeight: 1.05,
            }}
          >
            {portfolioData.personal.name}
          </div>
          <div
            style={{
              color: "#AAB1B8",
              fontSize: "29px",
              letterSpacing: "-0.4px",
              marginTop: "24px",
            }}
          >
            {focusLine}
          </div>
        </div>
        <div
          style={{
            color: "#D2A38B",
            fontSize: "22px",
            letterSpacing: "0.2px",
          }}
        >
          {siteUrl}
        </div>
      </div>
    ),
    size,
  );
}
