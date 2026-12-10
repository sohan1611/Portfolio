# Portfolio — Project Rules

Personal portfolio for Sohan Mandal. Next.js App Router, built as a static export and served
from **Cloudflare Workers static assets** (Worker `sohan-portfolio`, config in `wrangler.jsonc`)
from `main`. Moved off Vercel, then briefly Render, on 2026-12-02/03. The domain is still
registered at Vercel; its DNS is on Cloudflare: `sohan16.com` and `www.sohan16.com` are Worker
custom domains, and a Redirect Rule sends `www` to the apex. "Always Use HTTPS" is on.
Live at **https://sohan16.com** (`personal.siteUrl` in `src/data/portfolio.ts` is the single
source of truth — metadata, JSON-LD, sitemap and robots all derive from it).

> **See also `AGENTS.md`** — the shared working agreement with Codex, which carries the
> current work queue, the machine-migration checklist, and a record of the
> streaming-Suspense trap. Both agents work this repo, on more than one machine: Claude plans,
> architects and reviews; Codex implements. Keep the rules in the two files consistent.

## Attribution (non-negotiable)

The GitHub contributors list must show **only** `sohan1611 <sohanmandal1611@gmail.com>`.

- **No agent/AI attribution.** Never append `Co-Authored-By: Claude ...` (or any other agent trailer) to a commit here. Plain commit messages only. This overrides the default Claude Code commit-trailer behaviour.
- **No bots.** Do not add `.github/dependabot.yml`, Renovate config, or any workflow that pushes commits back to the repo. Dependency bumps are done by hand.
- Commits are authored and committed by the repo owner's git identity only.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + vanilla CSS in `src/app/globals.css`
- **Icons:** `lucide-react` and an inline certificate mark
- **Brand:** the owner's gold "SM" monogram. `public/brand/sm-monogram.webp` (via
  `ui/SiteLogo.tsx`) sits beside the name and the mobile wordmark; the favicons are static
  files in `src/app/` (`icon.png`, `apple-icon.png`, `favicon.ico`) cut from the circular version.

## Design Philosophy

