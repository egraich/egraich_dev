# egraich.dev

Personal portfolio — projects, certificates, ultra-short links (`egrai.ch/*`), and contacts. Live at [egraich.dev](https://egraich.dev).

Built with **Astro** (zero-runtime static HTML/CSS + modular TypeScript/JS) and **Cloudflare Pages Functions**, hosted on Cloudflare Pages.

## Performance model

The site inspects hardware, network, and motion preferences to select one of three visual tiers:

| Tier | Who gets it | Background | Extras |
|------|-------------|------------|--------|
| `low` | `prefers-reduced-motion`, `saveData` / `2g`, small touch devices, `deviceMemory <= 1` | Static CSS gradients | None |
| `medium` | Tablets, weak laptops, software WebGL (`SwiftShader`/`llvmpipe`) | 2D canvas particles + sonar rings, aurora glow | Card tilt, magnetic buttons, text decode |
| `high` | Desktops (>= 4 cores, hardware WebGL2) | Zero-dependency Raw WebGL2 GLSL shader wave with pointer ripples | Card tilt, magnetic buttons, text decode, custom cursor |

A rolling 1-second active-frame monitor watches visible frames (pausing cleanly when the tab is hidden): if active FPS stays below 45 for 3 consecutive seconds, the renderer disposes GPU buffers/listeners and steps down smoothly (`high` -> `medium` -> `low`). Users can also override the tier manually via `Ctrl+K`.

## Project structure

- `src/data/` — single source of truth (`projects.json`, `links.json`, `certs.json`, `i18n.ts`)
- `src/pages/` — bilingual EN/RU pages (`/`, `/ru/`, `/certs/`, `/ru/certs/`, `/links/`, `/ru/links/`, `404.html`) plus SEO/LLM endpoints (`/llms.txt`, `/llms-full.txt`, `*.md`, `/sitemap.xml`)
- `functions/api/github.js` — Cloudflare Pages Function fetching cached GitHub repo stats
- `astro.config.mjs` — static build + automatic `dist/_redirects` generation from `links.json`

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs static site to dist/
npm run check    # validates dist/ outputs, _redirects, and JSON-LD
```

Made by [egraich](https://egraich.dev)
