# Pravix Tech

Responsive technology-company homepage built with React, TypeScript and Vite.

## Run locally
- Node.js 20 or later
- npm install
- npm run dev

## Validate
- npm test
- npm run build

## Brand assets
- `public/assets/brand-source.svg` — editable vector master for the **P+V monogram**.
- `public/assets/logo.png` — transparent 512×512 P+V logo.
- `public/assets/logo-animated.png` — 512×512 animated PNG (APNG) with a subtle light sweep across the P+V mark.
- `public/assets/social-card.png` — 1200×630 social preview.
- `scripts/render_brand_assets.py` — reproducible renderer used by GitHub Actions.

The symbol is made from the letters **P and V only**. “PRAVIX TECH” appears as the separate company wordmark in the website header. The old abstract ribbon symbol and uploaded GIF are not used.

## Enquiry form
The form is preview-only. It does not send or store visitor data. Before public launch, connect a secure server-side form endpoint or a verified business contact method and publish the appropriate privacy information.

## Deployment
Vite outputs the production bundle to `dist/`. Cloudflare Pages should use `npm run build` with `dist` as the output directory.
