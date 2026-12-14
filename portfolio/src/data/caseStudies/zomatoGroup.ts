import type { CaseStudy } from "@/types/caseStudy";

export const zomatoGroupCaseStudy: CaseStudy = {
  slug: "zomato-group",
  homeIndex: 2,
  title: "Zomato Group Order",
  tagline: "Multi-restaurant · [Each pays own] · No WhatsApp chaos.",
  coverImage: {
    src: "/case-studies/zomato-group/GroupOrder_Entry.png",
    alt: "Zomato Group Order entry screen with multi-restaurant ordering, per-person budget guardrails, and individual UPI split payments",
    aspectRatio: "9 / 19.5",
    width: 390,
    height: 844,
  },
  year: "2025",
  role: "UI/UX Designer",
  duration: "1 month (Design Sprint)",
  team: "Solo (Discovery, UX Architecture & Maze Testing)",
  tools: ["Figma", "FigJam", "Maze"],
  platform: "iOS & Android (Mobile App)",
  industry: "Food Delivery / Social Ordering",
  accent: "#e23744",
  behanceUrl: "https://www.behance.net/gallery/250727725/Zomato-Group-Order",

  tldr:
    "Every Friday, Indian office teams lose 20+ minutes coordinating group lunch across WhatsApp threads, UPI screenshots, and single-restaurant food apps. After interviewing 5 office workers in Bengaluru and Mumbai, I reimagined Zomato's group cart with [multi-restaurant bundling], per-person budget caps, and an *admin-locked UPI split-pay flow*, cutting coordination time by [64% (25 min to 9 min)] and reaching *96% task success* in Round 2 usability testing.",

  metrics: [
    { value: "64%", label: "Coordination time cut", note: "25 min → 9 min avg" },
    { value: "96%", label: "Round 2 task success", note: "Up from 83% in Round 1" },
    { value: "0", label: "Unpaid follow-ups", note: "Admin-locked split pay" },
  ],

  problem: {
    summary:
      "Indian office teams ordering lunch together face [social friction] more than interface friction: one person gets stuck acting as the *financial middleman*, chasing colleagues for ₹180 over WhatsApp for days, while everyone else compromises on a single restaurant.",
    businessContext:
      "Zomato and Swiggy treat food delivery as a *single-cart, single-payer transaction*. EZCater and Seamless offer group ordering for web-first US corporate catering, leaving mobile-first Indian office teams without [multi-restaurant support], per-person budget caps, or native UPI split payments.",
    points: [
      "No native group ordering: one colleague [fronts the entire bill] and bears the payment risk.",
      "WhatsApp + UPI chaos: 50-message threads, voice notes, and *awkward payment reminders*.",
      "Single-restaurant lock-in: teams with dietary or cuisine differences are forced to compromise.",
      "Invisible budget anxiety: junior teammates feel awkward when others order ₹800 meals next to ₹200 items.",
    ],
  },

  goals: {
    intro:
      "Eliminate the [social and financial awkwardness] of office lunch ordering without adding setup friction for the organizer.",
    objectives: [
      "Allow teams to order from [2–4 nearby restaurants] in one coordinated group session.",
      "Give the organizer a *per-person budget guardrail* (e.g. ₹500) with non-confrontational visual nudges.",
      "Automate [individual UPI split payments] so no single colleague ever chases money again.",
      "Let invitees join and browse via a shareable link even before installing or opening the app.",
    ],
    successMetrics: [
      "Reduce average group lunch coordination time from 25 minutes to *under 10 minutes*.",
      "Achieve [≥90% unmoderated task completion] in Maze usability testing.",
      "Zero unpaid follow-ups required after order placement.",
    ],
  },

  research: {
    intro:
      "I conducted 5 semi-structured discovery interviews with full-time office workers in Bengaluru and Mumbai (aged 24–34) who order lunch with colleagues at least twice a week, alongside a *7-capability competitive audit* across Zomato, Swiggy, EZCater, and Seamless.",
    methods: [
      "5 Discovery Interviews (Bengaluru & Mumbai)",
      "7-Capability Competitive Audit",
      "8 UX Laws Architecture Mapping",
      "2-Round Maze Usability Testing (n=6)",
    ],
    insights: [
      {
        title: "Social friction hurts more than UX friction",
        stat: "5 / 5",
        detail:
          "Organizers routinely stop volunteering to place group orders because chasing ₹180–₹300 over WhatsApp [feels socially awkward].",
        quote: {
          text: "I hate chasing people for money. [I've stopped being the one] who places the order.",
          attribution: "Rohit M., Product Manager · Bengaluru",
        },
      },
      {
        title: "Single-restaurant lock-in excludes teammates",
        stat: "2–4 kitchens",
        detail:
          "When teams default to one restaurant, vegetarians or people craving lighter meals often *skip lunch or pay extra delivery fees* alone.",
      },
      {
        title: "Unspoken budget limits cause quiet stress",
        stat: "₹400 cap",
        detail:
          "Participants wanted an [automatic, app-enforced limit] so nobody has to announce their personal budget out loud at a shared table.",
      },
    ],
  },

  personas: {
    intro:
      "Synthesis of the 5 Bengaluru and Mumbai office interviews surfaced *three distinct needs* around group coordination, dietary flexibility, and discreet budget control.",
    items: [
      {
        name: "Rohit M.",
        role: "Product Manager · Bengaluru (Reluctant Organizer)",
        context: "Used to coordinate Friday lunches for 6–8 teammates before [quitting due to unpaid splits].",
        painPoints: [
          "Fronts ₹2,500+ on his personal card and waits days for UPI transfers.",
          "Spends 20+ minutes copy-pasting menu items from a 50-message WhatsApp thread.",
        ],
        needs: [
          "One-tap link to spin up a group cart with a clear deadline.",
          "An organizer Pay button that *stays locked until everyone else settles*.",
        ],
      },
      {
        name: "Priya K.",
        role: "Software Engineer · Mumbai (Vegetarian Teammate)",
        context: "Often sits out team orders when colleagues pick meat-heavy biryani or grill spots.",
        painPoints: [
          "Forced into side dishes or paying solo delivery fees when the group picks one kitchen.",
        ],
        needs: [
          "Ability to pick [her own restaurant] within the same delivery window.",
          "Clear per-person tracking so she sees when her kitchen arrives.",
        ],
      },
      {
        name: "Aisha F.",
        role: "HR Manager · Mumbai (Budget-Conscious Member)",
        context: "Keeps weekday lunch under ₹400 while teammates frequently order ₹700+ combos.",
        painPoints: [
          "Feels awkward asking the group to split item-by-item instead of equally.",
        ],
        needs: [
          "Automatic *per-person budget arc* that nudges gently before overspending.",
          "Strict ['Each Pays Own' settlement] tied to her actual items.",
        ],
      },
    ],
  },

  definition: {
    hmw: [
      "How might we let an office team order from [multiple nearby restaurants] without multiplying coordination effort?",
      "How might we enforce per-person budgets visually so the organizer *never has to police colleagues*?",
      "How might we guarantee [100% payment collection] before the kitchen even receives the ticket?",
    ],
    iaNotes: [
      "Jakob's & Hick's Law: Binary payment choice ('I Pay' vs 'Each Pays Own') and binary mode ('Same' vs 'Different Restaurants') keep setup *under 60 seconds*.",
      "Miller's Law: Group cart surfaces only [4 clear member states]: Paid, Unpaid, Near Limit (80% yellow), and Over Limit (red).",
      "Fitts's Law & Doherty Threshold: 52px sticky bottom CTAs paired with a real-time budget arc updating as items are added.",
      "Tesler's & Postel's Law: Multi-restaurant dispatch complexity stays server-side; invite links open cleanly on *mobile web without installing the app*.",
    ],
  },

  designSystem: {
    summary:
      "Built directly on Zomato's existing visual grammar (*Jakob's Law*) while introducing [semantic budget-arc states] (green, amber 80% warning, crimson over-limit) and unmistakable member payment badges.",
    typography: [
      { role: "Display / Section Headers", specimen: "Okra / Metropolis Bold", note: "20–24px, tight tracking for restaurant & hub titles" },
      { role: "Body & Menu Items", specimen: "Okra / Inter Regular & Medium", note: "13–15px for crisp pricing and member statuses" },
      { role: "Budget & Timer Pills", specimen: "Tabular Numerals", note: "Prevents layout jitter as countdowns and ₹ totals update" },
    ],
    colors: [
      { name: "Zomato Crimson", value: "#E23744", usage: "Primary CTAs, active tabs, and over-budget alerts" },
      { name: "Confirmed Green", value: "#24963F", usage: "Paid member badges and within-budget progress arc" },
      { name: "Near-Limit Amber", value: "#E59500", usage: "80% budget warning nudge before overspending" },
      { name: "Paper Surface", value: "#FFFFFF", usage: "Card elevation over #F4F5F7 neutral canvas" },
    ],
  },

  finalSolution: {
    summary:
      "24 mobile screens organized across [three end-to-end journeys]: (1) Group Creation & Invite, (2) Multi-Restaurant Cart & UPI Split Pay, and (3) *Live Group Tracking*, History & Edge Cases.",
    screens: [
      {
        src: "/case-studies/zomato-group/GroupOrder_Entry.png",
        alt: "Group Order entry point inside Zomato",
        caption: "01 · Group Order Entry",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_Create_Step1.png",
        alt: "Create group order step 1: name and restaurant mode",
        caption: "02 · Setup Step 1: Mode",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_Create_Step2.png",
        alt: "Create group order step 2: per-person budget and deadline",
        caption: "03 · Setup Step 2: Budget",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_Create_Step3.png",
        alt: "Create group order step 3: payment split rule",
        caption: "04 · Setup Step 3: Split Rule",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_ReviewLaunch.png",
        alt: "Review and launch group order session",
        caption: "05 · Review & Launch",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/InviteLink_Landing.png",
        alt: "Invite link landing screen for teammates",
        caption: "06 · Invite Link Landing",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_MemberJoin.png",
        alt: "Member joining an active group order",
        caption: "07 · Member Join Flow",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_Same_Resturant.png",
        alt: "Same-restaurant shared group cart",
        caption: "08 · Same-Restaurant Cart",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_Same_Resturant_afterbuget%20change.png",
        alt: "Same-restaurant group cart updated after budget adjustment",
        caption: "09 · Cart After Budget Edit",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_Diff%20resturants%20Admin%20pay.png",
        alt: "Multi-restaurant group order with Admin Pays option",
        caption: "10 · Multi-Kitchen (Admin Pays)",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_Diff_EveryPays.png",
        alt: "Multi-restaurant group order with Everyone Pays Own",
        caption: "11 · Multi-Kitchen (Each Pays)",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/Diff%20resturants%20every%20pay.png",
        alt: "Individual UPI checkout breakdown across different restaurants",
        caption: "12 · Individual Split Breakdown",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/MemberPaymentPending.png",
        alt: "Waiting room showing which members have paid and who is pending",
        caption: "13 · Member Payment Pending",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/OrderConfirmed.png",
        alt: "Order confirmed celebration with per-member paid badges",
        caption: "14 · Group Order Confirmed",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupTracking_Hub_Group_Map.png",
        alt: "Live group map tracking multiple riders simultaneously",
        caption: "15 · Live Group Map Hub",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupTracking_Hub_All_Orders.png",
        alt: "Tracking hub showing all teammates' restaurant orders",
        caption: "16 · Tracking: All Orders",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupTracking_Hub_My_Orders.png",
        alt: "Tracking hub filtered to my personal restaurant order",
        caption: "17 · Tracking: My Orders",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupTracking_SingleOrder.png",
        alt: "Single rider tracking detail inside group order",
        caption: "18 · Single Order Detail",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/AllDelivered.png",
        alt: "All group orders delivered completion state",
        caption: "19 · All Delivered State",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/GroupOrder_History.png",
        alt: "Past group order history for quick Friday reorders",
        caption: "20 · Group Order History",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/AdminBudgetEdit.png",
        alt: "Admin adjusting the per-person budget limit mid-session",
        caption: "21 · Admin Budget Edit",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/BudgetNudge_MemberView.png",
        alt: "Member view displaying 80% budget warning nudge",
        caption: "22 · Member Budget Nudge",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/PartialConfirm.png",
        alt: "Partial confirmation when one member times out or drops off",
        caption: "23 · Partial Confirm Edge Case",
        aspectRatio: "9 / 19.5",
      },
      {
        src: "/case-studies/zomato-group/PaymentError_State.png",
        alt: "UPI payment error recovery state for a single member",
        caption: "24 · Payment Error Recovery",
        aspectRatio: "9 / 19.5",
      },
    ],
  },

  results: {
    summary:
      "Designing for *social dynamics* rather than just cart mechanics turned an awkward Friday ritual into a [9-minute, zero-follow-up flow].",
    outcomes: [
      { value: "25 → 9m", label: "Coordination time", note: "64% faster group ordering" },
      { value: "96%", label: "Round 2 task success", note: "6 Maze test participants" },
      { value: "94%", label: "Weekly reuse intent", note: "5 of 6 would use weekly" },
    ],
    learnings: [
      "[Social awkwardness around money] and budgets is a bigger blocker to group orders than menu browsing.",
      "Locking the organizer's Pay button until teammates settle eliminates *post-meal chasing completely*.",
      "Multi-restaurant support only works if the UI hides dispatch routing and surfaces [one unified ETA].",
    ],
    differently: [
      "Test with a live 8-person lunch session in an actual Bengaluru office to measure real-world UPI drop-off rates.",
      "Explore dietary preset tags earlier in Step 1 so vegetarians spot compatible kitchens immediately.",
    ],
    nextSteps: [
      "AI restaurant shortlisting based on past team preferences",
      "Recurring Friday lunch templates & Slack/Teams bot triggers",
      "Zomato Gold group fee split & corporate expense billing",
    ],
  },
};
