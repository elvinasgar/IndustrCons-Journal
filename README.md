# IndustrCons Journal

Knowledge. Research. Innovation.

Frontend for an independent digital engineering publication. Built with Next.js (App Router), TypeScript and Tailwind CSS. No backend is required to run it.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build a static site

```bash
npm run build
```

The output is in the `out/` folder. Upload that folder to any static host (Netlify, Vercel, GitHub Pages).

## Project structure

- `src/app/` — pages (App Router)
- `src/components/` — shared components
- `src/lib/content.ts` — sample content (articles, issues, categories, authors)
- `src/app/globals.css` — design tokens (colours, fonts, grid texture)

## Placeholders

Names, affiliations, ISSN, deadlines, contact details and legal text are marked `[placeholder]`. Replace them with real information before publishing.

## Not yet connected

- Submission form (demo only, nothing is sent)
- Newsletter subscription (demo only)
- Full-issue PDFs
- MDX article pipeline (sample text is used)
