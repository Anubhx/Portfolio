import HeroImg from '../images/HeroImage.jpg';
import myData from './mydata.json';

export { myData };

export const resumeData = [
  {
    title: "Education",
    items: [
      "University of Engineering and Management (UEM), Kolkata — Bachelor of Technology in Computer Science & Engineering (2021 – 2025), GPA: 8.07/10. Key coursework: Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Web Technologies, Software Engineering, Operating Systems, Computer Networks.",
      "IIT Madras Pravartak — Advanced Certificate in UI/UX with Agentic AI (Feb 2026 – Present, In Progress).",
      "S.S. Govt. School, Muzaffarpur — BSEB Class XII (Science), 70.2% (2019 – 2021).",
      "Asian School, Muzaffarpur — CBSE Class X (Science with Computer), 75.3% (2017 – 2019)."
    ]
  },
  {
    title: "Skills Summary",
    items: [
      "UI/UX & Prototyping: Figma, FigJam, High-Fidelity Interactive Prototyping, Wireframing, Micro-interactions, User Flows, Mobile Ergonomics, Adobe XD, Miro, Notion",
      "UX Research & AI Workflows: User Interviews, AI-Assisted Research Synthesis (Gemini/Claude), Usability Testing (Maze), Affinity Mapping, Journey Mapping, Nielsen 10 Heuristic Audits, WCAG 2.1 AA Compliance",
      "Design Systems & Standards: Token-Based Design Systems, Component Libraries, Multi-tenant Enterprise UI, Responsive Grid Scales, Dark/Light Mode Systems, Developer Handoff Specs",
      "Frontend & Mobile Engineering: React, Next.js (14/15/16 App Router), React Native (Expo SDK 51-54), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Reanimated 4, Gorhom Bottom Sheet, Styled Components",
      "AI & Agentic Systems: LangGraph State Machines, Multi-Agent Orchestration, Google Gemini 2.0 / 2.5 Flash Vision, RAG (pgvector), LLM-as-a-Judge Evals, Groq / Llama 3.3",
      "Backend & Cloud: Python, FastAPI, PostgreSQL, Supabase SSR, SQLite (Offline-First), MySQL, Redis, Microsoft Azure, Node.js, Express"
    ]
  },
  {
    title: "Experience",
    items: [
      "LTIMindtree – UI/UX Designer & Software Engineer (Jun 2025 – Present, Bengaluru, India): Lead interaction design across 4 enterprise product domains (Fintech, HR Tech, Insurance, and AI tooling). Architected a centralized token-based design system in Figma and audited shipped UIs against WCAG 2.1 AA, reducing handoff revisions by 35%. Streamlined UX research workflows using AI-assisted synthesis on qualitative feedback, cutting discovery turnaround by 40%. Full-stack and cloud engineering in PostgreSQL, Java, and Azure.",
      "Ecstasia Event Platform – Lead UI/UX Designer (Jan 2025 – Mar 2025, Kolkata, India): Directed a 4-person design team through end-to-end UX research, journey mapping, and high-fidelity Figma prototypes for an event platform serving 1,000+ active attendees. Prototyped and validated mobile ticketing flows with Maze unmoderated testing, reducing registration time to under 45 seconds.",
      "Vedantu – Web Developer Intern / UX/UI Intern (Jan 2023 – Jun 2023, Bengaluru/Remote): Collaborated with engineering leads to enhance website functionality, responsiveness, and student engagement using HTML5, CSS3, and JavaScript. Designed engaging UI micro-animations and intuitive wireframes."
    ]
  },
  {
    title: "Flagship Projects",
    items: [
      "StyleSphere Nexus (vendor3): Enterprise dual-portal vendor onboarding and document verification platform (Next.js 15, React 19, TypeScript, Recharts, Tailwind CSS). Streamlined onboarding from 14 days to under 48 hours with embedded side-by-side compliance audits and real-time activity logging. (GitHub: https://github.com/Anubhx/vendor3)",
      "CritiqueAI: Automated AI UX and accessibility audit engine (Next.js 14, Playwright Serverless, Google Gemini 2.5 Flash Vision, WCAG 2.1 AA). Evaluates live URLs against Jakob Nielsen's 10 Heuristics and color contrast in <4.5s with copyable remediation snippets. (Live: https://critiqueai.vercel.app | GitHub: https://github.com/Anubhx/CritiqueAI)",
      "SprintMart (Collaborative Quick Commerce): Comprehensive 28+ native screen mobile UX case study solving household grocery shopping with dual-payment modes ('Admin Pays' vs. 'Each Pays Own'), synchronized 10-minute checkout windows, and duplicate-item collision detection. (Behance: https://www.behance.net/gallery/256906947/Sprint-Mart)",
      "FlowWise: Agent-powered cross-platform personal finance mobile app (React Native, Expo SDK 54, SQLite offline-first, Reanimated 4, Google Gemini AI). Features 60fps micro-interactions, single-handed ergonomics, and contextual AI spending nudges. (Behance: https://www.behance.net/gallery/247562999/Flow-Wise-Case-Study | GitHub: https://github.com/Anubhx/flow-wise)",
      "CompanyLens + BlackBox: Multi-agent startup due diligence platform (FastAPI, LangGraph, Next.js, Gemini 2.0, Supabase). Synthesizes legal, financial, and code telemetry in <60s, evaluated by a 30+ golden dataset LLM-as-a-judge framework. (GitHub: https://github.com/Anubhx/CompanyLens)",
      "LexAI: Legal contract risk analyzer (Next.js 16, Supabase pgvector, Google Gemini 2.0, Clerk). Automates clause vulnerability detection across 40+ clause types in under 60 seconds with 98% precision. (GitHub: https://github.com/Anubhx/Lex-AI)",
      "Querion: Natural language Text-to-SQL analytics platform (Next.js 16, FastAPI, Groq Llama 3.3, PostgreSQL). Translates conversational queries into optimized SQL in <300ms with interactive schema visualization. (GitHub: https://github.com/Anubhx/Querion)",
      "Zomato Group Order: Multi-restaurant group ordering & split billing mobile UX case study (Figma, FigJam, Maze, Notion). Validated across 2 rounds of Maze usability testing, raising task completion from 83% to 96% and reducing group coordination time from 25 to 9 minutes. (Behance: https://www.behance.net/gallery/250727725/Zomato-Group-Order)",
      "Smart ATS Analyzer: AI-powered resume and job description match analyzer (Python, Streamlit, Google Gemini Pro, PyPDF2). Evaluates ATS compatibility and missing critical keywords. (Live: https://smart-ats-analyzer-by-anubhav.streamlit.app/ | GitHub: https://github.com/Anubhx/Smart-ATS-Analyzer)",
      "PropertyPal: Full-featured Airbnb-inspired property rental mobile app (React Native, Expo, TypeScript, Clerk OAuth, Google Maps Clustering). (GitHub: https://github.com/Anubhx/AirBnB-Clone-using-React-Native-and-Expo-)"
    ]
  },
  {
    title: "Achievements & Certifications",
    items: [
      "Advanced Certificate in UI/UX with Agentic AI — IIT Madras Pravartak (Feb 2026 – Present, In Progress)",
      "Google UX Design Professional Certificate — Google (Coursera)",
      "IBM Data Science Specialization Certificate — IBM (Coursera)",
      "UI/UX & Creative Design Pro Course — MyCaptain",
      "Published 5+ UX & Tech Research Articles on Medium with thousands of reads on Dark Patterns, 60-30-10 Rule, and React Native for UX Designers"
    ]
  }
];

