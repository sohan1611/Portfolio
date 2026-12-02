# AGENTS.md — Working Agreement

Shared contract for every agent touching this repo. Codex reads this file; Claude reads
`CLAUDE.md`. The two are kept consistent — if you change a rule in one, change it in both.

**Division of labour:** Claude (Opus) does planning, architecture and review. Codex does the
implementation. The work queue at the bottom of this file is the handoff channel — Claude
writes specs into it, Codex implements them and ticks them off.

---

## 1. Attribution — non-negotiable

The GitHub contributors list must show **only** `sohan1611 <sohanmandal1611@gmail.com>`.

- **Never** append `Co-Authored-By:`, `Signed-off-by:`, `Generated with ...`, or any other
  agent/AI trailer to a commit. Plain commit messages, nothing after the description.
- **Never** add `.github/dependabot.yml`, Renovate config, or a workflow that pushes commits.
- Do not change `user.name` / `user.email`. Every commit is authored *and* committed by the
  repo owner's identity.

This has held for 47 commits. Verify with `git log --all --format='%an|%ae|%cn|%ce' | sort -u`
— it must return exactly one line.

## 2. Definition of done

A change is not done until **both** of these pass:

```bash
npm run lint
npm run build
```

`npm run lint` must be **silent**. The repo has zero warnings; keep it that way. Do not add
`eslint-disable` to silence a rule — fix the cause. (One pre-existing disable for
`@next/next/no-img-element` in `Achievements.tsx` is on the list to remove properly.)

For anything user-visible, also verify it renders. `npm run dev` is not sufficient for
Suspense/streaming behaviour — build and `npx next start` instead, because dev and production
differ in exactly the area that already caused one shipped bug (see §5).

## 3. Architecture

- **Next.js 16** App Router, Turbopack, **React 19**, **TypeScript**, **Tailwind v4**.
- Static export (`output: "export"`, `trailingSlash: true`) served from Cloudflare Workers
  static assets (Worker `sohan-portfolio`, `wrangler.jsonc`), built by Workers Builds on push
  to `main`. Live at **https://sohan16.com** (domain registered at Vercel, DNS on Cloudflare;
  `www` redirects to the apex).
- Routes: `/` plus four prerendered project pages at `/projects/<slug>` via
  `generateStaticParams`. There is no ISR: the GitHub Activity section is fetched once at
  build time and refreshes on each deploy. Response headers live in `public/_headers`, not
  `next.config.ts`.
- No image optimizer on a static export: commit photos at most 2048px wide and compressed.
  An optional `GITHUB_TOKEN` build variable on the Worker lifts GitHub's anonymous rate limit
  for the build-time GitHub Activity fetch.
- **All content lives in `src/data/portfolio.ts`.** Edit that file, never hardcode copy into
  section components. `personal.siteUrl` is the single source of truth for the domain —
  metadata, JSON-LD, sitemap and robots all derive from it.

## 4. Design rules

Premium, mature, engineering-focused. References: Linear, Vercel, Stripe, Notion.
*"Quiet confidence. Serious engineering. Depth beneath simplicity."*

- **DARK MODE ONLY.** No theme toggle, no light mode, ever.
- Deep dark backgrounds (`#0B0F14` / `#111827`), muted gray-blue text, subtle borders.
  No neon glows, no pure black/white, no saturated accents.
- **Animations:** use the custom `<Reveal>` component (`src/components/ui/Reveal.tsx`), an
  IntersectionObserver fade-up — ~14px translate, ~300ms ease-out. No bounce, zoom or rotation.
  Hover lift is `hover:-translate-y-0.5`.
- **Do not add Framer Motion** to new work. It exists in exactly one file, `CommandPalette.tsx`.
- Mobile responsiveness is mandatory on every change.

## 5. Known trap — streaming Suspense

A `<Suspense>` boundary around the async `GitHubActivity` server component shipped a
**permanent loading skeleton to production**: the prerender emitted `$RC("B:0","S:0")` for a
boundary marked `$~` with no matching `B:0`, so the reveal silently no-opped and the real
content stayed in a hidden div. It looked fine in dev.

