/**
 * Depth layer for the 10 guides (owner strategy 2026-12-25: small and
 * deep, not bulk). Each guide gets a diagnosis table, a decision
 * flowchart panel, a before-you-start identification note, and extra
 * source-backed FAQs — depth on existing pages instead of new posts.
 */
import { guideDepthA } from './guide-depth-a';
import { guideDepthB } from './guide-depth-b';

export interface DiagnosisRow {
  symptom: string;
  cause: string;
  check: string;
  /** 1-based step number in the guide that fixes this cause. */
  step: number;
}

export interface DecisionBranch {
  condition: string;
  action: string;
  kind: 'do' | 'pro';
}

export interface GuideDepth {
  diagnosis: DiagnosisRow[];
  decision: { question: string; branches: DecisionBranch[] };
  beforeYouStart: { title: string; points: string[] };
  faqs: { question: string; answer: string }[];
}

export const guideDepth: Record<string, GuideDepth> = {
  ...guideDepthA,
  ...guideDepthB,
};

export function getGuideDepth(slug: string): GuideDepth | undefined {
  return guideDepth[slug];
}
