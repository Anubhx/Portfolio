import type { CaseStudy } from "@/types/caseStudy";
import { sampoornCaseStudy } from "./sampoorn";
import { flowwiseCaseStudy } from "./flowwise";
import { zomatoGroupCaseStudy } from "./zomatoGroup";
import { sprintmartCaseStudy } from "./sprintmart";

export const CASE_STUDIES: CaseStudy[] = [
  sampoornCaseStudy,
  flowwiseCaseStudy,
  zomatoGroupCaseStudy,
  sprintmartCaseStudy,
];

export function getCaseStudyBySlug(slug: string | undefined): CaseStudy | undefined {
  if (!slug) return undefined;
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}

export function getAdjacentCaseStudies(slug: string): {
  prev: CaseStudy | null;
  next: CaseStudy | null;
} {
  if (CASE_STUDIES.length <= 1) return { prev: null, next: null };
  const idx = CASE_STUDIES.findIndex((cs) => cs.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  const prev = CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];
  return { prev: prev.slug === slug ? null : prev, next: next.slug === slug ? null : next };
}
