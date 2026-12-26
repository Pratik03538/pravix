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
- public/assets/brand-source.svg — editable vector source for the original abstract interlocking-ribbon symbol.
- public/assets/logo.png — transparent 512px PNG generated from the vector source.
- public/assets/logo-animated.png — animated PNG (APNG), generated from the same mark.
- public/assets/social-card.png — 1200x630 social preview.
- scripts/render_brand_assets.py — reproducible renderer used by GitHub Actions.

The identity is an abstract symbol, not a letter monogram and not a copy of the uploaded GIF.

## Enquiry form
The form is preview-only. It does not send or store visitor data. Before public launch, connect a secure server-side form endpoint or a verified business contact method and publish the appropriate privacy information.

## Deployment
Vite outputs the production bundle to dist/. Cloudflare Pages should use npm run build with dist as the output directory.
