import type { MetadataRoute } from "next";

import { homeLink, portfolioData } from "@/data/portfolio";

// Rendered once at build time for the static export.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const { name } = portfolioData.personal;

  return {
    name: `${name} Portfolio`,
    short_name: name,
    description: homeLink.description,
    start_url: "/",
    display: "standalone",
    background_color: "#121518",
    theme_color: "#121518",
    // src/app/icon.png, the owner's circular gold "SM" monogram.
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }],
  };
}
