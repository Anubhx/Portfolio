# Anubhav Raj — Portfolio

Personal portfolio of **Anubhav Raj**, Product Designer & Design Engineer (Bengaluru, India), laid out like a printed portfolio marked up with a periwinkle pen.

**Live site:** [anubhavportfolio.vercel.app](https://anubhavportfolio.vercel.app/)

![Portfolio walkthrough](screenshots/portfolio-demo.gif)

> Full-quality 4K walkthrough (3840×2160): [screenshots/portfolio-demo-4k.mp4](screenshots/portfolio-demo-4k.mp4)

## What's in it
- **Cover, Hello, Education, Skills** sheets with hand-drawn SVG notes, a scannable QR code to the résumé, and tool tiles (Figma, Next.js, React Native, Gemini AI, TypeScript).
- **Five mobile & UX case studies**, each with real screens, animated stats and a Behance link:
  - **Sampoorn** — bilingual family health vault with Elder Mode, 60-second clinical snapshot (UX capstone, 2026)
  - **FlowWise** — offline-first fintech app, React Native + Expo
  - **Zomato Group** — group food ordering, tested over 2 Maze rounds
  - **SprintMart** — shared household carts for quick commerce
  - **Language Talk** — speaking-first language learning app
- **Web & Mac** builds: CleanerMac (Swift 6 / SwiftUI), Career Ledger (Next.js + FastAPI), Rootline (evidence-first incident copilot, with a live replay demo), Contrast (design and accessibility auditor) and Syntra (multi-agent workspace with human approval).
- Fun facts, writing, and contact sheet.

## Recent updates
- Rebuilt the site from the old Create React App version to **Vite + React 19 + TypeScript + Tailwind v4 + GSAP**, now living in `portfolio/`.
- Added real mobile and web/Mac case studies and an updated résumé.
- Added official SVG logos for the tool tiles.
- Added the **Sampoorn** health-app capstone case study with three screens and its Behance link.
- Pinned `vite ^7.3.0` and configured Vercel to build the Vite app.

## Tech stack
React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · GSAP (ScrollTrigger, ScrollTo, MorphSVG) · deployed on Vercel.

## Run locally
```bash
git clone https://github.com/Anubhx/Portfolio.git
cd Portfolio/portfolio
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Edit the content
All copy, projects and links live in `portfolio/src/data/anubhavPortfolio.ts`. To add a project, append an object to `projects` with its screens in `portfolio/public/images/<name>/`. The layout is in `portfolio/src/components/PortfolioLayout.tsx`.

## Build
```bash
npm run build   # type-check + production build into portfolio/dist
```

## License
MIT — see [LICENSE](LICENSE).
