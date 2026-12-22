export type CaseStudyMetric = {
  value: string;
  label: string;
  note?: string;
};

export type CaseStudyImage = {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: string;
  /** Phone screenshot with its own rounded, transparent corners */
  phone?: boolean;
  width?: number;
  height?: number;
  /** Mark true when this slot holds a stand-in or existing screen awaiting a dedicated asset */
  isPlaceholder?: boolean;
};

export type CaseStudyInsight = {
  title: string;
  detail: string;
  stat?: string;
  quote?: {
    text: string;
    attribution: string;
  };
};

export type CaseStudyPersona = {
  name: string;
  role: string;
  context: string;
  painPoints: string[];
  needs: string[];
};

export type CaseStudyIteration = {
  title: string;
  finding: string;
  change: string;
  why: string;
  before?: CaseStudyImage;
  after?: CaseStudyImage;
  /** Badges above the two images. Default: before and after testing */
  compareLabels?: [string, string];
};

export type CaseStudyTokenSwatch = {
  name: string;
  value: string;
  usage: string;
};

export type CaseStudy = {
  slug: string;
  /** Index of the card on the home page (e.g. 0 -> #case-0) for "Back to all work" scroll restore */
  homeIndex?: number;
  title: string;
  tagline: string;
  coverImage: CaseStudyImage;
  year: string;
  role: string;
  duration: string;
  team: string;
  tools: string[];
  platform: string;
  industry: string;
  accent: string;
  liveUrl?: string;
  prototypeUrl?: string;
  behanceUrl?: string;

  tldr: string;
  metrics: CaseStudyMetric[];

  /** All narrative sections are optional; omit any section without breaking layout */
  problem?: {
    summary: string;
    businessContext: string;
    points?: string[];
  };

  goals?: {
    intro?: string;
    objectives: string[];
    successMetrics: string[];
  };

  research?: {
    intro: string;
    methods: string[];
    insights: CaseStudyInsight[];
  };

  personas?: {
    intro?: string;
    items: CaseStudyPersona[];
    journeyNotes?: string[];
    diagram?: CaseStudyImage;
  };

  definition?: {
    hmw: string[];
    iaNotes: string[];
    userFlowImage?: CaseStudyImage;
  };

  ideation?: {
    summary: string;
    notes?: string[];
    beforeAfter?: {
      label: string;
      before: CaseStudyImage;
      after: CaseStudyImage;
    };
    gallery?: CaseStudyImage[];
  };

  designSystem?: {
    summary: string;
    typography: { role: string; specimen: string; note: string }[];
    colors: CaseStudyTokenSwatch[];
    annotatedScreens?: CaseStudyImage[];
  };

  testing?: {
    summary: string;
    iterations: CaseStudyIteration[];
  };

  finalSolution?: {
    summary: string;
    screens: CaseStudyImage[];
    figmaEmbedUrl?: string;
  };

  results?: {
    summary: string;
    outcomes: CaseStudyMetric[];
    learnings: string[];
    differently: string[];
    nextSteps: string[];
  };
};