The component now renders directly, without Suspense. **Do not reintroduce a Suspense boundary
here.** If you add one anywhere else, verify against a production build that the HTML contains
no `id="S:0"` and no `$RC(` calls.

## 6. Machine setup and migration

This repo is worked on from more than one machine, by both agents. Everything the site needs
is committed — content, resume PDF, certificates, config. `git clone` + `npm install` builds.

Full setup detail is in `CLAUDE.md` § *New machine setup*. The one step repeated here because
getting it wrong silently breaks §1 above:

### Git identity — before the first commit on any machine

`user.name` / `user.email` live in **global** git config, not in the repo, so they do not
travel with a clone. Git falls back to a generated default like `user@hostname`, which puts a
second name in the contributors list.

```bash
git config --global user.name "sohan1611"
git config --global user.email "sohanmandal1611@gmail.com"
```

Verify — must print exactly one line, `sohan1611|sohanmandal1611@gmail.com|sohan1611|sohanmandal1611@gmail.com`:

```bash
git log --all --format="%an|%ae|%cn|%ce" | sort -u
```

### Leaving a machine

- [ ] `git status -sb` clean, and `git log origin/main -1` matches local `HEAD` — unpushed
      commits do not travel
- [ ] Cloudflare Workers Builds deploy for that commit is green
- [ ] Nothing to salvage from `.next/`, `.vercel/`, `node_modules/`, `.claude/` — all ignored
      and all regenerate
- [ ] Agent memory is machine-local and does **not** follow the repo. Claude's lives under
      `~/.claude/projects/<project-slug>/memory/`. Copy it only if you want continuity; the
      durable rules are already in `CLAUDE.md` and this file.

### Arriving on a machine

- [ ] Set git identity (above) and run the verify command
- [ ] `git clone` → `npm install` → `npm run lint` → `npm run build`, all clean
- [ ] Nothing to link for deploys — pushing to `main` redeploys the Cloudflare Worker.
- [ ] Re-authenticate each agent's CLI — that auth is machine-local and is not in the repo
- [ ] Confirm both entry docs are picked up: Codex reads `AGENTS.md`, Claude reads `CLAUDE.md`

---

## 7. Work queue

Claude maintains this. Items are **candidates found by reading the code** — each cites
file:line so they can be confirmed before work starts. Confirm, then implement, then tick.

### High value

- [x] **No OpenGraph image.** Done 2026-08-06 — `src/app/opengraph-image.tsx` renders a
      1200×630 card at build time via `next/og`, and `layout.tsx` gained a
      `twitter: { card: "summary_large_image" }` block. Verified against a production build.

- [x] **`prefers-reduced-motion` is not honoured.** Done 2026-08-06. Three places animated
      unconditionally, all now gated: `Reveal.tsx` subscribes to the media query with
      `useSyncExternalStore` and renders content visible with `transition: none` (no
      observer at all in that mode); `scroll-behavior: smooth` moved from Tailwind's
      `scroll-smooth` class on `<html>` into `globals.css` with a reduced-motion override;
      `CommandPalette.tsx` drops its panel scale via Framer's `useReducedMotion`, keeping
      the opacity crossfade. No blanket `!important` motion reset — it would have killed the
      intentional hover lift and could not fix Reveal's `opacity: 0` initial state anyway.

- [x] **Certificate image is 476KB, unoptimised.** Done 2026-08-06. Now served through
      `next/image`; the `eslint-disable` is gone. Intrinsic dimensions (3509×2712) live in
      `portfolio.ts` alongside the file, per §3.

      Two corrections to how this item was originally framed. The `<img>` only ever mounted
      inside the certificate modal, so the weight was never on the initial page load — this
      was a bandwidth-on-open problem, not an LCP one. And **compressing the asset would have
      been the wrong fix**: the Download Certificate link serves the same path, and a
      downloadable certificate should stay full resolution. `next/image` gives an optimized
      derivative for viewing while the original is preserved for download. Measured against a
      production build: 487KB JPEG → 46KB AVIF at 1080w, 34KB at 750w.

