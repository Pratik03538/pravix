# Pravix Tech

Pravix Tech is a lightweight React + Vite website for presenting web development, business automation and custom software services.

## Development

- Node.js 22+
- `npm install`
- `npm run dev`

## Verification

- `npm test`
- `npm run build`

The production bundle is generated in `dist/`, which is the Cloudflare Pages output directory.

## Deployment

Cloudflare Pages is connected to this repository. Production branch: `main`. Build command: `npm run build`. Output directory: `dist`.

## Contact form

The enquiry form opens the visitor's configured email application addressed to `hello@pravix.tech`. It does not send or store submissions on a server. A backend enquiry workflow can be added separately.
