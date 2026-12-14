import type { CaseStudy } from "@/types/caseStudy";

export const sprintmartCaseStudy: CaseStudy = {
  slug: "sprintmart",
  homeIndex: 3,
  title: "SprintMart",
  tagline:
    "Real-time [shared household carts] for Indian flatmates, replacing WhatsApp grocery lists and awkward repayments with [per-person budget caps] and 10-minute synchronized co-pay.",
  coverImage: {
    src: "/case-studies/sprintmart/hero-home-shared-cart.png",
    alt: "SprintMart Shared Cart live home screen displaying Flatmates' Cart status, 3 active members, instant ₹1,384 total, and 10-minute grocery catalog",
    aspectRatio: "9 / 19.5",
    width: 1207,
    height: 2622,
  },
  year: "2026",
  role: "Product Designer",
  duration: "End-to-End Case Study · 28+ Screens",
  team: "Solo (Discovery, Wireframes, 8pt Design System & Prototypes)",
  tools: ["Figma", "8pt Fluid Grid", "Nohemi Type", "Hick's & Miller's Law"],
  platform: "iOS Mobile App (390px 4-Col Grid)",
  industry: "Quick Commerce / Shared Living",
  accent: "#10b981",
  behanceUrl: "https://www.behance.net/gallery/256906947/Sprint-Mart",

  tldr:
    "Over 60% of quick-commerce deliveries to shared Indian addresses involve multiple people deciding what to buy, yet apps like Blinkit, Zepto, and Swiggy Instamart treat shopping as single-player. Following 8 flatmate interviews and heuristic audits, I architected SprintMart Shared Cart: a deterministic state machine supporting [dual payment modes (Admin Pays vs Each Pays Own)], *Miller's Law budget gauges*, inline duplicate nudges, and a [10-minute co-pay checkout window] across 28+ screens.",

  metrics: [
    { value: "60%+", label: "Multi-buyer household orders", note: "Shared flat & family deliveries" },
    { value: "2 in 5", label: "Households buy duplicates", note: "Solved via Hick's Law nudge" },
    { value: "28+", label: "Mobile screens & wireframes", note: "390px 4-column 8pt grid" },
  ],

  problem: {
    summary:
      "Urban flatmates coordinate daily milk, bread, detergent, and snacks inside noisy WhatsApp threads. Inevitably, one housemate becomes the involuntary ['household bank' and manual clerk]: absorbing cognitive, operational, and financial exposure on every order.",
    businessContext:
      "While 10-minute darkstore delivery has perfected solo dispatch, group coordination falls back onto broken manual workarounds across Blinkit, Zepto, and Instamart, costing money, time, and *roommate goodwill*.",
    points: [
      "The Unfair 'Default Orderer' Tax: One flatmate manually gathers scattered messages, guesses brand preferences, fronts [₹1,500 to ₹2,500] personally, and repeatedly chases roommates.",
      "Accidental Duplicate Purchases: 2 in 5 shared households order identical staples (such as milk or bread) simultaneously or miss items, paying extra delivery fees.",
      "Notification Fatigue & Surveillance: Constant push pings annoy contributors, while letting members edit or delete teammates' picks breaks [personal autonomy].",
    ],
  },

  goals: {
    intro:
      "Enable [2 to 4 household members] to curate, review, and co-fund a shared cart together while preserving the 10-minute darkstore delivery promise.",
    objectives: [
      "Replace WhatsApp collection with a live synchronized cart featuring passive ambient awareness (*'Rohan adding now...'*).",
      "Support both flatmate financial independence (`Each Pays Own`) and family convenience (`Admin Pays`) inside one cohesive flow.",
      "Keep contributors under 15 seconds to join via a [4-digit invite code] (`7421`) or shareable link with rules visible upfront.",
      "Prevent unresponsive teammates from stalling delivery through a deterministic `Admin Covers` fallback in neutral Slate.",
    ],
    successMetrics: [
      "Zero blocking modal pop-ups on duplicate detection: enforce binary *Skip / Add anyway* actions inline.",
      "Clear visual partitioning into [Shared #F7F2F5], Personal (editable), and Others' Items (read-only) tiers.",
      "Upfront darkstore serviceability verification (`Indiranagar Hub #04 · 8.4 mins`) before onboarding flatmates.",
    ],
  },

  research: {
    intro:
      "Discovery combined a competitive heuristic audit of Blinkit, Zepto, and Swiggy Instamart with 8 interviews among urban flatmates and couples in Bengaluru, plus MoSCoW story mapping across P1 coordination essentials and P2 bill-splitting automation.",
    methods: [
      "8 Urban Flatmate Interviews (Bengaluru)",
      "Competitive Audit (Blinkit, Zepto, Instamart)",
      "MoSCoW Prioritization (Organiser vs Contributor)",
      "Hick's & Miller's Law Heuristic Mapping",
    ],
    insights: [
      {
        title: "Over 60% of shared-address deliveries involve group decisions",
        stat: "60%+ orders",
        detail:
          "Single-player grocery carts push flatmates back onto manual WhatsApp lists, forcing one organizer to front [₹1,500 to ₹2,500 per order] and act as bill collector.",
      },
      {
        title: "2 in 5 shared households waste money on accidental duplicates",
        stat: "2 / 5 duplicate",
        detail:
          "Two roommates searching for 'Amul Milk' or 'Britannia Bread' minutes apart end up doubling staples unless *ambient duplicate visibility* intercepts the tap before checkout.",
      },
      {
        title: "Punitive error styling turns missed splits into social friction",
        stat: "Admin Covers",
        detail:
          "Highlighting a slow payer in bright error red embarrassed contributors. Tagging fallback settlements as ['Covered by Admin' in neutral Slate] preserves dispatch speed and roommate harmony.",
      },
    ],
  },

  personas: {
    intro:
      "MoSCoW story mapping balanced two distinct household roles inside Flat 402 (Indiranagar): the organizer guarding shared budgets and contributors seeking fast, friction-free autonomy.",
    items: [
      {
        name: "Ananya Kulkarni",
        role: "Household Organiser · Flat 402, Indiranagar",
        context:
          "Usually ends up fronting ₹1,500+ grocery runs for 4 flatmates; needs [upfront spending guardrails] and single-tap cart locking before checkout.",
        painPoints: [
          "Tires of collecting screenshots and nudging flatmates over UPI for shared milk and detergent.",
          "Fears a single roommate pushing total items above agreed monthly limits before locking.",
        ],
        needs: [
          "Pre-agreed ₹500 per-person budget caps with live [Miller's Law progress bars].",
          "Explicit over-cap approval controls (`Approve`, `Increase cap to ₹550`, or `Deny`) plus Admin Pays fallback.",
        ],
      },
      {
        name: "Rohan Mehta & Kabir Rao",
        role: "Flatmate Contributors · Indiranagar Boys",
        context:
          "Add late-evening snacks, coffee, and staples alongside shared bread and eggs, wanting *autonomy without surveillance*.",
        painPoints: [
          "Annoyed by constant push notifications and clunky account setups just to toss two items in a cart.",
          "Resent when organizers silently remove items or when nobody remembers who deleted the bread.",
        ],
        needs: [
          "Instant [15-second code join] (`7421`) showing agreed cap and payment mode upfront.",
          "A read-only [Activity Timeline] (`'no undo, just the record'`) alongside easy Personal vs Shared item classification.",
        ],
      },
    ],
  },

  definition: {
    hmw: [
      "How might we let 2 to 4 household members curate and co-fund a shared cart in real time without compromising [10-minute darkstore delivery]?",
      "How might we intercept duplicate milk or bread purchases inline without [interrupting flow with blocking modals]?",
      "How might we make missed split-pay deadlines fault-tolerant so orders dispatch cleanly *without shaming flatmates*?",
    ],
    iaNotes: [
      "5-Tab Bottom Navigation (`Home · Explore · Shared Cart · Activity · Household`): elevates live group cart state and immutable audit logging to primary tabs.",
      "Deterministic State Machine: `Setup (Dual Mode & Caps) → Live Collaborative Sync → Blocked Over-Cap Approval → Locked 10:00 Co-Pay Window → Paid / Covered by Admin → Live Hub #04 Tracking`.",
      "Strict *3-Tier Cart Partitioning*: Tier 1 Shared Items (soft plum `#F7F2F5`, `÷3 each`), Tier 2 Your Items (white card with active steppers), Tier 3 Others' Items (`50%` opacity with greyed read-only `[ 1 ]` steppers).",
      "Human-in-the-Loop Classification: items default to `Personal` while kitchen/cleaning staples trigger a subtle inline prompt (`This looks like a shared item. Split with group?`).",
    ],
  },

  ideation: {
    summary:
      "Low-fidelity wireframes were built across every core state machine before visual styling to verify hierarchy, duplicate-prevention placement, and multi-member status scanning on a 390px canvas.",
    notes: [
      "Wireframes explicitly tested edge states: empty activity logs, validation errors on empty cart names, blocked checkout approvals, and expired 10-minute co-pay windows.",
      "Applying [Hick's Law], duplicate detection renders inline with two binary buttons (`Skip` vs `Add anyway`) right beneath the matched search item rather than throwing a dialog.",
    ],
    beforeAfter: {
      label: "Structure to Visual Clarity: Low-Fi Wireframe vs. Hi-Fi Live Shared Cart",
      before: {
        src: "/case-studies/sprintmart/wf-home-live.png",
        alt: "Low-fidelity wireframe of SprintMart Home showing Flatmates' Cart banner and product catalog hierarchy",
        caption: "Low-fi wireframe: validating live cart banner position and 2-column grid hierarchy",
        width: 395,
        height: 857,
      },
      after: {
        src: "/case-studies/sprintmart/hi-home-live.png",
        alt: "Hi-Fi SprintMart Home screen with Deep Plum status bar, AKR member rings, ₹1,384 live subtotal, and sticky dark 'Rohan is adding items' toast",
        caption: "Hi-fi UI: colored member rings, live subtotal, and passive sticky addition bar",
        width: 604,
        height: 1311,
      },
    },
    gallery: [
      {
        src: "/case-studies/sprintmart/wf-create-cart.png",
        alt: "Low-fidelity wireframe of Create Shared Cart comparing Each Pays Own vs Admin Pays mode selection",
        caption: "WF 01 · Dual Mode Creation",
        width: 395,
        height: 854,
      },
      {
        src: "/case-studies/sprintmart/wf-duplicate-nudge.png",
        alt: "Low-fidelity wireframe testing inline Hick's Law duplicate nudge inside product search results",
        caption: "WF 02 · Inline Duplicate Intercept",
        width: 395,
        height: 857,
      },
      {
        src: "/case-studies/sprintmart/wf-cart-dashboard.png",
        alt: "Low-fidelity wireframe mapping 3-person Miller's Law budget gauges and Shared Items tier",
        caption: "WF 03 · 3-Tier Shared Cart",
        width: 395,
        height: 857,
      },
      {
        src: "/case-studies/sprintmart/wf-checkout-review.png",
        alt: "Low-fidelity wireframe of Checkout Review summarizing ÷3 shared split before locking cart",
        caption: "WF 04 · Pre-Lock Review",
        width: 395,
        height: 854,
      },
      {
        src: "/case-studies/sprintmart/wf-bill-split.png",
        alt: "Low-fidelity wireframe of 10-minute synchronized co-pay split screen with fallback explanation",
        caption: "WF 05 · 10-Min Co-Pay Timer",
        width: 395,
        height: 854,
      },
      {
        src: "/case-studies/sprintmart/wf-live-tracking.png",
        alt: "Low-fidelity wireframe of real-time rider tracking map shared across flatmates",
        caption: "WF 06 · Unified Live Tracking",
        width: 395,
        height: 854,
      },
    ],
  },

  designSystem: {
    summary:
      "Built from scratch on an [8-point spatial system] inside a 390px 4-column fluid grid (`74px` columns, `16px` gutters, `12px` margins). Every hue maps deterministically to a *social or transactional state*: Deep Plum structure, Amber active motion, Orange soft warnings, Emerald dark confirmation, and Burgundy over-cap urgency.",
    typography: [
      {
        role: "Interface & Numerical Scanning",
        specimen: "Nohemi Medium & Bold",
        note: "Open-source neo-grotesque with tall x-height and open apertures for rapid ₹ price & countdown scanning",
      },
      {
        role: "4-Column Fluid Mobile Grid",
        specimen: "390px Canvas · 74px Cols · 16px Gutter · 12px Margin",
        note: "Anchored on an 8pt spatial rhythm so dense multi-member carts stay scannable",
      },
    ],
    colors: [
      {
        name: "Deep Plum",
        value: "#1E1B30",
        usage: "Primary CTAs, structural headers, locked checkout state, and dark sticky cart bar",
      },
      {
        name: "Sprint Orange",
        value: "#C05510",
        usage: "Soft contributor budget warnings (₹480 / ₹500) and Member Slot 2 ring",
      },
      {
        name: "Emerald Dark",
        value: "#006F53",
        usage: "Approved cap resolutions, confirmed delivery nodes, and verified household readiness",
      },
      {
        name: "Amber & Plum Tint",
        value: "#D4921A",
        usage: "Amber for live co-pay countdown timers; soft #F7F2F5 Plum surface for shared staples",
      },
    ],
    annotatedScreens: [
      {
        src: "/case-studies/sprintmart/grid-system-overlay.png",
        alt: "SprintMart Home UI overlaid with 4-column 74px fluid grid, 16px gutters, and 12px margins",
        caption: "4-Column Fluid Grid (74px cols · 16px gutter)",
        aspectRatio: "9 / 19.5",
        width: 873,
        height: 1897,
      },
      {
        src: "/case-studies/sprintmart/hi-cart-locked.png",
        alt: "Cart Locked transition screen starting simultaneous 10:00 payment timer across Rohan, Kabir, and Priya",
        caption: "10:00 Payment Window Lock State",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-admin-pays.png",
        alt: "Admin Pays Single Checkout mode letting family organizers settle the ₹1,384 cart in one tap",
        caption: "Admin Pays Single-Checkout Variant",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
    ],
  },

  finalSolution: {
    summary:
      "28+ native mobile screens covering pincode hub validation, household setup, [15-second code invites], real-time shared cart curation, duplicate & shared-staple nudges, [Miller's Law cap approvals], simultaneous 10-minute UPI splits, Admin fallback, and read-only activity logging.",
    screens: [
      {
        src: "/case-studies/sprintmart/hi-launch.png",
        alt: "SprintMart Indiranagar launch screen confirming Node #04 darkstore connection and 10-minute dispatch",
        caption: "01 · Darkstore Launch & Mode",
        aspectRatio: "9 / 19.5",
        width: 1207,
        height: 2622,
      },
      {
        src: "/case-studies/sprintmart/hi-create-cart.png",
        alt: "Create Shared Cart screen configuring Flatmates' Cart, Each Pays Own mode, ₹500 per-person cap, and optional deadline",
        caption: "02 · Setup Mode & Cap Rules",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-invite-landing.png",
        alt: "Contributor Invite landing screen displaying Ananya's Flat 402 rules upfront (₹600 cap, Each Pays Own, 10m window)",
        caption: "03 · Instant 15s Contributor Join",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-home-live.png",
        alt: "Home dashboard with Flatmates' Cart banner (₹1,384) and passive sticky ticker showing Rohan adding items",
        caption: "04 · Ambient Live Home Feed",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-duplicate-nudge.png",
        alt: "Search results for Amul Taaza Milk showing inline Hick's Law alert that Ananya already added it with Skip / Add anyway",
        caption: "05 · Inline Duplicate Nudge",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-shared-nudge.png",
        alt: "Fortune Oil search result showing smart staple prompt 'This looks like a shared item. Split with the group?'",
        caption: "06 · Smart Staple Split Prompt",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-budget-cap.png",
        alt: "Shared Cart Dashboard with Miller's Law per-person gauges, 3-tier item cards, and locked Review & Checkout",
        caption: "07 · Miller's Law Budget Gauges",
        aspectRatio: "9 / 19.5",
        width: 1207,
        height: 2622,
      },
      {
        src: "/case-studies/sprintmart/hi-budget-pending.png",
        alt: "Organiser Budget Approval screen showing Kabir exceeded ₹500 cap by ₹30 with Approve, Increase cap, or Deny controls",
        caption: "08 · Over-Cap Organiser Control",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-checkout-review.png",
        alt: "Checkout Review listing ÷3 shared staples total (₹1,384) ready to lock for 10-minute delivery",
        caption: "09 · Checkout Review & Lock",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-bill-split.png",
        alt: "Bill Split Payment screen showing 07:42 countdown, ₹280 personal + ₹120 shared split = ₹400 due via UPI",
        caption: "10 · 10-Min Co-Pay Countdown",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-admin-fallback.png",
        alt: "Window closed fallback screen tagging Kabir's unpaid ₹605 share as 'Covered by admin' in neutral Slate",
        caption: "11 · Slate 'Covered by Admin' State",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
      {
        src: "/case-studies/sprintmart/hi-activity-log.png",
        alt: "Ambient chronological Activity log showing Surf Excel added, Kabir over-cap flag, and bread additions without intrusive popups",
        caption: "12 · Non-Punitive Activity Log",
        aspectRatio: "9 / 19.5",
        width: 604,
        height: 1311,
      },
    ],
  },

  results: {
    summary:
      "By designing around [shared household dynamics] rather than forcing multiple flatmates into a single-player checkout, SprintMart resolves splitting anxiety without slowing 10-minute dispatch.",
    outcomes: [
      { value: "28+", label: "Native mobile screens", note: "From low-fi flows to 8pt tokens" },
      { value: "10m", label: "Synced co-pay window", note: "With zero-stall Admin fallback" },
      { value: "2 modes", label: "Each Pays Own & Admin Pays", note: "Serves flatmates & families" },
    ],
    learnings: [
      "Deterministic state machines (`Live → Blocked → Locked → Covered`) keep group carts calm even when contributors act simultaneously.",
      "Inline [Hick's Law nudges] preserve shopping velocity far better than modal confirmation interrupts.",
      "Neutral [Slate fallback badges] turn potentially awkward payment delays into stress-free shared resolution.",
    ],
    differently: [
      "Run moderated unmoderated Maze/task timing benchmarks across 4-person flatmate households to measure real checkout completion under the 10-minute countdown.",
      "Test whether a 4-minute vs 10-minute payment window best balances rider dispatch SLAs.",
    ],
    nextSteps: [
      "Recurring weekly household staples auto-population (Milk, Bread, Eggs) + WhatsApp group deep-link previews.",
    ],
  },
};
