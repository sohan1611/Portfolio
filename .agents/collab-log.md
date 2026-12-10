# Collab log — Claude (architect) × Codex (engineer)

Shared brief for the repo owner. One entry per delegation round, chronological, newest at the
bottom. Gists only — no transcripts, never any secrets.

## 2026-08-06 — Work order 1 (Claude → Codex): OpenGraph share image

- Task: add `src/app/opengraph-image.tsx` via the Next `ImageResponse` file convention, plus a
  `twitter: { card: "summary_large_image" }` block in `layout.tsx`. Copy sourced from
  `portfolioData`, dark palette per AGENTS.md §4, no new dependencies, no network font fetch.
- Codex: wrote the image component; skipped the `layout.tsx` edit, reporting its sandbox
  blocked it. Sandbox cannot launch processes, so it ran neither lint nor build.
- Review: corrections sent — (1) the skip reason was wrong, reading files is not blocked, do
  the edit; (2) focus line was interests-only, add the degree since the card is aimed at
  recruiters; (3) drop the full-bleed outer border, social platforms crop and round the card.
- Round 2: all three landed. Verified by Claude — `npm run lint` silent, `npm run build` green
  with `/opengraph-image` in the route list, image rendered against `npx next start` and
  inspected, `og:*` and `twitter:*` tags confirmed in the production HTML with absolute
  `https://sohan16.com` URLs. Committed as `907f3e2`.

## 2026-08-06 — Work order 2 (Claude → Codex): honour prefers-reduced-motion

- Task: gate all three unconditional animations — `Reveal.tsx`, `scroll-behavior: smooth` on
  `<html>`, and the CommandPalette panel scale. Scope widened beyond the original queue item,
  which named only `Reveal.tsx`; honouring the setting in one of three places is not honouring
  it. Explicitly ruled out a blanket `!important` motion reset.
- Codex: all four files edited as specced. Sandbox still cannot launch processes, so it ran
  neither lint nor build.
- Review: `npm run lint` failed — `react-hooks/set-state-in-effect` on the `useState` +
  `useEffect` mirror of the media query. Correction sent: a media query is an external store,
  so use `useSyncExternalStore` with module-scope subscribe/snapshot functions and a
  `false` server snapshot.
- Round 2: landed. Verified by Claude — lint silent, build green, page loads with no console
  or hydration errors, production CSS bundle contains both `scroll-behavior:smooth` and the
  `prefers-reduced-motion:reduce` override.
- Caveat: the Reveal fade itself could not be exercised in-session. The browser pane was not
  compositing, so IntersectionObserver delivered zero callbacks (confirmed directly) and no
  Reveal ever transitioned. That path is code-reviewed, not runtime-verified — worth a manual
  look with the OS setting toggled.

## 2026-08-06 — Deploy

Both work orders pushed to `main` as `907f3e2` and `b277adb`. Vercel production deploy
`dpl_DVwyJNG` READY. Verified on https://sohan16.com — `og:image` and `twitter:image` resolve
to a 200 `image/png`, `twitter:card` is `summary_large_image`, and the shipped CSS contains the
`prefers-reduced-motion:reduce` override.

## 2026-08-06 — Work order 3 (Claude → Codex): certificate image through next/image

- Task: replace the raw `<img>` in the certificate modal with `next/image` and drop the
  `@next/next/no-img-element` disable, with intrinsic dimensions added to `portfolio.ts`.
  The spec explicitly ruled out compressing the source JPEG: the Download Certificate link
  serves the same path, so the original must stay full resolution.
- Codex: round 1 applied **nothing** — it assumed the interface contained
  `certificateFile?: string`, tried to anchor a patch on that line, and failed. The real
  declaration is `certificateFile: string | null`, and the work order had never quoted it.
- Review: correction sent quoting all four regions verbatim, with the instruction to read the
  file rather than guess at its contents.
- Round 2: landed exactly as specced. Verified by Claude — lint silent, build green, modal
  opens and renders through `/_next/image` with `loading="lazy"` and the full srcset ladder
  (640w–3840w) capped by `sizes` at 1024px. Measured off a production build: 487,381 B JPEG →
  46,554 B AVIF at 1080w, 33,695 B at 750w, 60,874 B WebP fallback. Download link still
  returns the original 487,381 B JPEG.
- Deployed as `365ed9d`, Vercel `dpl_AXabMRP` READY. Confirmed on https://sohan16.com:
  487,381 B JPEG → 42,758 B AVIF at 1080w, 25,792 B at 750w, 60,874 B WebP fallback.
- Note for future verification: polling the live domain in a tight `curl` loop tripped Vercel's
  bot mitigation (`X-Vercel-Mitigated: challenge`, HTTP 403 to that client). Real browsers were
  unaffected and no project setting was changed. Measure production through the browser, or
  poll the Vercel deployments API instead of hammering the domain.

## 2026-08-06 — Work order 4 (Claude → Codex): clipboard failure path

- Task: stop `Contact.tsx` claiming "Copied!" when the write never happened. Async handler,
  optional-chaining guard for the non-secure-context case, three-state button, and — because
  the point of the button is that someone walks away with the address — show the email as
  selectable text in an `aria-live` region when it fails. Every region quoted verbatim in the
  spec after last round's anchoring failure.
