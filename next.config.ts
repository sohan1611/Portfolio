import type { NextConfig } from "next";

// Static export: `next build` writes a plain HTML/CSS/JS site to `out/`, which Cloudflare
// serves as Workers static assets (see wrangler.jsonc). Response headers live in
// `public/_headers`, because `headers()` is not applied to an exported build.
const nextConfig: NextConfig = {
  output: "export",
  // Each route becomes `<route>/index.html`, so `/projects/<slug>/` is a directory holding both
  // the page and its `opengraph-image`, with no `<slug>.html` beside a `<slug>/` folder.
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // There is no image-optimization server behind a static export.
    unoptimized: true,
  },
  experimental: {
    // Cloudflare Workers Builds restores `.next/cache` between deploys, and the Turbopack
    // build cache (on by default since Next 16.3) then served a stale compiled globals.css:
    // new pages shipped with the previous theme. Always compile from scratch.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