### Correctness / robustness

- [x] **Clipboard write has no failure path.** Done 2026-08-06. The handler is now `async`,
      guards `navigator.clipboard?.writeText` (undefined on a non-secure context, where the
      old code threw a TypeError), awaits the write, and drives a three-state
      `idle | copied | failed` button. On failure the address is rendered as selectable text
      in an `aria-live` region, so the user still gets what they came for. The reset timer is
      held in a ref, cleared between clicks and on unmount — the old one leaked.

- [ ] **Repo card descriptions can be clipped.** `GitHubActivity.tsx` uses `line-clamp-2`
      together with a fixed `h-10` on the description paragraph. Longer GitHub descriptions
      are cut without any affordance. Either drop the fixed height or accept the truncation
      deliberately with a `title` attribute.

### Accessibility and security — pass completed 2026-08-06

Both areas had never been examined. They have now been, against a production build.

- [x] **No mobile navigation existed at all.** At 375px the header rendered one usable control
      (the name link); all 7 nav links were `display:none`, there were zero buttons, and the
      only affordance was the text "Press /" — a keyboard hint on a device with no keyboard.
      Replaced with a hamburger drawer: `role="dialog"`, `aria-modal`, accessible name,
      44px targets, focus trap covering the toggle *and* the links, focus restored to the
      toggle on close, Escape / backdrop / link-tap all close, body scroll locked. No Framer
      Motion and no animation — a plain conditional render sidesteps reduced motion entirely.

- [x] **No skip link** — WCAG 2.4.1 Bypass Blocks, Level A. Added as the first element in
      `<body>`, targeting `#main-content` on the `<main>` in `page.tsx`.

- [x] **Footer social links were 20×20** — now 44×44 (WCAG 2.5.8).

- [x] **Navbar had no focus styling whatsoever.** Now uses the same
      `focus-visible:ring-1 focus-visible:ring-ring` idiom as the rest of the codebase.

- [x] **Dead light-mode classes in the Navbar** (`text-slate-900/85 dark:...`) removed, per
      the dark-only rule in §4.

- [x] **No security headers.** `next.config.ts` now sends `X-Content-Type-Options`,
      `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy: frame-ancestors
      'self'` and `Strict-Transport-Security`. Verified served, and `/` stays statically
      prerendered.

- [x] **JSON-LD was injected unescaped.** `layout.tsx` now escapes `<` to `\u003c`, so no
      value reachable from `portfolio.ts` can terminate the `<script>` tag. Not exploitable
      before (all content is owner-authored) — this is hardening.

**Verified clean, so don't re-audit these:** all 27 distinct text styles pass AA contrast
(worst 7.02:1), one `h1` with no skipped levels across 52 headings, every interactive control
has an accessible name, no horizontal overflow at 375px, all 15 `target="_blank"` links carry
`rel="noopener noreferrer"`, no secrets, no `eval`, no user input anywhere. Desktop nav links
are 20px tall but **pass** 2.5.8 via the spacing exception (`gap-6` = 24px between targets) —
do not "fix" them.

### Second audit — completed 2026-08-06

A deeper pass over the components the first audit did not read. All findings were confirmed by
driving a production build, not by reading alone.

- [x] **Neither modal restored focus on close.** Confirmed by measurement: focus a trigger,
      open `ViewResumeButton` or the `Achievements` certificate modal, press Escape, and
      `document.activeElement` became `BODY` — a keyboard user lost their place entirely
      (WCAG 2.4.3). Both now restore focus to the exact element that opened them, on all
      three close paths. `Achievements` captures the trigger via `event.currentTarget`, so
      opening the *second* certificate returns focus to the second button, not the first —
      verified.