- Codex: landed in one round, matching the spec.
- Review: one cosmetic fix applied directly by Claude rather than spending a round trip — the
  failure paragraph had no bottom margin, leaving the social links cramped against it
  (`mb-6` added). Verified — lint silent, build green, and all three paths exercised in a
  production build: resolved write shows "Copied!" and writes the right address with no
  fallback; a rejected promise and a wholly undefined `navigator.clipboard` both show
  "Copy failed" plus the selectable address, with zero uncaught errors.

## 2026-08-06 — Accessibility and security pass (Claude audit → work orders 5 and 6)

- Audit by Claude against a production build, not by reading alone. Headline finding: at 375px
  the header exposed one usable control and no navigation at all — 7 links `display:none`,
  zero buttons, and "Press /" as the only hint. Also no skip link (WCAG 2.4.1, Level A), the
  command palette missing dialog semantics, 20×20 footer targets, and no focus styling in the
  Navbar. Security: no headers at all, and JSON-LD injected via `dangerouslySetInnerHTML`
  without escaping `<`.
- Owner chose a hamburger drawer over reusing the command palette for mobile nav.
- **WO5 (Claude → Codex):** drawer + skip link + focus styles + 44px footer targets +
  light-mode class removal. Codex landed it in one round. Review found one real defect: the
  focus trap collected focusables from the drawer only, so the visible "Close menu" button sat
  outside the cycle and was unreachable by keyboard (Escape still worked). Correction sent;
  round 2 fixed it.
- **WO6 (Claude → Codex):** security headers + JSON-LD escaping. One round, exactly as specced.
- Verified by Claude: lint silent, build green, `/` still statically prerendered with the 1h
  revalidate. At 375px — toggle 44×44, `role="dialog"` + `aria-modal` + accessible name, 7
  links ≥44px, focus into the drawer on open, Escape and backdrop both close and restore focus,
  scroll locks and unlocks, and after the fix Tab from the last link wraps to the toggle. At
  1280px the inline nav is back and the toggle is gone. Skip link is the first focusable and
  its target resolves. All five headers served; the same-origin resume PDF iframe still loads
  under `frame-ancestors 'self'`.
- Two verification notes worth keeping. First, checking the live JSON-LD only proved the
  current data is clean — it contains no `<` at all — so the escape was proven separately
  against a hostile `</script><img onerror=...>` payload: `</script>` gone, no raw `<`, value
  round-trips identically. Second, that test initially reported a false failure because shell
  quoting mangled the replacement string; running it from a file gave the true result. Prefer
  a file over `node -e` for anything containing backslashes.
- Deferred by decision, recorded in AGENTS.md: full CSP (needs a nonce → middleware → dynamic
  route) and the three npm advisories (owner does dependency bumps by hand).
- Deployed as `c396132`, Vercel `dpl_Afwkvcx` READY. Re-verified on https://sohan16.com at
  375px: toggle 44×44, drawer has dialog semantics and all 7 links, focus enters on open, Tab
  from the last link wraps to the toggle, Escape closes and restores focus, scroll unlocks.
  All five security headers served, `x-powered-by` absent.
- Optional hardening noted, not a defect: with the drawer open the background is still present
  in the accessibility tree. `aria-modal="true"` is set and the focus trap holds, which is the
  standard approach; adding `inert` to the background would be belt-and-braces for AT that
  ignores `aria-modal`.
- Also checked and cleared: the Hero's GitHub/LinkedIn links look unnamed in some tooling
  output but carry `<span class="sr-only">` labels. Not a finding.

## 2026-08-06 — Work order 7 (Claude → Codex): repo card descriptions

- Measured before speccing, which inverted the queue item's framing. It assumed longer
  descriptions get cut; in reality desktop truncated *nothing* (all four fit two lines in
  518px cards) while mobile truncated *everything* (40px shown of 60–80px). A mobile-only
  problem, and the `title` fix the item proposed is inert on a device with no hover.
- Task: make the clamp and fixed height `md:`-only so mobile shows full text and the desktop
  two-line grid alignment is preserved; add `title` for the desktop case; lift the
  `repo.description || "No description provided."` fallback into one const so the title and
  the body cannot drift.
- Codex: first run under GPT-5.6-Sol at `ultra`. Landed in one round, exactly as specced.
- Review: lint silent, build green, `/` still static. At 375px all four descriptions render
  in full (clientHeight === scrollHeight) and every `title` matches its rendered text exactly.
  At 1280px descriptions are still 40px two-line boxes, cards all 166px, and footers align in
  both grid rows.

## 2026-08-06 — next 16.2.7 → 16.3.0 (Claude, direct)

Not delegated: this is entirely install-and-verify, and Codex cannot spawn processes on this
machine. Done by hand per §1 — no bot, no automation.

- `next` and `eslint-config-next` bumped together to 16.3.0. package.json changed those two
  pins only; lockfile churn was 251/228 lines with no major version moves.