- **DARK MODE ONLY.** Keep a single dark theme.
- **Slate & Copper, palette D.** The owner selected it on 2026-12-05. Use a flat `#121518`
  canvas, `#1B2025` surfaces, `#252C33` selection and hover, and `#323A43` rules.
  Use `#EDF0F2` primary text and `#AAB1B8` muted text. Use `#D2A38B` for links, actions
  and focus rings. Reserve `#A96A49` for non-text marks such as active bars and tab underlines.
  Project maturity is the one place with status colours, always via `ui/MaturityLabel.tsx`
  (dot + text): Production `#7EC4A0`, Prototype `#E3BE5E`, In development `#8DB4E2`,
  Archived muted (owner's call, 2026-12-06). Demo status uses `ui/DemoLabel.tsx`: Available
  `#7EC4A0`, anything else (paused, private, not published) `#F07C74`.
- **Typography.** Use Lato (400, 700, 900) for copy and headings. Reserve JetBrains Mono for
  shortcuts, small captions and code. Content fills the width up to the "On this page" rail
  (owner's call, 2026-12-05): no fixed narrow reading column and no empty strip beside it.
- **Navigation and controls.** Use the persistent 246px desktop sidebar and sticky mobile
  header with a drawer. Use flat text-link actions, rule-underlined search fields, underline
  tabs and 44px touch targets. Separate content rows with rules.
- Mobile responsiveness is mandatory on every change.

## Animations

- Use `<Reveal>` (`src/components/ui/Reveal.tsx`) on main-content blocks. It fades up by
  roughly 14px over 300ms with ease-out and honours reduced motion. Keep the sidebar and
  drawer still.
- Framer Motion is limited to the existing command palette.
- The welcome intro uses `public/intro/` and plays once per calendar day (visitor's local date) on JavaScript-enabled visits to `/` with an empty hash and reduced motion off. Frames 0–96 omit the placeholder homepage tail.

## Content

All content — personal info, projects, skills, education, achievements — lives in `src/data/portfolio.ts`. **Edit that file, not the section components**, when changing copy.

## Commands

```bash
npm run dev
npm run build
npm run lint
```

## New machine setup

Everything the site needs is committed — content, resume PDF, certificates, config. `git clone`
plus `npm install` gives a working build. Two things do **not** travel with the repo:

### 1. Git identity — do this before the first commit

`user.name` and `user.email` live in global git config, not in the repo. On a fresh machine git
falls back to a generated default, which would put a second name in the contributors list and
break the rule above.

```bash
git config --global user.name "sohan1611"
git config --global user.email "sohanmandal1611@gmail.com"
```

Then verify — this must print exactly one line:

```bash
git log --all --format="%an|%ae|%cn|%ce" | sort -u
```

Expected: `sohan1611|sohanmandal1611@gmail.com|sohan1611|sohanmandal1611@gmail.com`

### 2. Deploys — nothing local needed

Pushing to `main` redeploys through Cloudflare Workers Builds (`npm run build`, then
`npx wrangler deploy`). The Worker has no script, so every request is a free static-asset
request: do not add `main`, `run_worker_first` or Workers Cache. Response headers and redirects live in
`public/_headers` and `public/_redirects`, which Next copies into `out/`. `next.config.ts` uses `output: "export"`,
so `headers()`, ISR/`revalidate`, image optimization and middleware are unavailable. Metadata
routes (`robots`, `sitemap`, `icon`, OG images) need `export const dynamic = "force-static"`.
Images are served as committed (no optimizer): keep photos at most 2048px wide and compressed.
Workers static assets ignore `Range` and always send the whole file (200, no 206), so Safari will not
play a plain `<video src>` and Chrome cannot seek one. Project demo videos (`public/project-media/`,
720p H.264, about 7 MB, faststart) therefore go through `ui/ProjectVideo.tsx`, which downloads the file
as a Blob on the first click and plays it from memory; never autoplay them, list chapters,
and give each a WebVTT caption file beside it (`captions` in `src/data/portfolio.ts`; the page also
prints it as a transcript under the chapters). Check Whisper output by hand: it invents words in silences.
Certificate and resume previews are WebP renders of the PDFs' first pages:
after replacing one of those PDFs, rerun `python scripts/render-pdf-previews.py` (needs pymupdf
and pillow) and update the dimensions in `src/data/portfolio.ts`.
Keep `experimental.turbopackFileSystemCacheForBuild: false` in `next.config.ts`: Workers Builds
restores `.next/cache`, and the Turbopack build cache once deployed a stale `globals.css`.
GitHub Activity is fetched at build time; an optional `GITHUB_TOKEN` build variable on the
Worker avoids GitHub's anonymous rate limit on shared build IPs. The contribution heatmap
under it is parsed from the public `github.com/users/sohan1611/contributions` page
(`src/lib/github-contributions.ts`, no token needed); if that markup changes, the heatmap is
left out and the build still passes. A `prebuild` script (`scripts/clear-fetch-cache.mjs`)
deletes `.next/cache/fetch-cache` first: Next caches those responses for a year and Workers
Builds restores the cache, which froze the heatmap on 5 Dec 2026. Do not swap that for
`cache: "no-store"`; in a static export it drops the GitHub section from the HTML.
`.github/workflows/refresh-github-activity.yml` rebuilds every 6 hours by POSTing a Workers
Builds Deploy Hook (repo secret `CLOUDFLARE_DEPLOY_HOOK_URL`). It pushes no commits, so it
does not break the no-bots rule; it skips quietly when the secret is missing.

### First run

```bash
npm install
npm run dev
```

Cloudflare builds on Node 24 (`.node-version`). `.claude/`, `.next/`, `node_modules/` and `next-env.d.ts` are
ignored and regenerate on their own — do not copy them across.
