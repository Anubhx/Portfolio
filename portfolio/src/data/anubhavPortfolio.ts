import type { PortfolioLayoutProps } from "@/components/PortfolioLayout"

const U = "https://images.unsplash.com/photo-"

export const anubhavPortfolio: PortfolioLayoutProps = {
  name: "Anubhav Raj",
  role: "Product Designer & Design Engineer",
  year: "2026",
  location: "Bengaluru, India",
  title: "Portfolio",
  docLabel: "Curriculum Vitae",

  // Real profile photo from Portfolio-/public/profilepic.jpg
  portrait: "/images/profilepic.jpg",
  traits: [
    "systems thinker",
    "design engineer",
    "wcag 2.1 aa",
    "ai-accelerated",
    "mobile-first",
    "detail-obsessed",
  ],
  greeting: "Namaste.",
  bio:
    "Product-minded UI/UX Designer & Design Engineer simplifying *B2B SaaS, data-dense enterprise dashboards*, and mobile field workflows across logistics, quick-commerce, and operations. Currently designing across 4 enterprise domains at [LTIMindtree] in Bengaluru — cutting handoff revisions by 35% with tokenized Figma systems.",

  educationIntro:
    "Computer science foundations, sharpened by *human-centered design* and agentic AI.",
  education: [
    {
      title: "B.Tech in Computer Science & Engineering",
      place: "UEM Kolkata · 8.07 CGPA",
      period: "2021 – 2025",
      circled: true,
    },
    {
      title: "UI/UX with Agentic AI (Adv. Certificate)",
      place: "IIT Madras Pravartak",
      period: "2026 – Present",
      circled: true,
    },
    {
      title: "Google UX Design Professional",
      place: "Google (Coursera)",
      period: "2023",
    },
    {
      title: "UI/UX & Software Engineer",
      place: "LTIMindtree · Bengaluru",
      period: "2025 – Present",
    },
  ],
  cvUrl: "/resume.pdf",
  cvNote: "open or scan updated résumé",
  languages: [],

  tools: [
    {
      name: "Figma",
      mark: "figma",
      bg: "#1e1e1e",
      fg: "#ffffff",
      note: "tokenized design systems & interactive flows",
    },
    {
      name: "Next.js",
      mark: "nextjs",
      bg: "#09090b",
      fg: "#ffffff",
      note: "Next.js 14–16 & React 19 production apps",
    },
    {
      name: "React Native",
      mark: "react",
      bg: "#0b192c",
      fg: "#61dafb",
      note: "Expo SDK 54 & 60fps Reanimated 4 gestures",
    },
    {
      name: "Gemini AI",
      mark: "gemini",
      bg: "#13131f",
      fg: "#ffffff",
      note: "LangGraph multi-agent & Vision pipelines",
    },
    {
      name: "TypeScript",
      mark: "typescript",
      bg: "#3178c6",
      fg: "#ffffff",
      note: "type-safe design-to-code handoffs",
    },
  ],
  toolNote: "hover a tool to see how I use it",
  skillsIntro:
    "Bridging UX discovery, tokenized Figma systems, and full-stack AI engineering with strict WCAG 2.1 AA accessibility.",
  skills: [
    "Token Design Systems",
    "Figma (Auto-Layout & Variants)",
    "Data-Heavy Dashboards",
    "Real-Time Dispatch & Fleet UX",
    "WCAG 2.1 AA Audits",
    "Hi-Fi Prototyping",
    "Mobile Ergonomics",
    "Maze Usability Testing",
    "React Native & Expo",
    "React.js & Next.js",
    "LangGraph & Gemini AI",
    "Design-to-Code Handoff",
  ],
  books: [
    { title: "Dark Patterns & Ethical UX", color: "#c9473b" },
    { title: "60–30–10 Rule in UI Design", color: "#2f3b52" },
    { title: "React Native for UX Designers", color: "#3d6b5e" },
    { title: "Top 6 UX Case Studies", color: "#d9a441" },
    { title: "AI vs Data Analysts", color: "#1f1f21" },
  ],
  booksNote: "essays I've written on Medium",

  projectsNote: "Five mobile & UX case studies — tap a phone to jump in",
  projects: [
    {
      name: "Sampoorn",
      tagline: "One calm health vault for the whole family.",
      kind: "UX Capstone · Health App · Expo",
      year: "2026",
      summary:
        "A bilingual (EN / हिन्दी) family health vault for multi-generational Indian households. Built from 4 contextual interviews and moderated usability testing, with [Elder Mode 1.22x and 48dp targets], a *60-second clinical snapshot* shareable by QR, and calm-violet alerts instead of panic-red.",
      challenge:
        "Make chronic care and 7-minute OPD visits manageable for seniors and the caregivers who support them.",
      note: "every usability finding shipped in the Expo build",
      stats: [
        { value: 4, label: "contextual interviews" },
        { value: 748, label: "EN / HI string pairs" },
        { value: 60, suffix: "s", label: "clinical snapshot" },
      ],
      images: [
        "/images/sampoorn/home.png",
        "/images/sampoorn/scan-verify.png",
        "/images/sampoorn/clinical-snapshot.png",
      ],
      screens: ["ui", "ui", "ui"],
      accent: "#1e3a6e",
      tag: "Elder Mode + Hindi",
      href: "https://www.behance.net/gallery/259870915/Sampoorn-health-app",
    },
    {
      name: "FlowWise",
      tagline: "Offline-first money clarity with Gemini nudges.",
      kind: "React Native · Expo SDK 54",
      year: "2025",
      summary:
        "Shipped a cross-platform fintech app with React Native and SQLite for zero-latency offline tracking. Built [single-handed dark-mode ergonomics], 60fps Reanimated 4 gestures, and *contextual Gemini spending nudges*.",
      challenge:
        "Turn raw transaction clusters into calm monthly nudges that work completely offline.",
      note: "real mobile screens from my Figma & Expo build",
      stats: [
        { value: 60, suffix: "fps", label: "Reanimated gesture UI" },
        { value: 0, suffix: "ms", label: "offline query lag" },
      ],
      images: [
        "/images/flowwise/home.png",
        "/images/flowwise/insights.png",
        "/images/flowwise/spending.png",
      ],
      screens: ["ui", "ui", "ui"],
      accent: "#6366f1",
      tag: "60fps native",
      href: "https://www.behance.net/gallery/247562999/Flow-Wise-Case-Study",
    },
    {
      name: "Zomato Group",
      tagline: "Group food ordering, minus the split-bill chaos.",
      kind: "UX Research · Mobile App",
      year: "2025",
      summary:
        "Ran 5 discovery interviews and 2 rounds of Maze usability testing to fix group food ordering. Designed 22 mobile screens with [per-person budget caps] and an *admin-locked split payment flow* across 3 interaction journeys.",
      challenge:
        "Cut group coordination time while keeping everyone's dietary picks and budgets separate.",
      note: "validated over 2 Maze test rounds",
      stats: [
        { value: 96, suffix: "%", label: "task success (up from 83%)" },
        { value: 9, suffix: "m", label: "coordination (down from 25m)" },
        { value: 22, label: "mobile screens" },
      ],
      images: [
        "/images/zomato/invite-link.png",
        "/images/zomato/same-restaurant.png",
        "/images/zomato/group-map.png",
      ],
      screens: ["ui", "ui", "ui"],
      accent: "#e23744",
      tag: "Maze tested",
      href: "https://www.behance.net/gallery/250727725/Zomato-Group-Order",
    },
    {
      name: "SprintMart",
      tagline: "Shared household carts without the awkward split.",
      kind: "UX Case Study · Quick Commerce",
      year: "2025",
      summary:
        "Designed a 28+ screen native grocery flow solving financial friction in shared flats. Architected a dual-payment model (*Admin Pays* vs. *Each Pays Own*) with [10-minute synced checkout windows], per-person budget caps, and duplicate-item alerts.",
      challenge:
        "Eliminate social awkwardness across flatmates without slowing down 10-minute delivery.",
      note: "real mobile screens from my SprintMart case study",
      stats: [
        { value: 28, suffix: "+", label: "native screens designed" },
        { value: 8, label: "flatmate interviews" },
        { value: 5, label: "hue token system" },
      ],
      images: [
        "/images/sprintmart/launch.png",
        "/images/sprintmart/home-shared-cart.png",
        "/images/sprintmart/budget-cap.png",
      ],
      screens: ["ui", "ui", "ui"],
      accent: "#10b981",
      tag: "28+ screens",
      href: "https://www.behance.net/gallery/256906947/Sprint-Mart",
    },
    {
      name: "Language Talk",
      tagline: "Speak it before you're ready.",
      kind: "UX Case Study · Mobile App",
      year: "2023",
      summary:
        "Most language apps teach words, not the nerve to say them out loud. Backed by a 27-response survey and 1:1 interviews, I designed a structured learning app around [a private AI conversation partner] — pairing safe, non-judgmental feedback with *visible daily streaks*.",
      challenge:
        "Build a judgment-free place to practice speaking out loud before ever facing a real person.",
      note: "100% of respondents wanted conversation practice",
      stats: [
        { value: 27, label: "survey respondents (18–40)" },
        { value: 100, suffix: "%", label: "wanted speaking practice" },
        { value: 93, suffix: "%", label: "preferred structured lessons" },
      ],
      images: [
        "/images/languagetalk/splash.png",
        "/images/languagetalk/community.png",
        "/images/languagetalk/achievements.png",
      ],
      screens: ["ui", "ui", "ui"],
      accent: "#1c4a26",
      tag: "27 surveyed",
      href: "https://www.behance.net/gallery/228975237/Language-Talk-(-Language-learning-App-)",
    },
  ],

  webTitle: "Web & Mac.",
  webNote: "Native macOS utilities, live AI tools & local-first builds",
  webApps: [
    {
      name: "CleanerMac",
      kind: "Native macOS App · Swift 6 & SwiftUI",
      year: "2026",
      frame: "mac",
      status: "Open Source · arm64",
      media: "/images/web/cleanermac-walkthrough.gif",
      summary:
        "Local-only macOS 14+ disk-hygiene utility built in Swift 6 and SwiftUI for Apple Silicon. Finds SHA-256 duplicates, oversized files, and dead app leftovers with a live preview inspector, Trash-first reversibility, and Dry-Run simulation.",
      tags: ["Swift 6", "SwiftUI", "macOS 14+", "Apple Silicon", "SHA-256"],
      githubHref: "https://github.com/Anubhx/cleaner-mac",
      accent: "#3b82f6",
    },
    {
      name: "Career Ledger",
      kind: "Local-First AI Workspace · Next.js & FastAPI",
      year: "2026",
      frame: "browser",
      status: "Local · Pre-release",
      media: "/images/web/career-ledger-demo.gif",
      url: "localhost:3000 — Career Ledger",
      summary:
        "Evidence-grounded career operations workspace: one verified fact library, role variants, deterministic claim-validated 1-page LaTeX resumes, explainable 6-factor job matching, and an explicit human-approval gate on every submission.",
      tags: ["Next.js", "FastAPI", "SQLite", "Tectonic LaTeX", "Playwright"],
      accent: "#7d84ef",
    },
    {
      name: "Clarity",
      kind: "Multi-Doc RAG Design Research Assistant · Next.js 14",
      year: "2025",
      frame: "browser",
      status: "Live",
      media: "/images/web/clarity.png",
      url: "withclarity.vercel.app",
      summary:
        "RAG-powered design research assistant for querying PRDs, user notes, and competitive analyses in natural language. Surfaces cited answers, contradiction detection, and PRD gap checks backed by Supabase pgvector, DeepSeek, and Gemini.",
      tags: ["Next.js 14", "Supabase pgvector", "DeepSeek", "Gemini", "Clerk"],
      liveHref: "https://withclarity.vercel.app/",
      githubHref: "https://github.com/Anubhx/Clarity",
      accent: "#6366f1",
    },
    {
      name: "Rootline",
      kind: "Evidence-First Incident Copilot · Next.js & FastAPI",
      year: "2026",
      frame: "browser",
      status: "Live demo",
      media: "/images/web/rootline-demo.gif",
      url: "rootline-byanubhav.vercel.app",
      summary:
        "Incident investigation copilot where every conclusion cites a real record and \"inconclusive\" is a valid answer. Code does the time correlation and arithmetic, a verifier rejects any claim without a real evidence ID, and write actions wait for a role-gated approval with an audit trail. Replays recorded runs on synthetic data.",
      tags: ["Next.js 16", "FastAPI", "LangGraph", "Postgres + pgvector", "Playwright"],
      liveHref: "https://rootline-byanubhav.vercel.app/",
      githubHref: "https://github.com/Anubhx/Rootline",
      accent: "#0f766e",
    },
    {
      name: "Contrast",
      kind: "Design & Accessibility Auditor · Next.js 14",
      year: "2025",
      frame: "browser",
      status: "Live",
      media: "/images/web/contrast-demo.gif",
      url: "getcontrast.vercel.app",
      summary:
        "Public web tool that audits any live URL for design quality and WCAG accessibility compliance. Returns a scored, shareable report covering color contrast, typography consistency, alt-text coverage, and spacing without burying designers in developer jargon.",
      tags: ["Next.js 14", "Supabase", "Tailwind CSS", "Framer Motion", "Axe Core"],
      liveHref: "https://getcontrast.vercel.app",
      githubHref: "https://github.com/Anubhx/Contrast",
      accent: "#6366f1",
    },
  ],

  factsNote: "the highlights in the margins",
  facts: [
    { doodle: "pencil", text: "Published 5+ UX & React Native essays on Medium" },
    { doodle: "book", text: "Studying Agentic AI & UX at IIT Madras Pravartak" },
    { doodle: "globe", text: "Designing across 4 enterprise domains at LTIMindtree" },
    { doodle: "heart", text: "Strict W3C WCAG 2.1 AA accessibility advocate" },
    { doodle: "coffee", text: "Led a 4-person design team for 1,000+ Ecstasia attendees" },
    { doodle: "mountain", text: "17+ shipped projects across mobile, SaaS & agentic AI" },
  ],

  thanks: "Thank you",
  email: "anubhav0427@gmail.com",
  links: [
    { label: "Behance", href: "https://www.behance.net/anubhavraj1" },
    { label: "GitHub", href: "https://github.com/Anubhx" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/anubhx/" },
    { label: "Medium", href: "https://medium.com/@anubhxv" },
  ],
  letter:
    "I care about products that feel effortless on the surface because the research, tokens, and engineering underneath were done with rigor.\n\nFrom 28-screen mobile case studies to multi-agent AI systems and React Native apps, I like closing the gap between design intent and production code.\n\nIf you're building something ambitious and want a designer who can both run the discovery and ship the UI, let's talk.",
  signature: "Anubhav Raj",
}
