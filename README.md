# NTK1100.github.io

Minimalist editorial engineering portfolio and technical writing archive for **Nguyen Trung Kien (`NTK1100`)**, published at [https://ntk1100.github.io](https://ntk1100.github.io).

## Stack

- **Framework:** [Astro 5](https://astro.build/) (static HTML output, zero unnecessary client JS)
- **Content:** Typed Markdown Content Collections (`src/content/writing/`)
- **SEO & Feeds:** Canonical URLs, Open Graph metadata, `@astrojs/sitemap`, `@astrojs/rss`
- **Deployment:** GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

## Structure

```text
.
├── .github/workflows/deploy.yml   # Build & deploy to GitHub Pages
├── public/                        # Static assets (favicon, og-default.png, robots.txt, .nojekyll)
├── src/
│   ├── components/                # Header (with Light/Dark toggle), Footer
│   ├── content/writing/           # Markdown writeups and external Notion references
│   ├── content.config.ts          # Zod schema for writing collection
│   ├── data/site.ts               # Site metadata, contact links, featured work
│   ├── layouts/BaseLayout.astro   # Semantic base shell, canonical/OG tags, theme bootstrap
│   ├── pages/                     # /, /about/, /archive/, /archive/[slug]/, /rss.xml, /404
│   └── styles/global.css          # Editorial Light/Dark design tokens & responsive grid
└── astro.config.mjs               # Site URL (https://ntk1100.github.io) & build config
```

## Local Development

Requires Node.js 20+ (Node 22 LTS recommended):

```bash
npm ci
npm run dev      # Start local dev server
npm run check    # Run Astro & TypeScript diagnostics
npm run build    # Output static site to ./dist
npm run preview  # Preview ./dist locally
```

## Adding Notes & Writeups

Create a Markdown file in `src/content/writing/<slug>.md`:

```markdown
---
title: "Post Title"
date: 2026-07-01
summary: "One-sentence technical summary."
tags:
  - SOC/SOAR
  - Automation
---

Your content here.
```

Allowed tags: `SOC/SOAR`, `Detection`, `DFIR/CTF`, `Automation`. To index an external writeup (such as Notion), include `externalUrl` and optional `externalLabel` in frontmatter.

## GitHub Pages Configuration

1. In repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
2. Ensure **Custom domain** is cleared so the site serves exclusively from `https://ntk1100.github.io`.
3. Pushing to `main` automatically runs type-checking, builds `./dist`, and deploys.
