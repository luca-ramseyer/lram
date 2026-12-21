# Luca Ramseyer · design review

[Portfolio](http://127.0.0.1:4173/) · [Brand guide](http://127.0.0.1:4174/style-guide.html) · [Pages](http://127.0.0.1:4175/) · [Sign-in](http://127.0.0.1:4175/admin/login)

The draft uses the local branch `redesign/brand-v3` in all three repositories. This review folder sits outside the directory served by Wrangler.

## Screenshots

Each full page was captured in Chromium with the system set to light and dark. The first viewport was 390 × 844, 768 × 1024 or 1440 × 900 CSS pixels. The opening shots stop at the fold.

| Page | 390px | 768px | 1440px |
| --- | --- | --- | --- |
| Portfolio | [Light](portfolio-390-light.png) · [Dark](portfolio-390-dark.png) | [Light](portfolio-768-light.png) · [Dark](portfolio-768-dark.png) | [Light](portfolio-1440-light.png) · [Dark](portfolio-1440-dark.png) |
| Opening screen | [Light](opening-390-light.png) · [Dark](opening-390-dark.png) | See portfolio | [Light](opening-1440-light.png) · [Dark](opening-1440-dark.png) |
| Brand guide | [Light](guide-390-light.png) · [Dark](guide-390-dark.png) | [Light](guide-768-light.png) · [Dark](guide-768-dark.png) | [Light](guide-1440-light.png) · [Dark](guide-1440-dark.png) |
| Pages | [Light](pages-390-light.png) · [Dark](pages-390-dark.png) | [Light](pages-768-light.png) · [Dark](pages-768-dark.png) | [Light](pages-1440-light.png) · [Dark](pages-1440-dark.png) |
| Sign-in | [Light](login-390-light.png) · [Dark](login-390-dark.png) | [Light](login-768-light.png) · [Dark](login-768-dark.png) | [Light](login-1440-light.png) · [Dark](login-1440-dark.png) |
| Admin | [Light](admin-390-light.png) · [Dark](admin-390-dark.png) | [Light](admin-768-light.png) · [Dark](admin-768-dark.png) | [Light](admin-1440-light.png) · [Dark](admin-1440-dark.png) |
| Sample document | [Light](document-390-light.png) · [Dark](document-390-dark.png) | [Light](document-768-light.png) · [Dark](document-768-dark.png) | [Light](document-1440-light.png) · [Dark](document-1440-dark.png) |

The two admin examples are disposable test records. The sample document uses the new template. The test copy used the same application and auth code with local fixture storage in place of Vercel Blob. No production documents or accounts were used.

## Design plan and review

**First pass.** Make the name, Swiss location, job, contact and a working tool easy to find. Give the landscape the largest visual role. Keep everything else on a 4px grid with quiet dividers, short paragraphs and direct links. The [frontend-design skill](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) informed the direction.

| Colour | Value | Role |
| --- | --- | --- |
| Snow | `#FAFAF8` | Day background |
| Ink | `#191C1E` | Headings and primary actions |
| Slate | `#535B60` | Supporting text |
| Swiss red | `#C52432` | Cross and focus |
| Night | `#171B1E` | Dark background |
| Alpine rose | `#FF858B` | Focus and emphasis at night |

Schibsted Grotesk 600 carries the name and headings, 500 labels the controls, and 400 carries the prose. System monospace is for code. Cormorant Garamond remains available to older Pages documents. The art has separate colours for dawn, sunset and night.

```text
Wide portfolio                         Phone
LR         Projects Piano CV Contact   LR   Projects Piano CV Contact
Name, role, email  | Alpine lake       Name, role and email
Raml KQL           | Query diagram     Alpine lake
Incident response  | msg-viewer        Raml KQL and diagram
Cats               | Watch             More projects
Printer            | Workshop          Workshop
Music              | Playable keys     Playable piano
CV                 | Roles and study   Roles and study
Contact            | Aare              Contact and Aare

Guide                                  Pages
Identity           | Lake              Purpose         | Lake
Mark, colour and time of day           Sign-in         | One field
Type, space, focus and voice           Admin           | Document rows
```

**Review.** A dashboard would suggest live data the portfolio cannot substantiate. An equal grid would give the strongest public project the same weight as a minor mention. Raml KQL gets one large, labelled example. The hero links there directly. The later stops use different proportions, with the workshop and piano before a compact CV. A public gallery on Pages would conflict with its direct-link workflow.

The first visual trial used a monochrome engraving. Luca’s direction called for original, theme-aware scenes. The final drawings use SVG paths, a train for scale and broken reflections on the lake. The page closes with two swimmers on the Aare at Münsingen. The guide also retains the Bern city view. The two interactive details are the system-driven change of light and the user-played keyboard. There is no sound on load.

**Visual iterations.** Checked both themes at all three widths. Refined the train and bridge, spacing around the introductory links and the contrast of the query paths. Changed the SOC detail to an illustrated incident folder. Reviewed the folded and full-page views again. Print removes the large scenes and keyboard and fits the CV on two A4 pages in Chromium.

## Visual and interface audits

The original line numbers refer to the starting revisions. [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md) informed the implementation checks.

| Area | Visual audit | Interface audit and resolution |
| --- | --- | --- |
| Portfolio · `c62575f` | `site/index.html:131` added a sequence to unrelated sections. `site/styles.css:192` repeated the same raised panel. The new hierarchy starts with a named project and a diagram. | `site/index.html:11` loaded remote fonts and `site/styles.css:639` relied on reveals. Fonts now load locally. The opening image has dimensions and high priority at `site/index.html:111`. Focus and motion rules are in `site/base.css:31` and `:111`. |
| Guide · `f9a8f8e` | `style-guide.html:93` and `:160` used tracked capitals and a repeated entrance effect. The guide now demonstrates sentence case, measured spacing and theme-aware scenes. | The generated sheet and examples use the same tokens. The control guidance at `style-guide.html:163` covers target size, errors and keyboard focus. |
| Pages · `3e27f24` | `app/admin/page.tsx:35` grouped document details and actions too closely. The new rows separate metadata, visibility and destructive actions. | `app/layout.tsx:24` used remote fonts. `app/admin/login/page.tsx:14–15` forced focus and left the error unassociated. The field now has an explicit label, invalid state and linked message at `app/admin/login/page.tsx:13–27`. |

**Personal details.** The workbench and piano at `site/index.html:169–178` use Luca’s own estimates for how long he has printed and played. The second workshop paragraph names his first and current printers. The artist and product names stay together on narrow screens. At `site/index.html:245–248`, a caption pairs the swimming memory with the illustrated river. The print stylesheet omits the figure and keeps the email address. The landscape is an impression of the river, with the landmarks named in the caption.

## Verification

- All 36 page, width and theme combinations had zero violations in axe-core 4.14.1 with WCAG A and AA tags through 2.2 and best practices. Axe requested human review of the piano labels. Each white key’s visible letter occurs in its spoken note name. No automatic scanner can certify every WCAG criterion.
- Verified working skip links, visible keyboard focus, reduced motion, local fonts, intact anchors and no external requests or page errors. Additional reflow checks at 320, 360, 412, 744, 820 and 1024px found no horizontal overflow.
- Contrast against paper, surface and well measured at least 4.86 to 1 for text roles and 3.58 to 1 for control outlines. Ink on paper measured 16.39 to 1 by day and 16.58 to 1 at night.
- The portfolio loaded 192,720 decoded bytes in the local run, excluding fonts. The full static directory contains 259,458 bytes without the fonts directory. The site has no build step or third-party runtime code.
- Compared title, meta description, social titles and descriptions, canonical, robots rules, sitemap and parsed JSON-LD with [lram PR 10](https://github.com/luca-ramseyer/lram/pull/10). The existing inbound section links still resolve. The Wrangler configuration is unchanged.
- Regenerating the brand from `tokens.json` leaves a clean diff. Shared CSS, fonts and illustrations match across the consumers. [Brand PR 1](https://github.com/luca-ramseyer/brand/pull/1) predates the v3.0 base. This v3.1 proposal supersedes it and keeps its mobile, dark mode and grotesk type goals.
- Pages passed all nine tests, TypeScript, Next’s Core Web Vitals and TypeScript ESLint rules with zero warnings, and a production build. There are no package scripts for lint or type checking, so those tools ran directly. No project dependencies changed.
- Exercised the unauthenticated redirect, invalid and valid sign-in, hide and restore, cancelled deletion and sign-out on sample data. The hidden page returned 404 and the restored page returned 200. The previous document template rendered with the new CSS at 320, 390, 768 and 1440px in both themes. Only public font files gained cross-origin access for sandboxed pages.

### Local mobile Lighthouse 13.8.0

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Portfolio | 100 | 100 | 100 | 100 |
| Guide | 100 | 100 | 100 | 100 |
| Pages | 100 | 100 | 100 | 100 |
| Sign-in | 100 | 100 | 100 | 66 |

Sign-in intentionally excludes search indexing. These are local lab results. Live Cloudflare delivery, production storage and physical devices were outside this review.

## Local preview

From the portfolio worktree, start each service in a separate terminal. The Pages command assumes dependencies are installed.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory site
python3 -m http.server 4174 --bind 127.0.0.1 --directory ../brand
(cd ../lram-pages && corepack pnpm build && corepack pnpm exec next start -H 127.0.0.1 -p 4175)
```

The optional piano check ran in a temporary directory with puppeteer-core 26.1.0 and `CHROME_PATH` pointing to Chrome for Testing. It checked no autoplay, touch targets, all 13 pitches, shortcut scope and Space activation. Audio output was muted.

## TODO(Luca)

- Keep **Lram Health**, as on the existing site, or restore the earlier spelling **Raml Health**?
- Is there a public link or one-sentence description to add for inc-tool or Lram Cockpit?

<details>
<summary>Archived image prompt from the discarded first trial</summary>

Create a single wide landscape digital engraving illustration, 3:2, intended as the full art for the right side of a Swiss analyst's portfolio. ONLY black ink graphics on completely pure white #FFFFFF (white sky, white ground), no frame. A striking, high-contrast etched Swiss Alpine massif. One magnificent high angular, asymmetrical, snow-covered summit reminiscent of the steep Bernese Alps, rising to a well defined point a little right of centre at about 59% across, 13% from the top. A slanting sunlit snow face on the left, a dark craggy nearly vertical rock face in the centre with extremely intricate fine black ink hatching recording geological strata, lower jagged subsidiary peaks, distant snowy ridges tapering off on each side with a few bands of blank white mist. Old Swiss banknote intaglio engraving meets digital data art. Beautiful, highly detailed, sharp realistic mountaineering lithograph. The special design detail is the entire base of the mountain dissolving horizontally into a light, controlled scatter of discrete rows of short crisp black dashes and halftone dots of varying lengths, like rows of digital data, becoming more and more sparse outwards until pure white paper. The horizontal dashes must actually break up the ink in the lower third, clearly visible at small screen size. Keep the peak and upper massif undisturbed. Complete vignette with no crop on all sides, airy white clean 6% margins on left, right and bottom, no rectangular edges. No foreground, no trees, no ground plane, no sky shading, no clouds in the sky, no paper texture, no grey wash, no axes, no grid, no people, no sun, no colour, no flags, no markings or lettering at all, no words, no numbers, no signature, no UI.

The final artwork was drawn directly in SVG. No output from this trial appears in the assets.

</details>

The current [portfolio check](check-portfolio.mjs) covers workspace filtering and mobile navigation.
