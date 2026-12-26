# Pravix Tech

Responsive technology studio website built with React, TypeScript and Vite.

## Local development
- Node.js 20 or later
- `npm install`
- `npm run dev`

## Validation
- `npm test`
- `npm run build`

## Brand identity
- `public/assets/brand-source.svg` — editable vector master for the custom P+V monogram.
- `public/assets/logo.png` — transparent 512×512 static mark.
- `public/assets/logo-animated.png` — 512×512 APNG with a restrained light sweep.
- `public/assets/logo-lockup.png` — horizontal PRAVIX TECH logo lockup.
- `public/assets/social-card.png` — 1200×630 social preview.

The symbol contains only the letters P and V. The company name is a separate wordmark.

## Hero artwork
- `public/assets/hero-tech-scene.webp` — original generated concept visual for the homepage hero.
- It is explicitly labelled as a concept illustration, not a screenshot of a live customer product or deployed dashboard.

## Enquiry form
The website enquiry form is preview-only. It does not send or store submitted visitor information. Connect a verified business contact or secure server-side form endpoint before public launch.

## Deployment
Vite outputs the production site to `dist/`. Cloudflare Pages uses `npm run build` with `dist` as the output directory.
