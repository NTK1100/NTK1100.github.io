---
title: "Moving this site from Jekyll to Astro"
date: 2026-07-27
description: "Why I replaced the old Jekyll setup with a minimal Astro + Tailwind static site, and the Markdown template I use for new notes."
tags:
  - meta
  - astro
draft: false
---

The previous version of this site was a small Jekyll theme with dark neon styling and no real writing workflow. Maintaining a personal site works better when adding a technical note takes less than a minute and the layout stays out of the way of reading.

## What changed

- **Static build with Astro and Tailwind CSS:** Zero client-side frameworks, plain static HTML output in `dist/`, and deployment via GitHub Actions straight to `https://ntk1100.github.io`.
- **Single-column typography:** A `700px` reading container, light mode by default, one theme toggle in the header, and monospace metadata for dates, tags, and code blocks.
- **Markdown notes in Git:** Both English and Vietnamese technical writeups live under `src/content/notes/` with typed frontmatter validation.

## Note template

To publish a new entry directly from GitHub Web UI or locally, add a `.md` file under `src/content/notes/` using this frontmatter:

```markdown
---
title: "Short, factual note title"
date: 2026-08-01
description: "One-sentence summary of what the note covers."
tags:
  - soc
  - automation
draft: false
---

Write in plain Markdown (English hoặc tiếng Việt đều hiển thị gọn với bộ font Inter và JetBrains Mono).
```

Setting `draft: true` keeps a work-in-progress note excluded from the published index and RSS feed until it is ready.
