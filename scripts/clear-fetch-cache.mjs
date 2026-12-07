// Runs before every `npm run build` (npm's `prebuild` hook).
//
// The GitHub repositories, profile and contribution heatmap are fetched while the static
// export is built. Next stores those responses in `.next/cache/fetch-cache` with a one-year
// lifetime, and Cloudflare Workers Builds restores `.next/cache` between builds, so every
// later build reused the first copy and the heatmap stopped on the day it was first fetched.
// `cache: "no-store"` is not an option: in a static export it makes the page dynamic and the
// GitHub section is dropped from the HTML. Clearing the cached responses forces fresh data.
import { rmSync } from "node:fs";

rmSync(".next/cache/fetch-cache", { recursive: true, force: true });
