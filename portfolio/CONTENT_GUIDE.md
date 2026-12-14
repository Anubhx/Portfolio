# Adding a New Case Study (< 5 Minutes)

Every case study lives as one typed TypeScript file inside `src/data/caseStudies/` and automatically gets:
- An in-site route at `/work/<slug>`
- Build-time static HTML (`dist/work/<slug>/index.html`) with OpenGraph, Twitter cards, canonical URL, and JSON-LD (`CreativeWork`)
- Inclusion in `dist/sitemap.xml`

---

## Step 1: Drop your images
Put any dedicated screens or diagrams in:
```text
public/case-studies/<slug>/
```
*(You can also reuse existing images in `public/images/<slug>/`.)*

## Step 2: Create `src/data/caseStudies/<slug>.ts`
Copy `src/data/caseStudies/sampoorn.ts` as a starting template:
- Set `slug`, `homeIndex` (its 0-based index in `anubhavPortfolio.projects`), `title`, `tagline`, `accent`, and `behanceUrl` (optional).
- **All narrative sections are optional** (`problem`, `goals`, `research`, `personas`, `definition`, `ideation`, `designSystem`, `testing`, `finalSolution`, `results`). Delete or omit any section you don't have yet — the TOC and page layout adapt automatically.

## Step 3: Register it in two places
1. Import and add your object to `CASE_STUDIES` in `src/data/caseStudies/index.ts`.
2. Add `slug: "<slug>"` to the matching project in `src/data/anubhavPortfolio.ts` so the home page's **"see the full case study →"** CTA routes to `/work/<slug>` instead of an external link.

## Step 4: Build & verify
```bash
npm run build
```
This runs `tsc -b`, `vite build`, and `scripts/prerender-seo.mjs` to generate `dist/work/<slug>/index.html` and `dist/sitemap.xml`.