- [x] **Label in Name violation** (WCAG 2.5.3, Level A). `ViewResumeButton` hardcoded
      `aria-label="View resume"` while rendering `{label}`. In Contact the visible text is
      "View Full PDF Resume" but the accessible name was "View resume", so voice-control users
      saying what they could see could not activate it. The hardcoded label is gone; the
      visible text now names the button.

- [x] **Both modals now close on backdrop click**, matching the Navbar drawer. Clicking inside
      the panel does not close — verified.

- [x] **Repeated link names gave no way to choose.** The Projects section exposed
      "Source Code" ×4 and "Live Demo" ×3 (WCAG 2.4.4). Now 7 unique names of the form
      "Source Code for Aspirova", each still containing its visible text so 2.5.3 holds.

- [x] **Hero social links were 20×20 with a 16px gap** — under 2.5.8's 24px minimum, and the
      spacing exception did not rescue them. Now 44×44 with focus rings, matching the Footer.

- [x] **Anchor jumps landed section tops behind the fixed header.** `scroll-margin-top` was
      `0px` everywhere against a 65px fixed header. `Section` now carries `scroll-mt-20`;
      sections land 15px clear of the header instead of 65px behind it. Note the headings
      were never actually hidden — section padding absorbed it — so this is polish, not a
      content-loss bug.

- [x] **The 404 inherited the portfolio's title.** Now "Page Not Found | Sohan Mandal" with
      its own description, still returning HTTP 404.

### Open — awaiting the owner's decision

Neither is a defect. Both need a call only the owner can make, so do not "fix" either one
unprompted.

- [x] **The published Aspirova PDF's `FIELD GUIDE / INTERNAL` label — closed by the owner
      2026-09-01, deliberately.** The doc was revised for public release and the new revision is
      live at `public/docs/aspirova-technical-overview.pdf`. The revision removed the registered
      user count from all three places it appeared, dropped the named aggregators from the
      scraping discussion, added the crawler-ethics paragraph (robots policy per source, declared
      user agent with a contact route, paced requests, `Retry-After` honoured), and softened
      "legally clean" to "first-party and structurally stable".

      **The label itself went from 1 occurrence to 17** — the regeneration moved it into the
      running page header, so it now appears on the cover and on every page, where before it was
      cover-only. This was measured and raised before publishing; the owner reviewed it and chose
      to ship anyway. Do not "fix" this by editing the PDF — it is owner-authored content, and the
      decision is recorded. If a future revision drops the header, overwrite the same path.

- [ ] **`--color-ring` is undefined, so the focus-ring colour is inherited by accident.**
      See the note in *Settled decisions* for the measurement detail. `focus-visible:ring-ring`
      generates nothing in all 38 places it is used, and the rings only appear because Tailwind
      v4's `ring-1` falls back to `currentcolor`. They are visible and pass contrast, so this is
      not broken. Defining `--color-ring` in the `@theme` block would make the colour deliberate
      — but it changes the focus appearance on 38 elements at once, which is a design decision.

### Design conventions

- **Section headings go through `src/components/ui/SectionHeading.tsx`.** Do not hand-write
  `<h2>` + `<div className="h-1 w-12 bg-primary rounded mt-2">` again. That pattern had been
  copied into eleven places and no two agreed: four carried `font-display` and seven did not,
  Featured Projects' bar sat flush with no gap, and both Contact headings had no bar at all
  with one at 24px instead of 30px. The font split was invisible until the webfonts started
  working (see below), then became obvious. One component, `align="center"` for the two
  Contact headings, and the pattern can only be written one way.

  The `<h2>`s inside the certificate and resume modals are dialog labels, not section headers
  — they are correctly excluded.

### Settled decisions — do not re-raise

- **Full Content-Security-Policy: deliberately not implemented.** Decided by the owner
  2026-08-06. Only `frame-ancestors 'self'` is set, and that is the intended end state.

  A real `script-src` needs a nonce for Next's inline bootstrap and for the JSON-LD block.
  Supplying a nonce requires middleware, and middleware makes the route dynamic — `/` is
  a static export (§3), and middleware cannot run there at all. That is a concrete cost for
  no concrete gain here: the site has no user input, no auth, no forms and no third-party
  scripts, so the injection surface a `script-src` defends is empty. `frame-ancestors`
  already covers the clickjacking case that does apply.

  Revisit only if the site gains a backend, accepts user input, or loads third-party scripts.
  Until one of those is true, do not propose this again.

