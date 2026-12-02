import { ImageResponse } from "next/og";

import { portfolioData } from "@/data/portfolio";

// Rendered once at build time for the static export.
export const dynamic = "force-static";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const initials = portfolioData.personal.name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0))
    .join("");

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#0B0F14",
          color: "#F3F4F6",
          display: "flex",
          fontSize: 90,
          fontWeight: 800,
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}