- Cleared the 3 original advisories (postcss ×3 → 8.5.23 deduped, sharp → 0.35.3). Two
  dev-only ones then surfaced that the earlier `--production` audit had hidden
  (`brace-expansion`, `js-yaml`); a plain `npm audit fix` cleared those, 3 dev packages
  changed. Both `npm audit` and `npm audit --omit=dev` now report 0.
- Regression pass against a production build: lint silent, build green, `/` static at 1h;
  §5 Suspense trap has NOT resurfaced (no `$RC(`, no `id="S:0"`, GitHubActivity server-side);
  headers intact; optimizer and OG image byte-identical to pre-upgrade (46,554 B / 38,263 B);
  drawer, skip link, clipboard failure path and repo descriptions all still behave; zero
  uncaught errors.

## 2026-08-06 — Work orders 8 & 9 (Claude → Codex): second audit

Codex switched to GPT-5.6-Terra at `ultra` for both.

- Audit first, by Claude, over the components the first pass never read — driving a production
  build rather than reading alone. Four confirmed defects: neither modal restored focus on
  close (activeElement became BODY), a Label-in-Name violation on `ViewResumeButton`, seven
  Projects links exposing only "Source Code"/"Live Demo", and 20×20 Hero social targets with a
  16px gap.
- One hypothesis was **wrong and dropped**: anchor jumps do put section tops behind the 65px
  fixed header, but section padding means headings still clear it (~46px desktop, 13px
  mobile). Recorded as polish, not the content-loss bug it looked like. Worth noting that
  reading alone would have shipped it as a defect.
- WO8 (modal focus + Label in Name) and WO9 (link names, targets, `scroll-mt-20`, 404 title):
  both landed in one round each.
- **Claude's error, two rounds to unwind.** WO9's 404 metadata produced two robots meta tags,
  so a correction was sent to drop the explicit `robots` key. That was wrong: without it the
  route inherits `index: true` from the root layout, and the served 404 then carried
  `noindex` and `index, follow` together — worse than the duplicate. Measured, reverted, and
  written into AGENTS.md as a trap so it is not "tidied" again.
- Verified after: lint silent, build green, `/` static; focus restored on all three close
  paths for both modals including from the second certificate trigger; 7 unique project link
  names all containing their visible text; Hero socials 44×44; `scroll-margin-top` 80px;
  404 returns HTTP 404 with consistent noindex and the homepage still `index, follow`; drawer,
  skip link, clipboard and repo descriptions all unregressed; zero unnamed controls; zero
  uncaught errors.

## 2026-08-09 — Work orders 10 & 11 (Claude → Codex): Technical Arsenal

- WO10, content: added Neon / Render / Cloudflare, removed Antigravity from `tools` and
  `aiDev`, added "Claude Code" and "OpenAI Codex" (full product names — bare "Claude" and
  "Codex" are ambiguous on a recruiter-facing page), and moved "Resend" out of the "AI & APIs"
  card into "Authentication & Integrations", where an email API belongs. Upstash and Resend
  were already present — checked before adding rather than duplicating.
- WO11, presentation: brand marks beside each chip via `react-icons/si`, already a dependency.
  No new package, no downloaded assets, no external URL — the CSP requires self-contained.
  Monochrome inheriting `currentColor` rather than brand colours, which §4 rules out. Map
  lives in `Skills.tsx` (presentation), keyed off the strings in `portfolio.ts` (content).
  31 of 49 chips get a mark; the other 18 are concepts and degrade to text-only by design.
- **Claude's error: a dependency bump that broke the build.** `SiNeon` does not exist in
  `react-icons@5.6.0`, so I bumped to 5.7.0 to get it. The build then failed with
  `Export SiOpenai doesn't exist` — 5.7.0 *removes* the OpenAI mark. The two are mutually
  exclusive from this source. Reverted to 5.6.0 and pinned it exactly; Neon stays text-only.
  Recorded in AGENTS.md so the bump is not retried.
- **Also caught: a bad verification command of mine.** I checked the build with
  `grep -E "Compiled successfully|Error" && echo BUILD OK`, which printed "BUILD OK" on a
  *failing* build because grep matched the word "Error". Check the exit code, not grep output.
- New Codex constraint: `codex exec resume` fails on sessions run at `ultra`
  (`direct app-server input is not allowed for multi-agent v2 sub-agents`) because ultra's
  automatic task delegation makes them multi-agent. Corrections must be self-contained fresh
  `codex exec` runs, not resumes.
- Follow-up (WO12): Neon got its mark after all, without the dependency bump. Its Simple Icons
  artwork is a single 85-character path, so it is inlined in `Skills.tsx` as `SiNeonLocal`
  typed `IconType`. Claude reached for a version bump first and only considered embedding the
  path when challenged — worth remembering as the cheaper move for any brand react-icons lacks.
- Verified: lint silent, build exit 0, `/` static. 49 chips, 32 with marks, icons 14×14
  inheriting the chip colour and `aria-hidden` so nothing is announced twice; both OpenAI
  chips have marks; Neon and pgvector text-only; `grep Antigravity src/` returns nothing.

