import type { CaseStudy } from "@/types/caseStudy";

export const sampoornCaseStudy: CaseStudy = {
  slug: "sampoorn",
  homeIndex: 0,
  title: "Sampoorn",
  tagline:
    "One calm, bilingual (EN / हिन्दी) health vault turning *scattered WhatsApp prescriptions* and home vitals into [60-second doctor summaries] and senior-friendly routines.",
  coverImage: {
    src: "/case-studies/sampoorn/home-elder-mode.png",
    alt: "Sampoorn Auto 60+ Elder Mode home screen showing Father (Ramesh Raj), calm violet elevated BP card, 1/2 doses taken counter, Listen audio button, and bottom-anchored primary actions",
    width: 780,
    height: 1688,
  },
  year: "2026",
  role: "Lead Product Designer & Prototype Engineer",
  duration: "UX Capstone · 64 Frames (190 Interactions)",
  team: "Solo (Research, Design System, Figma & Live Hosted Prototype)",
  tools: ["Figma", "React Native / Web Prototype", "Expo Speech TTS", "TypeScript", "WCAG AAA"],
  platform: "iOS & Android · Live Prototype (sampoorn-prototype.vercel.app)",
  industry: "Consumer Healthcare",
  accent: "#1e3a6e",
  liveUrl: "https://sampoorn-prototype.vercel.app",
  behanceUrl: "https://www.behance.net/gallery/259870915/Sampoorn-health-app",

  tldr:
    "Multi-generational Indian families manage chronic care across crumpled prescriptions, unlabelled WhatsApp forwards, and paper BP logs, then walk into [7 to 10 minute outpatient visits] unable to reconstruct history. Grounded in published Indian clinic surveys, a 6-product benchmark, *4 incident-anchored household interviews*, and ~5 moderated usability sessions, I designed a bilingual (English / हिन्दी) vault with [50/50 split OCR verification], calm-violet vitals, Auto 60+ Elder Mode (`1.22×` scale + `48dp` targets + speech), and a [60-second QR + offline PDF] clinical brief.",

  metrics: [
    { value: "4 + 5", label: "Interviews & usability tests", note: "Ages 21–60 across 4 cities + audits" },
    { value: "425+", label: "Clinical survey evidence base", note: "BMC HSR, Cureus n=250 & IEEE studies" },
    { value: "737+", label: "EN / हिन्दी verified strings", note: "Zero clipping · WCAG AAA contrast" },
  ],

  problem: {
    summary:
      "During fast 7–10 minute Indian OPD consultations (where physicians see 50–80 patients daily), adult caregivers spend *30 to 45 minutes the night before* digging through WhatsApp attachments like `IMG_4829.jpg` and `Report_1.pdf`. Meanwhile, older parents face tiny `32dp` English chips and [panic-red BP banners].",
    businessContext:
      "A 2026 BMC Health Services Research study of 425 outpatients in Agra found digital locker adoption was only [23.96%], blocked by language difficulty (64.0%), app complexity (65.6%), and OTP hesitation (60.0%). Existing platforms treat care as single-user file storage rather than *shared family coordination*.",
    points: [
      "Over 70% of Indian outpatient prescriptions remain handwritten, and 80.8% of sampled pharmacists reported poor legibility, yet lockers hide original scans behind blind AI.",
      "Caregivers fear critical extraction mistakes (e.g., [1-0-1 dose misread as 1-0-0]) and accidentally filing Mother's report under Father's profile.",
      "Bright red 'danger' vitals screens spike patient anxiety and blood pressure among seniors instead of suggesting [calm next steps].",
      "Hospital basement OPDs suffer dead cell zones, breaking cloud-only health links right when the doctor needs trends.",
    ],
  },

  goals: {
    intro:
      "Build [supervised AI interaction] where the assistant reduces manual effort without replacing human judgment, keeping proof visible and both caregivers and 60+ seniors confident.",
    objectives: [
      "Unify prescriptions, labs, and home BP/Ultrahuman telemetry into one contact-bound timeline keyed to [Father (Ramesh Raj)] and [Mother (Savitri Devi)].",
      "Keep the original handwritten slip pinned in a *50/50 dual-pane check* with amber low-confidence highlights and a manual fallback.",
      "Replace panic red with a [calm violet trend surface] (`#6E48B8`) pairing a 14-day curve with one concrete action: rest 15 minutes and re-measure.",
      "Trigger Auto 60+ Elder Mode at onboarding (`1.22×` typography, `≥48dp` targets, visible `1/2 doses taken` counts, and EN/हिन्दी voice read-aloud).",
    ],
    successMetrics: [
      "60-Second Clinical Brief shareable via a [15-minute revocable QR pass] (`SMP-9821`) plus one-tap offline PDF export for clinic basements.",
      "Plain, vendor-neutral AI labels (`Analyzing with AI`, `AI Clinical Summary`) with a persistent non-diagnostic notice.",
      "WCAG AAA verified text contrast across all semantic tokens (`10.83:1` deep blue, `11.41:1` violet, `8.73:1` green) with icon + shape redundancy.",
    ],
  },

  research: {
    intro:
      "Research ran in three stages before locking the system: secondary clinical/survey synthesis across 12 research questions (RQ1–RQ12), a 6-product competitive benchmark (`DRiefcase`, `Practo`, `Tata 1mg`, `Apple Health`, `Health Connect`, `Ultrahuman`), and *four 10–12 minute incident-anchored interviews*.",
    methods: [
      "BMC HSR (n=425) & Cureus (n=250) Surveys",
      "IEEE & Kerala Pharmacist Rx Audit (n=105)",
      "6-Product Competitive Benchmark",
      "4 Contextual Interviews (Pune, BLR, Kochi, Nagpur)",
      "~5 Moderated Usability Tests + 3 Audits",
    ],
    insights: [
      {
        title: "Surveys show language, complexity & scan friction block adoption",
        stat: "64% / 65.6%",
        detail:
          "BMC HSR (`n=425`, Agra) traced `23.96%` locker usage to language barriers (`64.0%`), UI complexity (`65.6%`), and OTP hesitation (`60.0%`); Cureus (`n=250`) scored scan-and-share lowest among OPD steps. *Language switching on Screen 1* directly targets this drop-off.",
        quote: {
          text: "Every time I sort papers the night before a visit, I spend [30 to 45 minutes] making sure Mother's and Father's reports aren't mixed up.",
          attribution: "Vikram Nair, 45, Family Record-Keeper · Kochi (flagged basement PDF need)",
        },
      },
      {
        title: "3 of 4 interviewees rejected blind AI OCR without original proof",
        stat: "80.8% illegible",
        detail:
          "With `>70%` handwritten Indian prescriptions and `80.8%` pharmacist legibility issues (`IEEE 2026 / Griffith 2024`), users demanded [original photos beside editable amber-flagged text] so `1-0-1` never silently turns into `1-0-0`.",
        quote: {
          text: "A request for fasting glucose took four photo attempts from paper glare. The app must [flag uncertain handwriting], never guess silently.",
          attribution: "Ananya Sharma, 34, Remote Caregiver · Bengaluru (calls Jaipur mother twice daily)",
        },
      },
      {
        title: "4 of 4 households asked for calm guidance instead of red danger screens",
        stat: "4 / 4 unanimous",
        detail:
          "Both seniors and caregivers said bright red alarms induce immediate fear. All 4 participants also requested an obvious, plain-language *'Stop Doctor Access'* switch with visible confirmation, plus `2 of 4` asking for zero non-urgent night alerts (Quiet Hours).",
        quote: {
          text: "A bright red screen frightens me right away. Give me a [calm colour] telling me to rest ten minutes, drink water, and check again.",
          attribution: "Sunita Deshmukh, 60, Older Care Recipient · Nagpur (Hindi/English interview)",
        },
      },
      {
        title: "One obvious revoke control + zero spam builds sharing trust",
        stat: "4 / 4 consent",
        detail:
          "Rohan (`21, Pune`) separates his profile from parents in Nashik and refused notification clutter, insisting the 60s summary lead with *current medicines, latest blood values, and main current issue* above everything else.",
        quote: {
          text: "I won't trust an AI reading unless the [original photo sits right next to it], and I want one clear button to stop doctor access after we leave.",
          attribution: "Rohan Kulkarni, 21, Family Tech Helper · Pune",
        },
      },
    ],
  },

  personas: {
    intro:
      "Three primary personas emerged from the interviews and physician workflow data, connected around one shared, contact-bound vault.",
    items: [
      {
        name: "Savitri Devi (62)",
        role: "Senior Care Recipient · Auto 60+ Elder Mode (हिन्दी)",
        context:
          "Retired teacher with Type 2 diabetes and hypertension; uses WhatsApp comfortably for family photos but avoids English-only medical apps without glasses.",
        painPoints: [
          "Tiny 32dp English chips and cryptic timings (`BD / HS`) cause missed bedtime tablets.",
          "Harsh red blood-pressure pop-ups elevate anxiety during routine home monitoring.",
        ],
        needs: [
          "Upfront [EN / हिन्दी switch] paired with `1.22×` scale, `48dp` tap targets, and spoken `Listen` read-aloud.",
          "Gentle *calm-violet coaching* with a 15-minute rest reminder and shared silent sync to her children.",
        ],
      },
      {
        name: "Rohan Kumar",
        role: "Remote Adult-Child Caregiver · Manages 4 Profiles",
        context:
          "Working professional coordinating his parents' cardiology and lab visits from another metro while tracking his own baseline health separately.",
        painPoints: [
          "Scrolls through hundreds of `IMG_4829.jpg` WhatsApp photos before every consultation.",
          "Worries about `Father` vs `Mother` file mix-ups when both use shared family devices.",
        ],
        needs: [
          "Mandatory [contact-bound assignment] (`Father (Ramesh Raj)`) on every scan before filing.",
          "Post-visit reminders asking whether new prescriptions or lab panels were advised after an appointment.",
        ],
      },
      {
        name: "Dr. Arjun Menon (44)",
        role: "General Physician · High-Volume 7–10 Min OPD",
        context:
          "Sees 50–80 outpatient cases a day in Kochi inside low-signal hospital consultation rooms where time permits only rapid clinical synthesis.",
        painPoints: [
          "Multi-page unindexed PDF dumps force manual questioning of active doses and adherence.",
        ],
        needs: [
          "One-screen [60-Second Clinical Brief]: active verified meds, 14-day systolic trend, `94%` adherence, and flagged labs.",
          "Fast 15-minute QR pass (`SMP-9821`) paired with instant *offline PDF* backup.",
        ],
      },
    ],
  },

  definition: {
    hmw: [
      "How might we make AI handwritten prescription extraction *verifiable at a glance* so `1-0-1` never silently turns into `1-0-0`?",
      "How might we communicate elevated home readings calmly without [panic-red hospital anxiety] for 60+ seniors?",
      "How might we compress months of fragmented visits, vitals, and lab slips into a [one-minute offline-ready] OPD handoff?",
    ],
    iaNotes: [
      "Flat 4-tab bar + centered capture hub (`Home · Visits · + Capture · Vitals · Records`): keeps every high-frequency task within *1–2 taps* without buried folders.",
      "Three scoped AI roles with strict human brakes: [Reader] (flags uncertain doses in amber beside raw photo), [Explainer] (EN/HI plain summary + audio + non-diagnostic note), and [Trend Narrator] (neutral 14-day observation).",
      "Competitive White Spaces vs `DRiefcase`, `Practo`, `Tata 1mg`, `Apple Health`, and `Ultrahuman`: unified 50/50 handwritten QA + contact-bound multi-member vault + time-limited revocable clinic brief.",
      "Recovery paths engineered across all flows: blurred-photo retake/manual edit, offline clinic PDF fallback, quiet hours muting, and *plain-wording Stop Doctor Access* confirmation.",
    ],
  },

  ideation: {
    summary:
      "Before finalizing the high-density visual tokens, low-fidelity blueprint explorations validated thumb-zone reach for the `+` capture button, tested side-by-side vs top/bottom `50/50` split panes on narrow `360dp` Android phones, and locked *contact-bound family headers* before every save.",
    notes: [
      "Top/bottom `50/50` verification beat left/right split columns because handwritten doctor lines remain readable without horizontal pinching on narrow viewports.",
      "Placed Language (`EN / हिन्दी`) and Age (`≥60 → Auto Elder Mode`) inside Entry instead of burying accessibility in sub-settings.",
    ],
    beforeAfter: {
      label: "Core Home Progression: Fragmented Labels → Contact-Bound & Age-Adaptive Home",
      before: {
        src: "/case-studies/sampoorn/home-before.png",
        alt: "Pre-iteration Home Dashboard showing bare Father pill, mismatched attendee row, and cropped medication card without dose count or voice button",
        caption: "Baseline v1: bare 'Father' pill, mismatched attendee label, cropped med card",
        width: 780,
        height: 1688,
      },
      after: {
        src: "/case-studies/sampoorn/home-family-labels.png",
        alt: "Post-iteration Home Dashboard showing explicit Me (Anubhav Raj), Father (Ramesh Raj), Mother (Savitri Devi) pills, matching visit attendee, 1/2 doses counter and Listen CTA",
        caption: "Post-iteration: explicit Relation (Name) binding, 1/2 dose ratio & Listen TTS",
        width: 780,
        height: 1688,
      },
    },
    gallery: [
      {
        src: "/case-studies/sampoorn/onboarding-vault.png",
        alt: "Family Vault Builder onboarding screen binding Father (Ramesh Raj, 67) and Mother (Savitri Devi, 62) with Auto Elder 60+ indicators",
        caption: "01 · Contact-Bound Family Vault Setup",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/rx-analyzing.png",
        alt: "Full-screen AI extraction progress state reading Extracting Prescription Details with generic vendor-neutral wording",
        caption: "02 · Scoped AI Reader Progress",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/rx-dual-verify.png",
        alt: "50/50 Dual Verification screen pinning the physical doctor Rx on top and editable dose fields with amber 84% confidence alert below",
        caption: "03 · 50/50 Dual Verification (Original + Editable)",
        width: 780,
        height: 1688,
      },
    ],
  },

  designSystem: {
    summary:
      "Built on calm clinical contrast (`WCAG AAA` verified across primary foreground/background pairs) paired with *shape + icon redundancy* so states are never communicated by hue alone, then automatically scaled in [Elder Mode 1.22×] with Fitts's Law `≥48dp` bottom targets.",
    typography: [
      {
        role: "Display, Cards & Vitals Numerals",
        specimen: "Outfit + Tabular Numerals (16–40px · 600 wt)",
        note: "Tabular numerals prevent layout jump on live BP logs; scales cleanly by 1.22× in Elder Mode",
      },
      {
        role: "Clinical Body & Devanagari Parity",
        specimen: "Outfit / Noto Sans Devanagari (never below 16px)",
        note: "All 737+ EN/हिन्दी string pairs checked against longest Devanagari phrasing with zero clipping",
      },
      {
        role: "Adaptive Elder Accessibility Tier",
        specimen: "1.22× Type Scale · ≥48×48dp Targets · 22 Stroke Icons",
        note: "Uniform 2px stroke outline icons paired with semantic status hues and Expo Speech read-aloud",
      },
    ],
    colors: [
      {
        name: "Deep Trust Blue (WCAG 10.83:1)",
        value: "#1F3C70",
        usage: "Primary navigation, verified patient headers, and bottom-anchored CTAs (#ABC4EB ramp)",
      },
      {
        name: "Calm Caution Violet (WCAG 11.41:1)",
        value: "#6E48B8",
        usage: "Replaces panic red on elevated vitals (+12 mmHg BP drifts) with gentle rest guidance (#BCA9ED)",
      },
      {
        name: "Reassurance Green (WCAG 8.73:1)",
        value: "#3E8F2B",
        usage: "Confirmed medication doses taken, 94% adherence badges, and verified lab pills (#BDEEAD)",
      },
      {
        name: "Amber Verification Flag",
        value: "#8A5A00",
        usage: "Low-confidence OCR dose highlights (e.g. 84% confidence) requiring human confirmation",
      },
    ],
  },

  testing: {
    summary:
      "After discovery interviews, moderated usability testing was conducted with [~5 male participants across age groups] (including a `~60-year-old` senior evaluating the app for himself and his wife, plus a `~25-year-old` caregiver), followed by 3 structured expert audits. Every test finding shipped directly as visible UI evidence below.",
    iterations: [
      {
        title: "Finding 1 · Older Users Needed Auto 60+ Elder Mode, Dose Ratio & Spoken Voice (`~60M Tester & Wife`)",
        finding:
          "The ~60-year-old tester found the baseline `1.0×` cards and tiny controls tiring without reading glasses, asked for a visible *taken/scheduled dose counter*, stronger color+icon coding, and automatic support for older users.",
        change:
          "Added automatic [60+ Elder Mode] at onboarding (`1.22×` typography, `48×48dp` targets, bottom-anchored primary CTAs), live `1/2 doses taken` counter badges, icon+hue pills, and spoken `Listen` read-aloud (`Expo Speech`).",
        why: "Eliminates hunting inside nested accessibility menus while keeping Standard `1.0×` layouts untouched for younger caregivers.",
        before: {
          src: "/case-studies/sampoorn/home-before.png",
          alt: "Before testing: standard 1.0x Home screen with small chips, cramped medication card cropped at bottom, and no dose ratio or Listen button",
          caption: "Before: 1.0× card density, cropped meds row, no Listen TTS or dose count",
          width: 780,
          height: 1688,
        },
        after: {
          src: "/case-studies/sampoorn/home-elder-mode.png",
          alt: "After iteration: Auto Elder Mode for Ramesh Raj (67) featuring 1.22x scaling, 1/2 doses taken badge, 48dp Listen & Taken buttons, and bottom CTAs",
          caption: "After: Auto 60+ Elder Mode (1.22× type, 1/2 counter, 48dp Listen & primary CTAs)",
          width: 780,
          height: 1688,
        },
      },
      {
        title: "Finding 2 · Screen-1 Bilingual English / हिन्दी Architecture (`~60M Tester & Non-English Seniors`)",
        finding:
          "An English-only launch flow locked out Hindi-first seniors identified in both our Nagpur interview and BMC HSR (`64%` language barrier) data.",
        change:
          "Built an instant [English / हिन्दी language selector] right on the opening onboarding slide alongside full bilingual copy across `737+` string pairs, zero Devanagari clipping checks, and `ta/te/bn/mr` regional expansion slots.",
        why: "Makes mother-tongue readability the default entry experience rather than a buried post-login toggle.",
        before: {
          src: "/case-studies/sampoorn/onboarding-before.png",
          alt: "Before testing: English-only Slide 1 onboarding screen with no upfront language switch",
          caption: "Before: English-only welcome slide with no language selector",
          width: 780,
          height: 1688,
        },
        after: {
          src: "/case-studies/sampoorn/onboarding-hindi.png",
          alt: "After iteration: Opening slide featuring top English / हिन्दी pill toggle and complete crisp Hindi copy without text clipping",
          caption: "After: Upfront EN / हिन्दी switcher on Screen 1 with verified Devanagari fit",
          width: 780,
          height: 1688,
        },
      },
      {
        title: "Finding 3 · Bilingual 60s Brief & Vendor-Neutral AI Wording (`5 Strings Fixed`)",
        finding:
          "Vendor model names (`Gemini`) on progress notices and timeline cards confused older participants, and seniors wanted the doctor's 60-second brief localized with clear voice guidance and zero diagnostic claims.",
        change:
          "Replaced all 5 technical model mentions with plain phrasing (`Analyzing with AI`, `AI Clinical Summary`) + explicit *non-diagnostic notice*, and localized the entire 60-Second Snapshot + Listen flow into natural Hindi (`क्लिनिकल सारांश`).",
        why: "Everyday trust comes from transparent disclaimers and understandable wording, never exposed AI brand names.",
        before: {
          src: "/case-studies/sampoorn/clinical-snapshot-en.png",
          alt: "English 60-Second Clinical Snapshot showing Savitri Devi's verified meds and 14-day BP drift curve",
          caption: "Before (EN-only brief): single-language 60s summary without Hindi parity",
          width: 780,
          height: 1688,
        },
        after: {
          src: "/case-studies/sampoorn/clinical-snapshot-hi.png",
          alt: "After iteration: Full Hindi 60-Second Clinical Snapshot with non-diagnostic AI notice, सुनें TTS button, QR pass and offline PDF actions",
          caption: "After: Bilingual 60s Clinical Brief in हिन्दी + सुनें TTS + non-diagnostic notice",
          width: 780,
          height: 1722,
        },
      },
      {
        title: "Finding 4 · Unified `Relation (Name)` Identity Labels & Post-Visit Prompt (`~25M Tester + 10 Screens`)",
        finding:
          "Bare `Father` pills hid whose record was active (and one visit card even mismatched the attendee); after a completed OPD consultation, Visits didn't prompt to log newly prescribed medicines or lab tests.",
        change:
          "Shipped a shared [Relation (Name)] helper (`Father (Ramesh Raj)`, `Mother (Savitri Devi)`) consistently across 10 screens, plus a dedicated *Post-Visit Follow-up* card asking if new Rx or lab panels were ordered.",
        why: "Eliminates cross-family filing mistakes and closes the record-drift gap Ananya highlighted between appointments.",
        before: {
          src: "/case-studies/sampoorn/visits-before.png",
          alt: "Before testing: Visits & Schedules Visited tab showing bare Father pill and static records without post-visit Rx prompt",
          caption: "Before: bare 'Father' label with no post-consultation scan or lab follow-up",
          width: 780,
          height: 1688,
        },
        after: {
          src: "/case-studies/sampoorn/visits-post-followup.png",
          alt: "After iteration: Visits tab with explicit Father (Ramesh Raj) pill and structured Post-Visit Follow-up card with Scan / Upload New Rx CTA",
          caption: "After: 'Father (Ramesh Raj)' binding + 3-point Post-Visit Follow-up prompt",
          width: 780,
          height: 1688,
        },
      },
    ],
  },

  finalSolution: {
    summary:
      "The complete hosted prototype (`sampoorn-prototype.vercel.app`) integrates every research rule and usability fix across 4 core tabs, bilingual Hindi/English parity, Auto 60+ Elder Mode, `50/50` verification, calm-violet telemetry, and revocable clinical sharing, showcased below without modal overlays.",
    screens: [
      {
        src: "/case-studies/sampoorn/home-family-labels.png",
        alt: "Home Dashboard with contact-bound member selector, elevated calm-violet BP banner, upcoming Dr. Farhan Kabir visit, and dose tracker",
        caption: "01 · Home: Contact-Bound Family Filter",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/home-elder-mode.png",
        alt: "Elder Mode home dashboard for Ramesh Raj (67) with 1.22x type, 48dp Listen and Taken buttons, and bottom CTAs",
        caption: "02 · Home: Auto 60+ Elder Mode (1.22×)",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/rx-dual-verify.png",
        alt: "50/50 Dual Verification showing original doctor Rx lines paired with editable medicine fields and 84% confidence flag",
        caption: "03 · Scan: 50/50 Evidence Verification",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/vitals-elevated-152-94.png",
        alt: "Vitals & Telemetry screen uniting Ultrahuman Ring sleep/HRV metrics with 152/94 BP reading framed in calm violet",
        caption: "04 · Vitals: Ring Sync + Calm Violet BP",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/visits-post-followup.png",
        alt: "Visits tab showing post-consultation prompt asking whether new Rx or lipid/HbA1c tests were advised",
        caption: "05 · Visits: Post-OPD Follow-Up Loop",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/records-timeline.png",
        alt: "Chronological health records timeline with family member pills and non-diagnostic AI clinical summaries",
        caption: "06 · Records: Verified Family Timeline",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/clinical-snapshot-elder.png",
        alt: "60-Second Clinical Snapshot in Elder 1.22x mode displaying 14-day morning BP drift curve, 94% adherence, Listen TTS, and QR pass CTA",
        caption: "07 · 60s Clinical Snapshot (Doctor Brief)",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/consent-qr-pass.png",
        alt: "Access & Consent Control showing active 15-minute consultation QR pass (SMP-9821) and plain-language Stop Doctor Access button",
        caption: "08 · Consent: 15m QR + Stop Access",
        width: 780,
        height: 1688,
      },
      {
        src: "/case-studies/sampoorn/profile-elder-settings.png",
        alt: "Accessibility & Settings screen with Elder Mode 60+ toggle, English/Hindi switch, ta/te/bn/mr language roadmap, and Bound Family Vault",
        caption: "09 · Accessibility: Elder 60+ & 6 Languages",
        width: 780,
        height: 1688,
      },
    ],
  },

  results: {
    summary:
      "Every finding from the [4 household interviews, ~5 usability tests, and 3 expert self-audits] shipped into the interactive Figma file and live hosted prototype (`sampoorn-prototype.vercel.app`), proving that calm, evidence-first AI can serve both caregivers and 60+ parents on one shared record.",
    outcomes: [
      { value: "4 / 4", label: "Usability findings resolved", note: "Elder Mode, Hindi, AI copy, Relation (Name)" },
      { value: "10.8:1", label: "Minimum primary contrast", note: "WCAG AAA verified across palette" },
      { value: "190", label: "Linked prototype flows", note: "64 Figma frames + live React prototype" },
    ],
    learnings: [
      "Trust comes from [visible evidence]: participants accepted AI extraction only when the original handwritten scan stayed pinned above editable fields.",
      "Colour carries *clinical emotion*: all 4 interviewees independently asked to replace warning red with calm violet + a resting next step.",
      "Accessibility belongs in onboarding: triggering [Elder Mode & हिन्दी] from age and launch screen prevents hiding inclusivity inside settings.",
      "Consultations don't end at the clinic door: prompting after completed visits stops prescription drift between hospitals.",
    ],
    differently: [
      "Study Limitations & Next Validation: our directional sample (`n=4` interviews, `~5` male testers) and simulated AI/OTP prototype states now need a formal post-iteration *System Usability Scale (SUS) survey* and timed task benchmark with target families (including women caregivers and seniors).",
      "Ship the remaining 3 interview backlog requests: direct call parent / message doctor button on BP alert cards, explicit chief-complaint line atop the 60s Brief, and clearer evening tablet details.",
    ],
    nextSteps: [
      "Expand regional voice and UI localization slots (`தமிழ் · ta`, `తెలుగు · te`, `বাংলা · bn`, `मराठी · mr`) and ABHA consent integration.",
    ],
  },
};
