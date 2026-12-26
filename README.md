# Pravix Tech

Company website for Pravix Tech, built with React, TypeScript and Vite.

## Run locally

- Node.js 22+
- `npm install`
- `npm run dev`

## Verify

- `npm test`
- `npm run build`

The production bundle is generated in `dist/`, configured as the Cloudflare Pages output directory.

## Brand assets

The approved user-supplied animated logo is stored at `public/assets/pravix-tech-logo.gif`. The browser favicon is provided as `public/favicon.svg`.

## Enquiries

The enquiry form is preview-only and does not send or store submitted data. No contact email has been configured yet. Before launch, add a verified business email or a server-side form endpoint and publish an appropriate privacy notice.

## Deployment

The existing Cloudflare Pages configuration uses `npm run build` and the `dist/` output directory. This change is prepared on a feature branch; merging it to the production branch is a separate deployment step.