## 2026-08-09 — Work order 13 (Claude → Codex): brand colour on hover

- Owner asked why the marks were monochrome. The answer had a hard component, not just taste:
  measured against `#0B0F14`, ten brand colours fall below 1.6:1 contrast — Vercel, Next.js,
  Render, Resend (#000000), Railway (#0B0D0E), GitHub (#181717), Java, Express, Prisma, and
  OpenAI. Straight brand colours would have made a third of the marks invisible.
- Owner chose: monochrome at rest, brand colour on hover. The ten dark brands map to
  `var(--foreground)`, which is what those companies themselves ship as their dark-background
  variant.
- Implemented as a `--brand` custom property per chip plus `group-hover:text-[var(--brand)]`.
  The spec explicitly forbade interpolating the hex into the class name — Tailwind scans
  statically and would have generated nothing, failing silently with no error anywhere.
- Verified on a production build: Tailwind emitted
  `.group-hover\:text-\[var\(--brand\)\]:is(:where(.group):hover *) { color: var(--brand) }`
  inside `@media (hover: hover)`, so touch devices get no stuck colour. All 32 marks share one
  colour at rest (the muted tone); `--brand` resolves to `#F38020` on Cloudflare, `#34D59A` on
  Neon, `#D97757` on Claude Code, `#dae2fd` on Vercel/GitHub/OpenAI Codex; SQL and pgvector
  carry no `--brand` at all. Lint silent, build exit 0.

## 2026-08-30 — Work order 28 (Claude → Codex): Aspirova technical overview PDF

- Owner supplied a 17-page field guide for Aspirova and asked for a view/download option on the
  project. Read the whole PDF before committing it — no credentials, no connection strings, no
  third-party personal data. Public hostnames only.
- Spec deliberately forbade a second modal. The resume viewer already had a focus trap, focus
  restore, backdrop close and a scroll lock, all fixed and verified in the accessibility audit;
  a copy would have been a third implementation to keep in sync. Codex extracted it into
  `PdfViewerButton` and reduced `ViewResumeButton` to a wrapper, preserving its two call sites
  and its audited accessible names byte for byte.
- Claude's spec error: it typed the `icon` prop as `React.ComponentType`. That builds on the
  home page and fails at prerender on the project detail page, which is a server component.
  Fixed by passing the element instead. Recorded in AGENTS.md so it is not reintroduced.
- Codex output also carried a stray `export default` (this codebase is named exports) and a
  props-spread to conditionally set `aria-label`, where React already drops `undefined`
  attributes. Both simplified.
- Verified against a production build, not dev: lint silent, build exit 0, all four project
  pages still SSG and `/` still 1h. PDF served `application/pdf`, 46,054 bytes, byte count
  matching source. Exactly one control on the home page and one on `/projects/aspirova`; the
  other three projects unchanged. Dialog has `role="dialog"`, `aria-modal`, a `useId` heading
  id, scroll lock, and Escape restores focus to the trigger. At 375px the row wraps with 24px
  gaps in both axes, so the 20px targets keep the same 2.5.8 spacing exception as their
  siblings.

## 2026-08-30 — Work order 29 (Claude → Codex): five audit findings

Found by auditing the live site, not by reading. All five fixed in one order.

- **Project pages were undiscoverable.** Measured on production: exactly 4 links pointed at
  `/projects/*` and all 4 were card titles, rendering with `text-decoration: none` and the same
  colour as a non-link heading. A `View Details` link now leads each card footer. Home page now
  carries 8 project links.
- **The 1h ISR window was never declared on the route.** It came entirely from GitHubActivity's
  fetch options. `page.tsx` now declares it. Recorded in AGENTS.md §3 — this is the same coupling
  that cost Aspirova eleven days (Case 1 of the technical docs published earlier today).
- **Project pages had no structured data of their own**, only the inherited site graph. Each now
  emits a `SoftwareSourceCode` node whose author `@id` matches layout's Person, so the graphs
  merge. `targetProduct` appears only where `liveUrl` exists — verified absent on SentinelIQ.
- **Eight anchors lacked the shared focus idiom** (4 in GitHubActivity, 2 in Projects, 2 on the
  detail page) and fell back to the browser default. Claude's first grep found only one of the
  four in GitHubActivity; the scope was corrected before speccing.
- **`sitemap.ts` stamped `new Date()`** on all five URLs at build time, claiming every page
  changed on every deploy. Dropped — a lastmod crawlers learn to distrust is worse than none.

Verification note worth keeping: while checking the focus rings Claude nearly reported a
site-wide "no focus indicator" bug. Two measurement traps produced it — programmatic `.focus()`
does not match `:focus-visible`, and `transition-all` elements read as all-transparent
`box-shadow` in a driven browser. Disabling the transition showed the real value,
`rgb(194, 198, 214) 0 0 0 1px`. Both traps are now written up in AGENTS.md.

## 2026-09-18 — Work order 30 (Claude → Codex): CogniFlow, the first team project

- Owner asked for CogniFlow as a collaborative project by Team BloodCoded, with a deployed app,
  a Streamlit demo and a GitHub link. Claude sourced every line of card copy from the project's
  own README (local checkout at D:\Downloads\BloodCoded) and repo description rather than
  inventing it; the spec quoted it verbatim. The measured claim ("19% fewer attempts to mastery
  across 80 simulated students") is the README's ablation result and keeps "simulated".
- Checked all three links in a real browser before speccing. GitHub is public. The Vercel app
  lands on a sign-in page (email, Google, create account); the Streamlit app is public and opens
  straight into the demo — curl's /-/login bounce there was only Streamlit Cloud's cookie
  handshake, not a login wall.
- Two data-model additions, both sparse (CogniFlow only): `team` and
  `additionalLinks: { label, url }[]`, labels kept in data per section 3.
- Structured data had to change, not just the card: every project page named the owner as sole
  `author`, which would be false for a team project. Team projects now emit the team as an
  `Organization` author with the owner as `contributor` (same Person @id, still merges with the
  layout graph). Verified the four solo projects are byte-for-byte unchanged in that respect.
- Codex split two long strings onto their own lines unlike every neighbouring project; Claude
  normalised them. Verified on a production build: six sitemap URLs, /projects/cogniflow and
  its OG image prerendered, the other four cards unchanged (12px title margin, same footers),
  palette search for "BloodCoded" returns CogniFlow, no overflow at 375px.


## 2026-12-05 — Work order 31 (Claude → Codex): UI/UX audit, structural phases A–C

- Task: implement the owner's UI/UX audit (Sohan16_Portfolio_UI_UX_Audit.pdf). Split `status` into
  `maturity` + `demo` availability; project-first home (hero, 4 selected cards, credentials strip,
  contact CTA); new static routes /projects (filterable catalogue, query-string state via
  history.replaceState, not useSearchParams), /about, /credentials, /resume, /contact; case-study
  breadcrumb, summary panel, anchors, filter-preserving back link, next project; persistent header
  with visible Search + Ctrl/Cmd+K; combobox palette with Pages/Projects/Credentials/Skills/Actions;
  legacy /#hash redirects; footer nav; sitemap. Out of scope by project rule: theme toggle / light
  palette (dark only), removing Reveal. No invented facts; every summary/proof line came from
  existing copy, and SentinelIQ lost "institutional-grade".
- Codex: implemented all of it; Windows denied writes under src/app/projects/, so those 4 files
  came back as a patch, which Claude applied unchanged.
- Review: verified pass. Lint silent, build green, every route static, one h1 + unique title per page,
  no S:0/$RC markers. Driven in a browser on the exported build: palette (Ctrl+K, ranking, arrows,
  Enter), filters + URL + empty state + sessionStorage back link, #skills -> /about/#skills,
  #resume -> /resume/, no overflow at 375px on all routes.

## 2026-12-05 — Work order 32 (Claude → Codex): Slate & Copper redesign (owner's Revision 02)

- Task: implement Sohan16_Slate_Copper_Revised_Design.pdf over WO31's data model. Palette D
  (#121518 canvas, copper #D2A38B links / #A96A49 marks), Lato + JetBrains Mono, persistent 246px
  sidebar + mobile drawer, right "On this page" rail with scroll-spy, new /now/ and /publications/
  (honest empty state), /credentials/ renamed /certifications/ with a public/_redirects 301,
  list/gallery project catalogue with underline tabs + search in the URL, case-study system-design
  diagrams derived from existing copy, restyled palette and certificate viewer. Owner asked mid-task
  for the sidebar mark to be the favicon's "SM" (SiteLogo mirrors icon.tsx). Every placeholder or
  instruction string in the mock-up was banned from the output and replaced with real data.
  CLAUDE.md and AGENTS.md design sections rewritten for the owner-chosen palette.
- Codex: implemented it; 7 files under src/app/projects/** and src/components/ui came back as a
  patch again (Windows write denial), applied unchanged. It dropped the focus-ring measurement
  traps from AGENTS.md; Claude restored them.
- Review: verified pass. Lint silent, build green, all routes static, one h1 + unique title each,
  no S:0/$RC markers, grep of out/ for the banned mock-up strings empty. Driven in a browser:
  active nav per route, list/gallery + tab + search persist in the URL, back link keeps filters,
  scroll-spy rail, certificate viewer variants + Escape focus restore, Ctrl+K palette groups incl.
  "No matching publications", no overflow at 375px on all ten pages, mobile header + drawer.
  react-icons is now unused (left in package.json for the owner to decide).

## 2026-12-05 16:10 — Work order 33 (Claude → Codex)
- Task: welcome intro overlay for the owner's handwritten "Welcome aboard → Sohan Mandal" clip.
  Claude first enhanced the source (nlmeans denoise, libplacebo EWA-Lanczos upscale + deband, CAS
  sharpen) and cut the placeholder-homepage tail at frame 96, giving public/intro/ welcome.webm
  (AV1 10-bit, 147 KB), welcome.mp4 (H.264, 550 KB) and a WebP poster. Codex: play once on "/"
  with no hash, JS on, reduced motion off; cover from first paint via the inline head script;
  Skip button + Escape; 2.5 s startup / 7 s hard-cap fallbacks; inert background; palette
  shortcuts suppressed while it plays.
- Codex: implemented it directly, no patch needed. Noted that with storage blocked the intro may
  replay after a reload.
- Review: verified pass. Lint silent, build green, all routes static, no S:0/$RC markers, no
  overlay markup in the static HTML. In a browser: fresh visit plays to the signature and fades
  into home, seen flag set, focus on #main-content, scroll restored, reload does not replay; Skip
  and Escape both end it in ~280 ms; /projects/aspirova/ and /#skills never show it; Ctrl+K and
  "/" ignored during the intro (control: palette opens normally afterwards). At 375x812 the
  letterbox bars (#111111) were visibly cooler than the clip's edges, so the 16:9 frame showed.

## 2026-12-05 16:20 — Work order 33b (Claude → Codex)
- Task: change the cover/letterbox colour to #14130F, the clip's measured edge colour
  (sampled from frames 0, 40 and the poster), and note it in AGENTS.md.
- Codex: changed both intro backgrounds in globals.css and added the sentence to AGENTS.md.
- Review: verified pass. Lint silent, build green, no S:0/$RC markers; computed cover colour
  rgb(20,19,15); at 375x812 the letterbox now blends into the clip, no horizontal overflow.

## 2026-12-07 20:40 — Work order: visual enhancement report (Claude → Codex)
- Task: implement the code-side items of Sohan16_Visual_Enhancement_Report.pdf — real screenshot
  covers + lightbox, Results section (OptiVoyage WAPE bars; stats for NetCoop, Aspirova,
  CogniFlow, Agamani, restating existing copy only), architecture arrowheads, real PDF previews for
  every certificate + image zoom, contact icons, real resume preview, smooth link underlines.
  Claude rendered the PDF previews (scripts/render-pdf-previews.py) since Codex can't run processes.
- Codex: done in 15 files; could not write src/app/projects/[slug]/page.tsx (EPERM on the bracketed
  path) and left a patch instead.
- Review: Claude applied the patch (single-lined one class string) and fixed one spec gap directly
  (odd last stat left an empty cell on the 2-column mobile grid). Lint silent, build green, no
  S:0/$RC markers; checked lightbox focus return, arrows desktop+mobile, stats at 375px, cert zoom/pan,
  resume, contact, gallery. Unrelated concurrent publications edits left untouched.

## 2026-12-07 20:16 — Work order 34 (Claude → Codex)
- Task: list the team research paper on /publications/. Claude copied it to
  public/papers/pedestrian-aware-traffic-signal-control-ml-fpga.pdf and fixed its leftover
  template title/author metadata. Codex added optional authors/venue to Publication, the entry,
  the byline (owner bold), a Read paper (PDF) action, author search (page and Ctrl+K), and the
  reworded Now copy.
- Codex: changed portfolio.ts, PublicationsLibrary.tsx, CommandPalette.tsx; lint passed, build
  ran on cached fonts.
- Review: verified pass. Lint silent, build green, PDF served as application/pdf; searching
  "Swapneel" finds the paper and a non-matching term shows the empty state; 375px has no
  overflow. The working tree also held the Visual enhancement session's uncommitted edits, so
  only the paper changes were committed.

## 2026-12-08 — Work order 35 (Claude → Codex)
- Task: replace the generic 4-box System design with a real architecture, Aspirova first.
  Claude derived it from the Aspirova repo (docs 02-04, decision log, crawler/pipeline/cache code)
  and its build sessions. New SystemDesign type (layers, flows, decisions, dormant nodes),
  ui/SystemDesign.tsx renderer, page wiring with the legacy figure kept as fallback.
- Codex: wrote portfolio.ts and SystemDesign.tsx; EPERM on page.tsx and .agents, left a patch.
- Review: Claude applied the patch and moved the auto-fit node grid from lg to xl (avoids 3+1
  orphans). Lint silent, build green, no S:0/$RC; checked desktop and 375px (no overflow);
  NetCoop still renders the legacy figure.

## 2026-12-08 — Work order 36 (Claude → Codex)
- Task: NetCoop AI systemDesign (data only), derived from the TechZephyr repo README, PLAN,
  orchestrator/state code and vercel.json: normalizer → three parallel analysis agents →
  correlator/reporter over the validating bus, confidence formula, degraded-run path.
- Codex: replaced NetCoop's architecture array with the block verbatim.
- Review: verified pass. Lint silent, build green, decisions present in the export, 375px no overflow.

## 2026-12-08 — Work order 37 (Claude → Codex)
- Task: CogniFlow systemDesign (data only) from the BloodCoded repo ARCHITECTURE.md, ABLATION.md
  and provider code: LangGraph graph, guard over LLM proposals, BKT student model, fault taxonomy.
  Also reworded the shared caption to fit layered (not strictly data-flow) diagrams.
- Codex: both edits made verbatim.
- Review: verified pass. Lint silent, build green, content in the export.

## 2026-12-08 — Work order 38 (Claude → Codex)
- Task: OptiVoyage systemDesign (data only) from the CodeSageX repo README, ADR 0001, deploy.md and
  render.yaml: engine-first package, Market Twin, calibrated quantile forecasts, CVaR MILP + greedy
  allocator, job queue on a free instance, honest backtest.
- Codex: replaced the architecture array verbatim.
- Review: verified pass. Lint silent, build green, content in the export.

## 2026-12-08 — Work order 39 (Claude → Codex)
- Task: Agamani systemDesign (data only) from the BoloDuggaMaiki repo ARCHITECTURE.md and README:
  client-side optimizer, immutable edition bundle with build-time travel matrices, pure domain core,
  13-step TOPTW pipeline, Puja Mode replans, fair return-home split.
- Codex: replaced the architecture array verbatim.
- Review: verified pass. Lint silent, build green, content in the export.

## 2026-12-08 — Work order 40 (Claude → Codex)
- Task: Apex Intel systemDesign (data only; it had no System design section before) from the Apex
  Intel repo ARCHITECTURE.md, AI_ROUTING.md, autopilot state and orchestrator/scoring code:
  five-phase supervisor pipeline, optimized (3 calls) vs full (9 calls), capped weighted scoring,
  quota refund on failure.
- Codex: inserted the block after the tagline verbatim.
- Review: verified pass. Lint silent, build green, section and anchor now in the export.

## 2026-12-08 — Work order 41 (Claude → Codex)
- Task: SentinelIQ systemDesign (data only; no section before) from the SentinelIQ repo
  PROJECT_STATE, docs/architecture.md, data-sources.md and scoring-methodology.md: seven-stage
  pipeline, deterministic forensic modules, temperature-0 text modules, renormalised score,
  EDGAR as-filed score and restatement flags, reaper.
- Codex: inserted the block after the tagline verbatim.
- Review: verified pass. Lint silent, build green, content in the export.

## 2026-12-08 — Work order 42 (Claude → Codex)
- Task: remove the legacy 4-box `architecture` fallback now that all seven projects have systemDesign.
- Codex: edited portfolio.ts; EPERM on page.tsx again, left a patch.
- Review: Claude applied the patch. No project.architecture/architectureCaption left in src/. Lint
  silent, build green, all seven project pages carry the section with no S:0 markers.

## 2026-12-08 — Work order 43 (Claude → Codex)
- Task: owner approved correcting copy that contradicted the real designs. Aspirova: drop the
  vector-search and AI résumé-match claims (AI is switched off in production per its 3 Nov ruling)
  and the "AI-powered" repo description. SentinelIQ: drop the transcript claims (narrative carries
  zero weight; no transcripts are analysed) and describe statements + SEC EDGAR + news.
- Codex: all eight replacements made.
- Review: Claude restored one dropped indent. Lint silent, build green, old claims gone from the export.

## 2026-12-09 — Work order 44 (Claude → Codex)
- Task: replace the card-grid system-design layers with a zero-dependency SVG architecture diagram (SystemDiagram.tsx: hand-placed nodes, routed orthogonal edges, groups, cylinders, queues, legend, sr-only transcript, scroll on phones) and enter Aspirova's diagram data.
- Codex: added diagram types and copy, SystemDiagram.tsx, the SystemDesign branch and Aspirova's 16 nodes and 13 connections.
- Review: verified pass (lint silent, build clean, no streaming markers, checked at 1280px and 375px with no page overflow).

## 2026-12-09 — Work order 45 (Claude → Codex)
- Task: enter Claude-authored architecture diagrams for NetCoop AI, CogniFlow, OptiVoyage, Agamani, Apex Intel and SentinelIQ; relabel the worker legend "Worker or agent"; delete the card-grid layers types, copy and fallback now that every project has a diagram.
- Codex: added the six diagrams, made `diagram` required, removed layer types/copy and the fallback.
- Review: verified pass (diagram data matches the source layouts exactly for all seven, lint silent, build clean, no streaming markers, SentinelIQ checked at 1280px, all seven at 375px with no page overflow).

## 2026-12-09 — Direct edit by Claude (owner asked Claude to do it, not Codex)
- Task: add the three paths left out of the diagrams: OptiVoyage's optional assistant (OpenAI-compatible primary and fallback endpoints, read-only tools, rate caps), Apex Intel's quota reserve and refund-on-failure against Neon, and SentinelIQ's guards (JWT revocation, rate limits, 5 free runs a month) plus Gemini with its 200-call daily budget, used by governance and the report.
- Facts checked in each project's own code (optivoyage assistant service and settings, Apex Intel analyze route, SentinelIQ deps, rate limiter, analysis route and gemini_client).
- Review: data matches the drafted layouts, lint silent, build clean, no streaming markers, checked at 1280px and 375px with no page overflow.

## 2026-12-10 — Post-implementation audit fixes (Codex gpt-6.2-sol, effort high)
- Spec: Aspirova counts dated to 9 Dec 2026 (57,000+ / 5,100+ / 18) everywhere; evidence links on NetCoop, CogniFlow and OptiVoyage results; certificates grouped as Awards / Course completion / Participation; GfG retitled; IIT Roorkee and Tech Zephyr IDs shown with Copy ID; "Verify with ID" plus lookup instructions for IIT Roorkee; paper status "Accepted and presented at a conference · not yet published" (owner confirmed); new /publications/[slug]/ page with abstract, results, method, figures (extracted from the PDF), limitations and citation; Latest publication on Home; Recent work on Now; Reality Drift system design; Enlarge/zoom viewer for every system diagram.
- Codex hit EPERM on src/app/projects/[slug]/page.tsx again; Claude applied its patch.
- Claude verified: lint silent, build passes, no streaming markers; browser-checked certifications (copy success and fallback, viewer), paper page, Reality Drift diagram and viewer (zoom, Esc, focus return, distinct marker ids), Aspirova results, Home and Now at desktop and 375px.

## 2026-12-10 — Audit follow-ups: gallery, SVG download, mobile and performance checks (Codex gpt-6.2-sol, effort medium)
- Claude captured three signed-out screenshots of the live aspirova.org (search results, hiring calendar, a listing) with headless Chrome → public/project-screens/.
- Codex: case-study screenshot gallery (thumbnails, Previous/Next, arrow keys with wraparound, focus return to the opening trigger, capture date); Download SVG on every diagram (standalone file with palette styles inlined); the diagram transcript is now a visible "Text version" disclosure. EPERM on [slug]/page.tsx again; Claude applied the patch.
- Claude verified: lint silent, build passes; gallery keyboard/Esc/focus at 375px; all eight diagrams have Download SVG and a text version; smallest diagram label ≈8.6px inline on a 375px phone (≈17px zoomed); downloaded SVG parses and renders standalone; CLS 0 on four pages; live home page ships 256 KB of compressed JS in 13 files, 10 KB HTML. /_next/static revalidation (max-age=0) is deliberate per public/_headers — left as is.
- Lighthouse via npx was blocked (downloads a package) and the anonymous PageSpeed API was out of quota, so paint timings were not measured.

## 2026-12-10 — Codex (interactive with Sohan)
- Regression audit R01, R03, R04, R06 slot, R08, R09 and R11.
- Dated Aspirova’s verified counts and each screenshot, and removed result figures duplicated in key features.
- Pinned NetCoop AI, CogniFlow and OptiVoyage benchmark evidence to the verified commits and displayed their revision dates.
- Added optional “My contribution” sections and rail entries for projects and publications, with content left for the owner.
- Clarified the paper’s SUMO traffic results, Vivado verification and simulation limits.
- Displayed the IIT Roorkee course category and ID lookup steps in the list and viewer.
- Described Aspirova’s live index on Home and made the primary email action use mailto, with Gmail as a secondary action.
- Claude: verified the inputs first: aspirova.org showed 57,331 / 5,125 / 18 on 10 Dec; the home page image shows the 5 Dec counts (55,772 / 4,947 / 18); evidence figures match their README/QA lines; the paper reports Vivado synthesis and RTL simulation only, and page 3 lists 0.01 ped/s for both low and high demand (flagged to Sohan, not edited); the IIT Roorkee page does open a Verify Certificate form (category + ID) in a real browser — not submitted.
- Claude fixed: routes that set their own `openGraph` (About, Now, Projects, Publications, Certifications, Resume, Contact, the paper) were shipping no og:image; `sharedOpenGraph` in src/lib/page-metadata.ts now restores the site image, name and locale.
- Claude verified: lint silent, build passes; 18 routes × 320/375/768/1024/1440 with no horizontal overflow; all eight diagrams download a valid SVG, trap focus, close on Esc and return focus at 375px; Ctrl+K finds the certificate and the paper, shows a no-result state, Esc returns focus; copy citation copies the correct author order; all five pinned evidence links return 200; sitemap pages all 200 with canonical, description and one h1; 43 internal links, none broken. Live (warm cache): LCP 0.45–0.52 s on six pages, CLS 0, worst interaction 48 ms.

## 2026-12-10 — Codex (interactive with Sohan)
- Final remediation PDF: F03 NetCoop demo video + console/report screenshots (archived demo, chapters checked against frames, no captions yet), tall-screenshot dialog scrolling, F08 skills-in-practice links on About, demo date worded as expected. F01/F02/F04/F05 need the owner (resume PDF, contribution text, paper metadata and typo check, IITR lookup).
- Claude: the demo video loads as a Blob on demand because Workers static assets ignore `Range` (Safari would not play a plain `<video src>`, Chrome could not seek it). Verified the 200-for-Range behaviour on sohan16.com and in the Cloudflare docs.
- Claude (owner asked for subtitles, no Codex): `public/project-media/netcoop-ai-demo.en.vtt`, 55 English cues. Transcribed with ffmpeg's Whisper filter (large-v3-turbo + Silero VAD), then corrected against `docs/DEMO_READ_ALOUD.md` at 685145e, the screens and the audio level: dropped words invented over silence and typing, kept the narrator's own wording where it departs from the script. The track is on by default; `src/lib/vtt.ts` reads the file at build time and the page prints it as a transcript grouped by chapter (cue midpoint). Verified: 55 cues load, showing at sampled times, transcript in the static HTML, no overflow at 320px.
