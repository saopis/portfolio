# Panare Hospital Interview Landing

Interview presentation site for **นักวิชาการคอมพิวเตอร์ โรงพยาบาลบันนังสตา** — นายมะเสาพิส สูแว.

## Stack

- Vite + React + TypeScript
- IBM Plex Sans Thai / Sarabun (self-hosted for offline use)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Cloudflare Workers

Static SPA via Workers Assets (`wrangler.toml` → `dist/`).

Workers Builds / dashboard commands:

| Step | Command |
|------|---------|
| Build | `npm run build` |
| Deploy | `npx wrangler deploy` |
| Preview | `npx wrangler preview` |

Local helpers:

```bash
npm run cf:dev      # build + wrangler dev
npm run deploy      # build + wrangler deploy
npm run cf:preview  # build + wrangler preview
```

First time: `npx wrangler login`, then deploy.

## Portrait photo

Place a formal headshot at `public/portrait.png` (transparent background recommended). A JPEG fallback can live at `public/portrait.jpg`.
