import type { CaseStudy } from "@/types/caseStudy";

export const flowwiseCaseStudy: CaseStudy = {
  slug: "flowwise",
  homeIndex: 1,
  title: "FlowWise",
  tagline:
    "Personal finance for young Indian professionals who feel *ashamed of opening their bank app*, replacing dense spreadsheets with [calm, plain-language clarity].",
  coverImage: {
    src: "/case-studies/flowwise/Home.png",
    alt: "FlowWise OLED dark-mode home dashboard showing total balance ₹70,000, April budget progress bar at 51% On track, quick actions, and recent transactions",
    aspectRatio: "9 / 19.5",
    width: 390,
    height: 844,
  },
  year: "2026",
  role: "UX/UI Designer & React Native Engineer",
  duration: "End-to-End Capstone & Expo Build",
  team: "Solo (Discovery, Design System, 14 Screens & React Native App)",
  tools: ["Figma", "React Native", "Expo", "SQLite", "Clerk Auth", "Gemini AI"],
  platform: "iOS & Android · 375×812 OLED Canvas",
  industry: "Personal Finance / FinTech",
  accent: "#6366f1",
  behanceUrl: "https://www.behance.net/gallery/247562999/Flow-Wise-Case-Study",

  tldr:
    "Most finance apps are built by people who already understand money, for people who already understand money. After talking with young Indian first-jobbers, I found the real blocker is not budgeting math, it is [emotional avoidance]. I built a token-first OLED dark design system, compressed onboarding into under 90 seconds, stripped expense logging down to a *five-second numpad loop*, and designed the [Money Mood Score] inside a live React Native + SQLite + Gemini AI build running at ₹0/month.",

  metrics: [
    { value: "14", label: "Screens designed end-to-end", note: "Across 5 core user flows" },
    { value: "5s", label: "Expense logging core loop", note: "Custom numpad saves ~60 taps/mo" },
    { value: "0–100", label: "Money Mood Score", note: "Objective data + Sunday check-in" },
  ],

  problem: {
    summary:
      "The market already has Mint, YNAB, Walnut, and Money Manager, yet young Indian earners still avoid tracking their money. Talking to engineers, designers, and copywriters in their first jobs revealed that opening a finance app feels like *checking a grade you already know is bad*.",
    businessContext:
      "First-jobbers aged 22–28 living in PGs or shared flats across Bengaluru, Mumbai, Hyderabad, and Delhi are not financially illiterate; they are [financially unconfident]. Illiteracy needs textbooks; unconfidence needs a non-judgmental mirror.",
    points: [
      "Avoidance: Users install trackers and abandon them because raw red deficits [confirm anxiety] instead of offering guidance.",
      "Overwhelm: Multi-axis charts and unlabelled projections on first open feel like *information density without context*.",
      "Disconnected numbers: Seeing '-₹6,000 for rent' or '₹12,000 spent' means nothing without *plain-language benchmarks* telling you whether that is okay.",
    ],
  },

  goals: {
    intro:
      "Resolve the central tension: [reduce financial anxiety] at midnight while still giving young earners accurate tracking, goal momentum, and actionable weekly insights.",
    objectives: [
      "Answer 'Am I okay this month?' within *two seconds of opening* using traffic-light status verdicts ('On track', 'Watch out', 'Over budget').",
      "Launch 100% of new users onto the dashboard in under 90 seconds with [three skippable onboarding steps].",
      "Compress daily expense capture to *under five seconds* with a custom single-handed numpad and optional sequencing.",
      "Humanise numbers through the weekly [Money Mood Score], combining 70 objective points with a passive Sunday emotional check-in.",
    ],
    successMetrics: [
      "Eliminate iOS/Android keyboard layout switching (saves [~60 unnecessary taps per month] at daily logging frequency).",
      "Zero blocking pop-ups or shaming notifications, keeping every reflection passive inside the Insights tab.",
      "Complete token-first dark design system (6 semantic colours, 8 type steps, 4pt grid, 47 custom stroke icons) shipped in an offline-first ₹0/month stack.",
    ],
  },

  research: {
    intro:
      "Before touching Figma, I conducted informal discovery conversations with young professionals (software engineers, designers, and copywriters aged 22–28 in their first or second jobs across Indian metros) alongside an audit of dominant personal finance apps.",
    methods: [
      "First-Jobber Discovery Interviews (22–28 yrs)",
      "Emotional Relationship & Avoidance Audit",
      "Friction & Tap-Count Flow Benchmarking",
      "Progressive Disclosure IA Mapping",
    ],
    insights: [
      {
        title: "Avoidance beats every feature list",
        stat: "Emotional UX",
        detail:
          "Users rarely abandoned finance apps because a chart was missing; they stopped opening them because every session triggered *subtle guilt and homework fatigue*.",
        quote: {
          text: "I have Walnut installed. I've opened it twice in six months. [Both times I felt worse after.]",
          attribution: "24-year-old Engineer · Bengaluru",
        },
      },
      {
        title: "First-open data dumps cause instant close-outs",
        stat: "Overwhelm",
        detail:
          "Showing net worth curves, multi-series bars, and unrequested categories on Screen 1 turns insight into noise for anyone still calibrating their [first monthly salary cycle].",
        quote: {
          text: "There are too many numbers. I don't know what's good and what's bad. *I close it.*",
          attribution: "23-year-old Designer · Mumbai",
        },
      },
      {
        title: "Raw rupee totals lack human meaning",
        stat: "Verdict > Figure",
        detail:
          "Showing '-₹12,000' without budget context leaves the brain guessing. Replacing raw ratios with *'51% used · On track'* lets color and copy settle anxiety before numbers do.",
        quote: {
          text: "My app tells me I spent ₹12,000 last month. Is that good? Bad? [I have no idea.]",
          attribution: "25-year-old Copywriter · Hyderabad",
        },
      },
    ],
  },

  personas: {
    intro:
      "Rather than an abstract composite, FlowWise is anchored around the real metro first-jobber I observed daily, earning ₹30,000–₹70,000/month while adjusting to PG rent, UPI impulse spends, and late-night phone habits.",
    items: [
      {
        name: "Ananya (24)",
        role: "Software Engineer · First Job in Bengaluru",
        context:
          "Earns ₹40,000/month living in a Koramangala PG, sends money home, and wants to fund a Goa trip and emergency cushion while checking finances [late at night after work] on OLED mobile.",
        painPoints: [
          "Treats spreadsheets like homework; legacy banking apps feel clinical, bright, and confusing.",
          "Mental model is simply *salary minus rent minus food minus whatever happens*, leaving month-end surprises.",
          "Checks Instagram ten times a day but dreads opening her bank balance.",
        ],
        needs: [
          "A [rewarding first impression] that immediately states 'On track' without accounting jargon.",
          "Three-step skippable onboarding so she is never gated behind mandatory bank credentials.",
          "OLED dark surfaces (#0D0F14) designed specifically for *11pm low-light check-ins*.",
        ],
      },
      {
        name: "Rohan (25)",
        role: "Freelancer & Early-Career Earner · Mumbai / Hyderabad",
        context:
          "Tracks 6–10 daily UPI micro-spends (tea, auto, dinner, groceries) and needs [zero-friction logging] plus an honest non-judgmental read on weekend splurges.",
        painPoints: [
          "Multi-field expense forms with mandatory notes and native keyboard switching make him abandon logging by Day 3.",
          "Harsh red alert banners or push demands feel preachy during unexpected medical or travel weeks.",
        ],
        needs: [
          "Instant custom numpad that records an expense in [five seconds flat] with 'Today' pre-filled.",
          "A *Money Mood Score* where personal context (+/-10 self-report) sits beside objective budget data.",
        ],
      },
    ],
  },

  definition: {
    hmw: [
      "How might we build a finance experience that [reduces anxiety at midnight] while delivering honest spending, goal, and budget tracking?",
      "How might we turn scattered UPI totals into *two-second reassurance* ('On track · ₹9,813 left') rather than raw spreadsheet guilt?",
      "How might we design a five-second expense capture flow that [feels natural] instead of feeling like filling in a form?",
    ],
    iaNotes: [
      "Four high-frequency tabs only: [Home · Spend · Goals · Insights]. Profile is a monthly-at-best destination, so keeping it tucked behind the header avatar reclaims prime bottom-bar space.",
      "Consistent *three-level drill-down* across every flow: Summary View (Home / Spend tabs) → Category Breakdown → Item View (individual transaction detail with Reference ID & Share/Delete actions), always one tap back.",
      "Linear six-screen onboarding with zero dead ends and explicit *Skip for now* exits on bank linking and budget suggestions, because partial day-one data beats 80% abandonment.",
      "Signature [Money Mood Score (0–100)]: 70 points for days within budget (10 pts/day) + 10 pts for goal deposits + 10 pts for zero 2x spending spikes + +/-10 subjective weekly Sunday check-in (Rough / Okay / Good / Great).",
    ],
  },

  ideation: {
    summary:
      "Explored [progressive disclosure] across onboarding, dashboard reassurance, and logging velocity. Instead of branching trees or multi-screen transaction wizards, every screen answers *exactly one question* cleanly before letting users drill deeper.",
    notes: [
      "Onboarding compression: Cut setup to 3 lightweight choices (Profile persona, Optional SBI/HDFC/ICICI/Axis bank sync, Suggested budget limits auto-scaled from ₹40,000 take-home) so every user lands on Home in under 90 seconds.",
      "Chart selection: Chose a 68%-cutout donut ring over bar charts on Spending so users grasp *housing proportion at a glance* without decoding Y-axes.",
      "Passive Sunday ritual: Chose an inline Insights check-in card over intrusive modals so self-reflection remains *autonomous and stress-free*.",
    ],
    gallery: [
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%201.png",
        alt: "FlowWise welcome screen reading Money that works for you with live ₹70,000 balance preview card and Get Started CTA",
        caption: "01 · Welcome: Conversation Over Spreadsheets",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%202.png",
        alt: "FlowWise onboarding feature highlight showing Smart goals that adapt with Goa Trip and MacBook Pro cards",
        caption: "02 · Goals Preview: Adaptive Progress",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%203.png",
        alt: "Onboarding Step 1 of 3 profile setup with First jobber, Freelancer, and Student persona chips",
        caption: "03 · Step 1/3: Profile & Archetype",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%204.png",
        alt: "Onboarding Step 2 of 3 bank linking screen listing SBI, HDFC, ICICI, Axis with Skip for now option",
        caption: "04 · Step 2/3: Skippable Bank Sync",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%205.png",
        alt: "Onboarding Step 3 of 3 monthly ₹40,000 take-home input and suggested category budget limits",
        caption: "05 · Step 3/3: Smart Budget Limits",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%206.png",
        alt: "Onboarding completion confirmation reading You're all set Anubhav with Smart alerts, Money Mood score, and Auto-sync checklist",
        caption: "06 · Done: Dashboard Ready (<90s)",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
    ],
  },

  designSystem: {
    summary:
      "Built token-first before a single screen was drawn. Every surface, font step, and 4pt spacing token serves one cardinal rule: [color encodes meaning, never decoration]. Using OLED-safe `#0D0F14` instead of pure `#000000` avoids harsh halation during *late-night after-work reviews*, while electric mint (`#2AFFD6`) breaks away from sterile bank-white UIs.",
    typography: [
      {
        role: "Display & Financial Figures",
        specimen: "Syne Bold / ExtraBold (600–800 · 15–36px)",
        note: "Authoritative geometric numerals so money totals feel confident, never apologetic",
      },
      {
        role: "Instructional & Plain-Language Body",
        specimen: "DM Sans / Inter (400–600 · 11–15px)",
        note: "High-legibility x-height paired with tabular alignment for calm explanations",
      },
      {
        role: "Transaction Refs & Metadata Tags",
        specimen: "DM Mono / Monospace (400 · 10–11px)",
        note: "Crisp alignment for UPI IDs, uppercase category chips, and timestamps",
      },
    ],
    colors: [
      {
        name: "OLED Night Base",
        value: "#0D0F14",
        usage: "Primary S-00 canvas rising across 5 surface levels (#161920 → #2E3444) without glare",
      },
      {
        name: "Electric Mint",
        value: "#2AFFD6",
        usage: "Primary CTAs, income credits, healthy 'On track' badges, and active nav states",
      },
      {
        name: "Caution Amber",
        value: "#FFB547",
        usage: "Budget proximity warnings, active 51–78% utilization bars, housing accents",
      },
      {
        name: "Coral Alert",
        value: "#FF6B6B",
        usage: "Expenses, over-budget flags, and destructive Delete actions",
      },
      {
        name: "Insight Blue & Mood Purple",
        value: "#5B9BFF",
        usage: "Blue for savings/goals intelligence; paired with #A78BFF Purple for Money Mood",
      },
    ],
    annotatedScreens: [
      {
        src: "/case-studies/flowwise/Design%20System.png",
        alt: "FlowWise Design System v1.0 full specification sheet showing color palette, OLED elevation scale, Syne/Inter typography scale, 4pt grid, component library, 20px icon set, motion timings, and design principles",
        caption: "FlowWise Design System v1.0 · tokens, 47 stroke icons, components & motion curves (click to inspect)",
        aspectRatio: "3 / 4",
        width: 960,
        height: 5568,
      },
    ],
  },

  testing: {
    summary:
      "Every high-frequency interaction underwent a [tap-count and cognitive-friction audit] during design and Expo implementation, stripping redundant sequences before moving into moderated user validation.",
    iterations: [
      {
        title: "Add Expense keyboard-switch bottleneck",
        finding:
          "Default mobile numeric inputs force a two-step tap sequence (focus input → switch iOS/Android layout to numbers) and require picking a category before typing.",
        change:
          "Replaced the OS keyboard with an [always-ready custom numpad], pre-filled 'Today', demoted Notes to clearly optional, and made chip selection parallel to typing.",
        why: "Eliminates ~2 wasted taps per transaction (~60 taps saved every month) so logging feels like a five-second reflex rather than form-filling.",
      },
      {
        title: "Post-submit feedback loop",
        finding:
          "Dismissing an overlay modal after logging an expense drops users straight back onto Home without showing whether that spend actually moved the needle.",
        change:
          "Designed 'Expense Added!' as a dedicated full screen surfacing updated April budget impact (53% used · ₹9,473 left) plus a contextual [Gemini Quick Insight nudge].",
        why: "Closes the cause-and-effect loop immediately without a modal dismissal tap.",
      },
      {
        title: "Passive Sunday Money Mood ritual vs push pop-ups",
        finding:
          "Young earners with avoidance habits bristle at nagging push notifications or blocking overlays asking how they feel about spending.",
        change:
          "Anchored the weekly Rough / Okay / Good / Great check-in passively inside the Insights card so users [engage on their own terms] every Sunday.",
        why: "Behaviour change requires user autonomy, because a ritual only sticks when it waits calmly instead of interrupting.",
      },
    ],
  },

  finalSolution: {
    summary:
      "Designed [14 screens end-to-end] across the four-tab core workspace, five-second Add Expense loop, item-level transaction inspector, searchable ledger, and header-push profile, shipped natively in React Native + Expo with SQLite and Gemini nudges.",
    screens: [
      {
        src: "/case-studies/flowwise/Home.png",
        alt: "FlowWise Home screen showing Good Morning Anubhav, ₹70,000 balance, April budget 51% On track, quick actions, and recent transactions",
        caption: "01 · Home: 3-Second Reassurance",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Spending.png",
        alt: "FlowWise Spending analytics screen with Week Month Quarter filter, 68% cutout donut chart, and colour-matched category progress bars",
        caption: "02 · Spend: Proportion Donut View",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Goal.png",
        alt: "FlowWise Goals screen displaying Goa Trip 53% On track, MacBook Pro 17% In progress, and Emergency Fund 48% Priority cards",
        caption: "03 · Goals: Semantic Progress Cards",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Insights.png",
        alt: "FlowWise Insights screen featuring the 72/100 Money Mood Score card with daily Mon-Sun mood emojis and actionable Gemini nudges",
        caption: "04 · Insights: Money Mood (72/100)",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Add%20expense.png",
        alt: "FlowWise Add Expense screen with ₹340 amount, horizontal category chips, optional note, Today default, and custom dark numpad",
        caption: "05 · Add Expense: 5s Numpad Loop",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Add%20expense%202.png",
        alt: "FlowWise Expense Added confirmation screen showing 53% of April budget used and a Quick insight food spend nudge",
        caption: "06 · Instant Budget Impact + Nudge",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Add%20expense%203.png",
        alt: "FlowWise Monthly Rent transaction detail view showing -₹6,000, SBI Savings, UPI reference ID, 30% of monthly budget, note, and Edit/Share/Delete buttons",
        caption: "07 · Level-3 Transaction Detail",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/All%20transactions.png",
        alt: "FlowWise All Transactions screen with live search bar, All Income Food Housing chips, and month-grouped ledger",
        caption: "08 · Searchable Month Ledger",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
      {
        src: "/case-studies/flowwise/Profile.png",
        alt: "FlowWise header-pushed Profile screen with Pro Member badge, saved stats, linked SBI accounts, notifications toggle, and Sign Out button",
        caption: "09 · Header-Push Profile & Sync",
        aspectRatio: "9 / 19.5",
        width: 390,
        height: 844,
      },
    ],
  },

  results: {
    summary:
      "Designing for [emotional safety before feature count] turned an avoided chore into a fast, zero-cost native companion powered by Clerk Auth, offline SQLite, and contextual Gemini nudges.",
    outcomes: [
      { value: "14", label: "Screens designed & shipped", note: "Onboarding + 4 tabs + core flows" },
      { value: "₹0/mo", label: "Full stack operating cost", note: "SQLite local-first + free tier" },
      { value: "60fps", label: "Native Expo interaction loop", note: "5s capture · <90s onboarding" },
    ],
    learnings: [
      "Finance UX is *emotional UX first, functional UX second*, because solving avoidance unlocked every other screen.",
      "Understanding why users close existing apps before opening Figma saved weeks of redundant widget design.",
      "Building within a ₹0/month free-tier stack forced cleaner offline-first SQLite architecture instead of heavy API calls.",
      "A five-second capture loop executed cleanly beats a fifty-feature spreadsheet app every time.",
    ],
    differently: [
      "Run 5–7 moderated usability sessions with first-jobbers to empirically validate custom numpad speed and [Money Mood Score emotional resonance] (currently design hypotheses).",
      "Measure Step 1–3 onboarding drop-off and test whether dark/light preference toggles help daytime metro commuters.",
      "Design dedicated empty states for first-open Home before the first transaction is logged.",
    ],
    nextSteps: [
      "Bank SMS / CSV statement import plus automatic recurring detection for PG rent and EMIs.",
      "Shared PG flatmate budgets and quick voice logging ('log ₹120 for auto') via native speech APIs.",
    ],
  },
};