- **Two arsenal marks deliberately come from outside `react-icons/si`. Do not "consolidate".**
  `Java` uses `BiLogoJava` from `react-icons/bi`, because Simple Icons does not carry Oracle's
  Java mark at all — it is a protected trademark they do not distribute — and `SiOpenjdk` is
  the Duke mascot, not the coffee cup everyone recognises. `BiLogoJava` was chosen over
  `FaJava` specifically for its 24×24 viewBox: Font Awesome's is 384×512 and would render ~10.5px
  wide inside the 14px box, visibly narrower than every neighbour. `Neon` uses the locally
  inlined `SiNeonLocal`, see below.

  Redis renders its **2024 rebrand mark** (the script "R", `#FF4438`), not the old stacked
  cubes. That is current and correct — confirmed by the owner 2026-08-09. Do not revert it.

- **Brand colour on the Technical Arsenal marks is a deliberate, scoped exception to §4.**
  Chosen by the owner 2026-08-09. Marks are muted at rest and take their brand colour only on
  `group-hover`, via a `--brand` custom property set per chip in `Skills.tsx` and consumed by
  `group-hover:text-[var(--brand)]`.

  Two things not to "simplify": (1) the colour **must** come through a CSS custom property —
  interpolating the hex into a class name (`group-hover:text-[${hex}]`) produces classes
  Tailwind's static scanner never sees, so the colours would silently never render. (2) Ten
  brands are black or near-black (Vercel, Next.js, Render, Resend, GitHub, Railway, Java,
  Express, Prisma, OpenAI — all under 1.6:1 against `#0B0F14`) and are deliberately mapped to
  `var(--foreground)` instead. That is not a fudge: each of those ships a white mark as its
  official dark-background variant. Do not "restore" their real hex; they would vanish.

- **`focus-visible:ring-ring` resolves to nothing. The rings still work — by accident.**
  `--color-ring` is not defined in the `@theme` block in `globals.css`, so `ring-ring` generates
  no declaration. Measured: `--tw-ring-color` computes to empty and Tailwind v4's `ring-1` falls
  back to `currentcolor`, so all 38 usages paint a 1px ring in the element's own text colour.

  Two traps when checking this. `.focus()` from a script does **not** match `:focus-visible`, so
  programmatic focus reports no ring on elements that have one. And every element carrying
  `transition-all` reports an all-transparent `box-shadow` when read from a driven browser — the
  transition never advances without paint frames. Set `el.style.transition = 'none'` before
  reading, or you will conclude the ring is missing when it is not.

  If the ring colour should be deliberate rather than inherited, define `--color-ring` — but that
  changes the focus colour on all 38 elements at once, so it is a design decision, not a fix.

