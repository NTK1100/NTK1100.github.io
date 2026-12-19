# NTK1100.github.io

Minimalist static personal site built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/), hosted at [https://ntk1100.github.io](https://ntk1100.github.io).

## Add a New Note on GitHub Web UI

1. Open `src/content/notes/` on GitHub and click **Add file → Create new file**.
2. Name the file `<slug>.md` (for example, `wazuh-alert-dedup.md`) with this frontmatter:

```markdown
---
title: "Short note title"
date: 2026-08-01
description: "One-sentence summary of the note."
tags:
  - soc
  - automation
draft: false
---

Write in plain Markdown (English or Vietnamese).
```

3. Commit directly to `main`. GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys the updated site automatically.

## Local Build

Requires Node.js >= 18 (Node 22 LTS recommended):

```bash
npm install
npm run build
```

Static output is generated in `dist/`.

## GitHub Pages Setup

- In repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
- Keep **Custom domain** blank so the site serves from `https://ntk1100.github.io`.
- The previous Jekyll site is preserved on the `legacy-jekyll` branch.
