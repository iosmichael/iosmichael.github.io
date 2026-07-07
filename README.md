# Personal Website

Personal website built with **TypeScript + React + Vite**. The frontend lives in
[`web/`](./web); the repository root is a thin npm workspace that delegates to it.

Original design: https://www.figma.com/design/Ht966c6mLziNihA7g8WV3R/Personal-Website-Design

## Project layout

```
.
├── package.json        # npm workspace root — delegates scripts to web/
└── web/                # the frontend (Vite app)
    ├── index.html
    ├── vite.config.ts
    ├── tsconfig.json
    ├── public/         # static assets (images, videos)
    └── src/            # React + TypeScript source
```

## Running locally

Install dependencies once (a single install at the root wires up the `web/` workspace):

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

The site runs at http://localhost:3000.

## Other scripts

```bash
npm run build       # production build -> web/build
npm run preview     # preview the production build
npm run typecheck   # type-check without emitting
```

## Deployment

Pushing to `main` triggers `.github/workflows/pages.yml`, which runs `npm run build`
and publishes `web/build` to GitHub Pages.