- **`react-icons` is pinned to exactly `5.6.0`. Do not bump it without checking `SiOpenai`.**
  The Technical Arsenal chips take their brand marks from `react-icons/si` (Simple Icons).
  **`5.7.0` removes `SiOpenai`** — Simple Icons drops marks on trademark request — and the
  build fails outright with `Export SiOpenai doesn't exist in target module`. That same release
  adds `SiNeon`, so the two are mutually exclusive: 5.6.0 gives OpenAI (used by the "OpenAI
  API" and "OpenAI Codex" chips) and no Neon; 5.7.0 gives Neon and no OpenAI. Tried the bump
  2026-08-09, broke the build, reverted. The version is pinned without a caret precisely so
  `npm install` cannot pull 5.7.0 silently.

  **Neon does not need the bump.** Its Simple Icons artwork is a single 85-character path,
  inlined in `Skills.tsx` as `SiNeonLocal` and typed `IconType` so it drops into the same map.
  Same trick works for any future brand react-icons lacks — copy the path from `simple-icons`,
  keep `fill="currentColor"`, do not hardcode the brand colour.

- **`PdfViewerButton`'s `icon` prop is a `ReactNode`, not a component type. Do not "improve" it.**
  It looks like it should be `React.ComponentType`, and that is how it was first written — the
  home page was fine, because `Projects.tsx` is `"use client"`. But `/projects/[slug]/page.tsx`
  is a **server** component, and a function cannot cross the server/client boundary. The build
  failed at prerender with *"Functions cannot be passed directly to Client Components"*, on
  `/projects/aspirova` only. Call sites pass the rendered element,
  `icon={<FileText className="mr-2 h-4 w-4" />}`. Same rule applies to any future prop on a
  `"use client"` component that a server component might pass.

- **The 404 serves two `robots` meta tags on purpose. Do not "tidy" it.** Next emits its own
  `<meta name="robots" content="noindex"/>` for the not-found route, and `not-found.tsx` also
  sets `robots: { index: false, follow: true }`, so the HTML carries two tags that both say
  noindex. Removing the explicit key looks like a cleanup and is actively harmful: the route
  then **inherits** `robots: { index: true, follow: true }` from the root layout, and the 404
  ends up serving `noindex` and `index, follow` together. Tried it 2026-08-06, measured the
  contradiction, reverted. Two agreeing tags beat two contradicting ones.

- [x] **Three high-severity npm advisories.** Done 2026-08-06. `next` and `eslint-config-next`
      moved 16.2.7 → 16.3.0 together (they version in lockstep); `package.json` changed those
      two pins and nothing else. postcss is now 8.5.23 deduped and sharp 0.35.3.

      Two further advisories then appeared that the original report had hidden: it was run as
      `npm audit --production`, so dev-only findings never showed. `brace-expansion` (under
      typescript-eslint's minimatch) and `js-yaml` (under eslintrc) are DoS issues in lint
      tooling with no runtime exposure — cleared with a plain `npm audit fix`, which touched
      3 dev packages. **`npm audit` now reports 0, and `npm audit --omit=dev` reports 0.**

      Verified against a production build after the bump: lint silent, build green, `/` still
      statically prerendered at 1h; no `$RC(` or `id="S:0"` in the HTML and GitHubActivity
      still renders server-side (§5 trap has not resurfaced); security headers still served;
      image optimizer byte-identical at 46,554 B AVIF; OG image byte-identical at 38,263 B;
      mobile drawer, skip link, clipboard failure path and repo descriptions all still
      behave, with zero uncaught errors.

      Note for next time: audit with `npm audit` (everything) and `npm audit --omit=dev`
      (what actually ships). The `--production` flag alone understates the picture.

### Correctness / robustness (cont.)

- [x] **Repo card descriptions can be clipped.** Done 2026-08-06 — and measuring first
      inverted the item's framing. It read as "longer descriptions get cut". In fact, at
      1280px (518px cards) **nothing** was truncated: all four descriptions occupied exactly
      two lines. At 375px **all four** were, showing 40px of 60–80px, so a third to a half of
      every description was hidden on the viewport most visitors use.

      So it was a mobile-only problem, and the `title` option the item suggested does nothing
      there — phones have no hover. The clamp and fixed height are now `md:`-only
      (`line-clamp-none h-auto md:line-clamp-2 md:h-10`), which costs nothing on mobile since
      that grid is single-column. `title` still added for the desktop case a longer future
      description would hit. Verified: 375px shows every description in full; 1280px keeps
      40px boxes, 166px cards and aligned footers in both rows.

### Housekeeping

- [x] **Stray lockfile breaks workspace-root inference.** Stale — this described a
      `package-lock.json` at `C:\Users\KIIT\` on a previous machine. Verified 2026-08-06 on
      the current machine: nothing above the project root, and the build emits no
      root-inference warning. Re-check if the warning ever reappears elsewhere.
