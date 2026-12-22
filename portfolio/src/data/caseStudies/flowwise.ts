import type { CaseStudy } from "@/types/caseStudy";

export const flowwiseCaseStudy: CaseStudy = {
  slug: "flowwise",
  homeIndex: 1,
  title: "FlowWise",
  tagline:
    "Personal finance for young Indian professionals who feel *ashamed of opening their bank app*, replacing dense spreadsheets with [calm, plain-language clarity].",
  coverImage: {
    src: "/case-studies/flowwise/Home.png",
    alt: "FlowWise Home screen with ₹588 left to spend today in large type on mint, tomorrow's allowance of ₹1,302, a groceries limit notice, and the latest transactions",
    aspectRatio: "880 / 1913",
    phone: true,
    width: 880,
    height: 1913,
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
    "Most finance apps are built by people who already understand money, for people who already understand money. After talking with young Indian first-jobbers, I found the real blocker is not budgeting math, it is [emotional avoidance]. I built a token-first OLED dark design system, cut onboarding to three short steps, and shipped it in React Native. Then I audited my own first version and redesigned it around *one number: what you can still spend today*.",

  metrics: [
    { value: "14", label: "Screens designed end-to-end", note: "Across 5 core user flows" },
    { value: "1", label: "Number that leads Home", note: "What's left to spend today" },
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
      "Answer 'Can I spend this today?' within *two seconds of opening*, with one number and a plain verdict: left to spend, or over.",
      "Launch 100% of new users onto the dashboard in under 90 seconds with [three skippable onboarding steps].",
      "Compress daily expense capture to *under five seconds* with one sheet, the phone's own number keypad, and optional details that never block saving.",
      "Humanise numbers through the weekly [Money Mood Score], combining 70 objective points with a passive Sunday emotional check-in.",
    ],
    successMetrics: [
      "Open the number keypad directly for amounts, so logging [never starts with a keyboard switch].",
      "Zero blocking pop-ups or shaming notifications, keeping every reflection passive inside the Insights tab.",
      "Complete token-first dark design system (semantic colours, a fixed type scale, 4pt grid, one icon family) shipped in an offline-first ₹0/month stack.",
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
          "A [rewarding first impression] that says what she can still spend today, without accounting jargon.",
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
          "A single sheet where [amount, category, save] is enough, with 'Today' already picked.",
          "A *Money Mood Score* where personal context (+/-10 self-report) sits beside objective budget data.",
        ],
      },
    ],
  },

  definition: {
    hmw: [
      "How might we build a finance experience that [reduces anxiety at midnight] while delivering honest spending, goal, and budget tracking?",
      "How might we turn scattered UPI totals into *two-second reassurance* ('₹588 left to spend today') rather than raw spreadsheet guilt?",
      "How might we design a five-second expense capture flow that [feels natural] instead of feeling like filling in a form?",
    ],
    iaNotes: [
      "Four high-frequency tabs only: [Home · Spend · Goals · Insights]. Profile is a monthly-at-best destination, so keeping it tucked behind the header avatar reclaims prime bottom-bar space.",
      "Consistent *three-level drill-down* across every flow: Summary View (Home / Spend tabs) → Category Breakdown → Item View (a single transaction, with Edit and Delete), always one tap back.",
      "Linear six-screen onboarding with zero dead ends and explicit *Skip for now* exits on bank choice and budget suggestions, because partial day-one data beats 80% abandonment.",
      "Signature [Money Mood Score (0–100)]: 70 points for the share of days within budget + 10 pts for goal deposits + 10 pts for zero 2x spending spikes + +/-10 subjective weekly Sunday check-in (Rough / Ok-ish / Good / Great).",
    ],
  },

  ideation: {
    summary:
      "Explored [progressive disclosure] across onboarding, dashboard reassurance, and logging velocity. Instead of branching trees or multi-screen transaction wizards, every screen answers *exactly one question* cleanly before letting users drill deeper.",
    notes: [
      "Onboarding compression: Cut setup to 3 lightweight choices (Profile persona, Optional main bank, Suggested budget limits scaled from take-home pay) so nobody is stuck in setup before seeing Home.",
      "Chart selection: Started with a donut on Spending to show housing's share at a glance, then *replaced it with bars* in the redesign, once comparing categories mattered more.",
      "Passive Sunday ritual: Chose an inline Insights check-in card over intrusive modals so self-reflection remains *autonomous and stress-free*.",
    ],
    gallery: [
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%201.png",
        alt: "FlowWise welcome screen reading Know what you can spend today, with an example card showing ₹850 left to spend today and a Get started button",
        caption: "01 · Welcome: One Clear Promise",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%202.png",
        alt: "FlowWise onboarding screen reading Smart goals that adapt, with Goa Trip and MacBook Pro progress cards",
        caption: "02 · Goals Preview: Adaptive Progress",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%203.png",
        alt: "Onboarding step 1 of 3, profile setup, with name, email, and First jobber, Freelancer, and Student choices",
        caption: "03 · Step 1/3: Profile & Archetype",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%204.png",
        alt: "Onboarding step 2 of 3, choosing a main bank from SBI, HDFC, ICICI, and Axis, with a Skip for now option",
        caption: "04 · Step 2/3: Skippable Bank Choice",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%205.png",
        alt: "Onboarding step 3 of 3, with ₹42,000 monthly take-home entered and suggested limits for each category",
        caption: "05 · Step 3/3: Smart Budget Limits",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Ounboarding%20flow%206.png",
        alt: "Onboarding complete screen reading You're all set, Aarav, with three tips and a Go to Home button",
        caption: "06 · Done: Ready for Home",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
    ],
  },

  designSystem: {
    summary:
      "Built token-first before a single screen was drawn. Every surface, font step, and 4pt spacing token serves one cardinal rule: [color encodes meaning, never decoration]. Using OLED-safe `#0D0F14` instead of pure `#000000` avoids harsh halation during *late-night after-work reviews*, while electric mint (`#2AFFD6`) breaks away from sterile bank-white UIs.",
    typography: [
      {
        role: "Titles & Wordmark",
        specimen: "Syne SemiBold (600 · 22–30px)",
        note: "Gives screens their character. Never used for amounts, because it has no ₹ symbol",
      },
      {
        role: "Amounts",
        specimen: "DM Sans Medium (500 · up to 88px)",
        note: "One dominant figure per screen, rounded down so it never overstates what's left",
      },
      {
        role: "Body, Labels & Controls",
        specimen: "DM Sans (400–500 · 12–18px)",
        note: "Sentence case throughout, with no all-caps labels to decode",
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
        usage: "The main action, the selected tab, and Home while you're within today's allowance",
      },
      {
        name: "Caution Amber",
        value: "#FFB547",
        usage: "A category that has used 75% or more of its limit",
      },
      {
        name: "Coral Alert",
        value: "#FF6B6B",
        usage: "Only for going over, errors, and Delete. An ordinary expense stays neutral",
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
        caption: "Where it started: Design System v1.0. The type and colour rules above are the current ones (click to inspect)",
        aspectRatio: "3 / 4",
        width: 960,
        height: 5568,
      },
    ],
  },

  testing: {
    summary:
      "Once the first version was running on a phone, I [audited every screen against the job it had to do] and redesigned what got in the way. These changes come from that audit. Testing them with users is the next step.",
    iterations: [
      {
        title: "Home: from a balance to an answer",
        finding:
          "The first Home led with a ₹70,000 total balance and '51% used'. Neither one tells you whether you can afford dinner tonight, or [how much is already spoken for].",
        change:
          "Home now opens on *one number: what's left to spend today*. Rent is set aside from the 1st, the rest is spread over the days left, and the panel turns coral when you go over.",
        why: "It answers the question people actually open the app with, and it shows what overspending does to tomorrow instead of only saying it happened.",
        compareLabels: ["First version", "Redesign"],
        before: {
          src: "/case-studies/flowwise/v1%20Home.png",
          alt: "First version of FlowWise Home with a ₹70,000 total balance card, a budget bar at 51% used, quick actions, and recent transactions",
          caption: "v1 · Total balance",
          aspectRatio: "780 / 1688",
          phone: true,
          width: 780,
          height: 1688,
        },
        after: {
          src: "/case-studies/flowwise/Home.png",
          alt: "Redesigned FlowWise Home with ₹588 left to spend today in large type on mint",
          caption: "v2 · Left to spend today",
          aspectRatio: "880 / 1913",
          phone: true,
          width: 880,
          height: 1913,
        },
      },
      {
        title: "Add expense: retiring my own numpad",
        finding:
          "I built a custom numpad to avoid switching keyboards. It took up [half the screen], showed only four categories at a time, and squeezed the note and date in between.",
        change:
          "Replaced it with *one sheet*: a large amount field that opens the phone's own number keypad, all ten categories in view, then description, date, and an optional split.",
        why: "The phone's keypad already solves the keyboard switch. Giving that space back means nothing important is hidden, and people type on keys they already know.",
        compareLabels: ["First version", "Redesign"],
        before: {
          src: "/case-studies/flowwise/v1%20Add%20expense.png",
          alt: "First version of Add Expense with four category chips and a custom number pad filling the lower half",
          caption: "v1 · Custom numpad",
          aspectRatio: "780 / 1688",
          phone: true,
          width: 780,
          height: 1688,
        },
        after: {
          src: "/case-studies/flowwise/Add%20expense.png",
          alt: "Redesigned Add expense sheet with a large amount field, ten category cards, a description, date choices, and a split option",
          caption: "v2 · One sheet",
          aspectRatio: "880 / 1913",
          phone: true,
          width: 880,
          height: 1913,
        },
      },
      {
        title: "Saving: no more success page",
        finding:
          "'Expense Added!' was a full screen that sat between the user and the thing they wanted to see. Logging something small still needed [an extra tap to leave].",
        change:
          "Saving now closes the sheet straight onto Home, where *the main number changes in front of you*. Limit warnings appear before you save, not after.",
        why: "The updated number is the confirmation. A warning is only useful while you can still change your mind.",
      },
      {
        title: "Spending: from a donut to bars",
        finding:
          "I chose a donut to show housing's share at a glance. But similar slices are [hard to compare], and with one category the chart had nothing to say.",
        change:
          "Swapped it for a single total and *a bar for every category*, largest first, with the amount and share beside each one.",
        why: "Length is easier to compare than angle, and the list still works with one category or ten.",
        compareLabels: ["First version", "Redesign"],
        before: {
          src: "/case-studies/flowwise/v1%20Spending.png",
          alt: "First version of FlowWise Spending with a donut chart above four category cards",
          caption: "v1 · Donut chart",
          aspectRatio: "780 / 1688",
          phone: true,
          width: 780,
          height: 1688,
        },
        after: {
          src: "/case-studies/flowwise/Spending.png",
          alt: "Redesigned FlowWise Spending with one monthly total and a comparable bar for each category",
          caption: "v2 · Ranked bars",
          aspectRatio: "880 / 1913",
          phone: true,
          width: 880,
          height: 1913,
        },
      },
      {
        title: "Type: the rupee sign broke my display font",
        finding:
          "I set amounts in Syne for character. Syne [has no ₹ symbol], so every price quietly borrowed it from another font, and its uneven digits made figures look misaligned.",
        change:
          "Moved every amount to *DM Sans* and kept Syne for titles and the wordmark. Raised the faintest text colours, which had fallen as low as 2.0:1 contrast.",
        why: "In a finance app the numbers are the interface. They have to be the most readable thing on the screen.",
      },
      {
        title: "Money Mood: a check-in that waits",
        finding:
          "Blocking pop-ups that ask how you feel about spending risk adding to the avoidance the app is trying to reduce.",
        change:
          "The weekly Rough / Ok-ish / Good / Great check-in sits inside Insights, so users [answer on their own terms].",
        why: "A ritual only sticks when it waits calmly instead of interrupting.",
      },
    ],
  },

  finalSolution: {
    summary:
      "Designed [14 screens end-to-end] for the first version, then rebuilt the core around today's number. What follows is the current app, captured on an iPhone simulator with sample data.",
    screens: [
      {
        src: "/case-studies/flowwise/Home.png",
        alt: "FlowWise Home screen with ₹588 left to spend today in large type on mint, tomorrow's allowance of ₹1,302, a groceries limit notice, and the latest transactions",
        caption: "01 · Home: What's Left Today",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Spending.png",
        alt: "FlowWise Spending screen with a Week, Month, Quarter switch, ₹21,583 spent this month, and a bar for each category",
        caption: "02 · Spend: Where the Month Went",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Goal.png",
        alt: "FlowWise Goals screen with ₹65,100 saved in total, and progress cards for a MacBook Air at 35%, a Goa trip at 84%, and an emergency fund at 10%",
        caption: "03 · Goals: Progress at a Glance",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Insights.png",
        alt: "FlowWise Insights screen with a Money Mood score of 47 out of 100, weather icons for each day so far, and a weekly check-in from Rough to Great",
        caption: "04 · Insights: Money Mood (47/100)",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Add%20expense.png",
        alt: "FlowWise Add expense sheet with ₹250 entered, Food selected from ten category cards, a description field, date choices, and a split option",
        caption: "05 · Add Expense: One Sheet",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Add%20expense%202.png",
        alt: "FlowWise Home screen after a ₹6,000 expense, turned coral and reading ₹5,662 over for today, with tomorrow's allowance down to ₹520",
        caption: "06 · Over for Today: Instant Impact",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Add%20expense%203.png",
        alt: "FlowWise transaction detail for ₹12,000 rent, listing category, date, time, type, and note, with Edit and Delete buttons",
        caption: "07 · Level-3 Transaction Detail",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/All%20transactions.png",
        alt: "FlowWise All transactions screen with a search bar, All, Expense, and Income filters, and transactions grouped by month",
        caption: "08 · Searchable Month Ledger",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
      {
        src: "/case-studies/flowwise/Profile.png",
        alt: "FlowWise Profile screen with total saved, active goals, and mood score, above links for personal info, budget, notifications, and settings",
        caption: "09 · Header-Push Profile",
        aspectRatio: "880 / 1913",
        phone: true,
        width: 880,
        height: 1913,
      },
    ],
  },

  results: {
    summary:
      "Designing for [emotional safety before feature count] turned an avoided chore into a fast, zero-cost native companion powered by Clerk Auth, offline SQLite, and contextual Gemini nudges.",
    outcomes: [
      { value: "14", label: "Screens designed & shipped", note: "Onboarding + 4 tabs + core flows" },
      { value: "₹0/mo", label: "Full stack operating cost", note: "SQLite local-first + free tier" },
      { value: "60fps", label: "Native Expo interaction loop", note: "React Native + Expo" },
    ],
    learnings: [
      "Finance UX is *emotional UX first, functional UX second*, because solving avoidance unlocked every other screen.",
      "Understanding why users close existing apps before opening Figma saved weeks of redundant widget design.",
      "Building within a ₹0/month free-tier stack forced cleaner offline-first SQLite architecture instead of heavy API calls.",
      "Being willing to delete my own custom numpad improved the app more than [polishing it would have].",
    ],
    differently: [
      "Run 5–7 moderated usability sessions with first-jobbers to check whether today's number is understood at first glance, and whether the [Money Mood Score] helps (both are still design hypotheses).",
      "Measure Step 1–3 onboarding drop-off and test whether dark/light preference toggles help daytime metro commuters.",
      "Design dedicated empty states for first-open Home before the first transaction is logged.",
    ],
    nextSteps: [
      "Bank SMS / CSV statement import plus automatic recurring detection for PG rent and EMIs.",
      "Shared PG flatmate budgets and quick voice logging ('log ₹120 for auto') via native speech APIs.",
    ],
  },
};
