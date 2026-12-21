# Portfolio studies

Run `node concepts/build.mjs` from the repository root and open `concepts/book/index.html` in a browser. The book works offline. To share it, zip the entire book folder. Cloudflare serves only the existing site directory.

Each gallery entry opens a complete portfolio. Use the footer to return or open the matching guide. Print the portfolio for the existing compact CV. View the guide on screen for the colour specifications.

## Reuse

Start with the chosen CSS file, LR SVG and artwork SVG linked from its guide. Load the supplied fonts/fonts.css alongside the CSS and keep the font licence with redistributed files. The artwork has a transparent background and assumes the matching paper colour. The portfolio uses the existing base and component styles followed by the chosen token file and layout.css for studies 1–10 or edition.css for studies 11–20. Keep the matching d1 through d30 class on the body.

Edit designs.mjs for the palette and editorial direction, art.mjs for the original illustrations and layout.css for studies 1–10 or edition.css for studies 11–20 for responsive layouts. The builder reads current portfolio content directly from site/index.html. Refresh previews after design changes with 1280 × 800 screenshots at the top of each portfolio, named after the design in previews, then rebuild.

Before publishing a choice, remove the comparison footer links, update social images and favicons, and check the production metadata. The studies use fixed colour schemes to make comparisons consistent.

Studies 11–20 use edition.mjs for their compositions, artwork and palettes. Each guide also links to an SVG avatar and a 1500 × 500 profile header with its display font embedded. The type directory contains Latin variable fonts from Fontsource and their individual OFL licences.

## Studies 21–30

The third collection uses finals.mjs, finals.css and finals.js with body classes d21 through d30. Keep the shared piano script before finals.js. Imprint also uses the Spindle and Harmonic illustrations. Platform sets its clock to Bern time when opened. Frequency uses synthetic sample counts. The colour schemes, interaction examples and illustrations are design studies.

After building, run `node concepts/check.cjs` with Playwright available to Node and Chromium installed. This checks the latest ten studies and their guides at seven widths, exercises the controls and verifies the experience section in print mode.

## Sidebar studies 31–34

Use side.mjs, side.css and side.js with d31 through d34. The navigation changes to a Sections menu below 52rem. Shelf also references Spindle.svg and Confluence.svg. The checks cover all eight section links and the current location indicator on desktop and mobile.

## Passage variations 35–44

The ten Alpine prints and colour palettes live in passage.mjs. Use side.css and side.js with both body classes, for example `passage d35`. Each footer links to Passage and the next variation. Keep the 1000 × 440 artwork intact for wide layouts. Belvedere and Larch use a portrait crop on desktop. The brand guides include downloadable vector artwork and profile assets.

## Illustrated edition

Passage and studies 35–44 use generated Alpine panoramas in prints/ (WebP). The portfolio, guide cover and self-contained profile banner use the same print. Retain the original SVG studies for the separate vector download. The scenes are artistic interpretations of the Swiss Alps.