export const data = [
  {
    title: "Anubhav Raj",
    links: [
      {
        title: "Portfolio (Vercel)",
        url: "https://anubhavportfolio.vercel.app/",
        img: HeroImg
      },
      {
        title: "Behance (Case Studies)",
        url: "https://www.behance.net/anubhavraj1",
        img: "https://img.icons8.com/color/48/behance.png"
      },
      {
        title: "LinkedIn",
        url: "https://www.linkedin.com/in/anubhx/",
        img: "https://img.icons8.com/color/48/linkedin.png"
      },
      {
        title: "GitHub",
        url: "https://github.com/Anubhx",
        img: "https://img.icons8.com/ios-filled/50/github.png"
      },
      {
        title: "Medium (Publications)",
        url: "https://medium.com/@anubhxv",
        img: "https://img.icons8.com/ios-filled/50/medium-monogram.png"
      }
    ]
  }
];

export const Email_Phone = {
  title: "Contact Information",
  links: [
    {
      title: "Email: anubhav0427@gmail.com",
      url: "mailto:anubhav0427@gmail.com",
      img: "https://img.icons8.com/color/48/gmail-new.png"
    },
    {
      title: "Phone: +91 6200107977",
      url: "tel:+916200107977",
      img: "https://img.icons8.com/color/48/whatsapp--v1.png"
    },
    {
      title: "Location: Bengaluru, India",
      url: "https://maps.google.com/?q=Bengaluru,India",
      img: "https://img.icons8.com/color/48/marker.png"
    }
  ]
};

export const Information = [
  {
    title: "Contact Information",
    links: [
      {
        title: "Email: anubhav0427@gmail.com",
        url: "mailto:anubhav0427@gmail.com",
        img: "https://img.icons8.com/color/48/gmail-new.png"
      },
      {
        title: "Phone: +91 6200107977",
        url: "tel:+916200107977",
        img: "https://img.icons8.com/color/48/whatsapp--v1.png"
      },
      {
        title: "Location: Bengaluru, India",
        url: "https://maps.google.com/?q=Bengaluru,India",
        img: "https://img.icons8.com/color/48/marker.png"
      }
    ]
  }
];