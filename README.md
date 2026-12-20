# CRIXMO® — Reach the Glory

A responsive, static React/Vite creative studio website for CRIXMO®. The site uses an editorial Swiss/brutalist art direction with CSS-native C/X graphics, portfolio concept studies, service details, process tabs, FAQ accordion and a truthful inquiry brief download flow.

## Run locally

Requirements: Node.js 18+ and pnpm 10.18.0 or a compatible pnpm 10 release.

```bash
pnpm install --frozen-lockfile
pnpm dev:static
```

Open `http://localhost:3000`.

## Production build

```bash
pnpm install --frozen-lockfile
pnpm build:static
```

The deployable static output is created in `dist/public`.

## Deploy to a static host

This project does not require a database, server, authentication provider or runtime environment variables. The inquiry form creates a downloadable `.txt` brief in the visitor's browser and does not send data to a backend.

### Vercel

Import the repository or upload this folder, choose the Vite preset, set the build command to `pnpm install --frozen-lockfile && pnpm build:static`, and set the output directory to `dist/public`. Add a rewrite from `/*` to `/index.html` with status `200` if the host does not automatically provide SPA fallback.

### Netlify

Set the build command to `pnpm install --frozen-lockfile && pnpm build:static`, the publish directory to `dist/public`, and configure a rewrite from `/*` to `/index.html` with status `200` for SPA fallback.

### Cloudflare Pages

Create a Pages project from the repository. Use `pnpm install --frozen-lockfile && pnpm build:static` as the build command and `dist/public` as the build output directory. Configure SPA fallback behavior so client-side navigation serves `index.html` for unknown non-asset paths.

### Any static host

Run the production build, upload the complete contents of `dist/public`, and configure the host to serve `index.html` as the fallback for client-side routes. The main public route is `/`; `/404` is the intentional not-found route.

## Environment variables

No application environment variables are required for the public static experience. Do not add Manus OAuth, database credentials or private API keys to a static deployment.

The source retains the initialized Manus project helper files for project compatibility, but the delivered public site does not call protected APIs or require a Manus account.

## Public assets and contact

Public assets are in `client/public`. The only published public contact is Instagram: https://www.instagram.com/studio.crixmo/. No personal phone number or email address is included.

All portfolio items are explicitly labeled as independent concept projects, not commissioned client work.
