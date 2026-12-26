/**
 * Case-study copy, one file per project and language.
 *
 * To add a study: write `<slug>/en.ts` (and one file per translation), add it
 * below, and add a route like the ones in src/app/[locale]/portfolio. The
 * languages listed here must match `translated` in the project file.
 *
 * Import this module on the server only. It holds the text of every study,
 * and a client component that imports it would send all of it to the browser.
 */
import type { CaseStudy, Locale } from '../schema';

import workflowEn from './workflow/en';
import workflowAr from './workflow/ar';
import workflowFi from './workflow/fi';
import marketIntelligenceEn from './market-intelligence/en';
import marketIntelligenceFi from './market-intelligence/fi';
import marketIntelligenceAr from './market-intelligence/ar';
import jobseekingEn from './jobseeking/en';
import jobseekingFi from './jobseeking/fi';
import jobseekingAr from './jobseeking/ar';
import healthcarePrioritizationEn from './healthcare-prioritization/en';
import healthcarePrioritizationFi from './healthcare-prioritization/fi';
import healthcarePrioritizationAr from './healthcare-prioritization/ar';
import accessibilityEn from './accessibility/en';
import accessibilityFi from './accessibility/fi';
import accessibilityAr from './accessibility/ar';
import gameStrategyEn from './game-strategy/en';
import gameStrategyFi from './game-strategy/fi';
import gameStrategyAr from './game-strategy/ar';
import promptforgeEn from './promptforge/en';
import promptforgeFi from './promptforge/fi';
import promptforgeAr from './promptforge/ar';
import axiomEn from './axiom/en';
import axiomFi from './axiom/fi';
import axiomAr from './axiom/ar';
import delegateEn from './delegate/en';
import delegateFi from './delegate/fi';
import delegateAr from './delegate/ar';
import intelligenceByDesignEn from './intelligence-by-design/en';
import intelligenceByDesignFi from './intelligence-by-design/fi';
import intelligenceByDesignAr from './intelligence-by-design/ar';
import promptAsUxEn from './prompt-as-ux/en';
import promptAsUxFi from './prompt-as-ux/fi';
import promptAsUxAr from './prompt-as-ux/ar';
import cueMastersEn from './cue-masters/en';
import droneDriftEn from './drone-drift/en';
import flappyPaperEn from './flappy-paper/en';
import hollowCountyEn from './hollow-county/en';
import horizonRacerEn from './horizon-racer/en';
import mugSquadsEn from './mug-squads/en';
import quantoEn from './quanto/en';
import sugarBreakEn from './sugar-break/en';
import unhoardEn from './unhoard/en';
import warverseEn from './warverse/en';

type StudyLanguages = { en: CaseStudy } & Partial<Record<Exclude<Locale, 'en'>, CaseStudy>>;

export const caseStudies: Record<string, StudyLanguages> = {
  workflow: { en: workflowEn, fi: workflowFi, ar: workflowAr },
  'market-intelligence': { en: marketIntelligenceEn, fi: marketIntelligenceFi, ar: marketIntelligenceAr },
  jobseeking: { en: jobseekingEn, fi: jobseekingFi, ar: jobseekingAr },
  'healthcare-prioritization': { en: healthcarePrioritizationEn, fi: healthcarePrioritizationFi, ar: healthcarePrioritizationAr },
  accessibility: { en: accessibilityEn, fi: accessibilityFi, ar: accessibilityAr },
  'game-strategy': { en: gameStrategyEn, fi: gameStrategyFi, ar: gameStrategyAr },
  promptforge: { en: promptforgeEn, fi: promptforgeFi, ar: promptforgeAr },
  axiom: { en: axiomEn, fi: axiomFi, ar: axiomAr },
  delegate: { en: delegateEn, fi: delegateFi, ar: delegateAr },
  'intelligence-by-design': { en: intelligenceByDesignEn, fi: intelligenceByDesignFi, ar: intelligenceByDesignAr },
  'prompt-as-ux': { en: promptAsUxEn, fi: promptAsUxFi, ar: promptAsUxAr },
  'cue-masters': { en: cueMastersEn },
  'drone-drift': { en: droneDriftEn },
  'flappy-paper': { en: flappyPaperEn },
  'hollow-county': { en: hollowCountyEn },
  'horizon-racer': { en: horizonRacerEn },
  'mug-squads': { en: mugSquadsEn },
  quanto: { en: quantoEn },
  'sugar-break': { en: sugarBreakEn },
  unhoard: { en: unhoardEn },
  warverse: { en: warverseEn },
};

/** The study in `locale`, or in English when it has not been translated. */
export function getCaseStudy(
  slug: string,
  locale: string
): { study: CaseStudy; language: Locale; translated: boolean } | null {
  const languages = caseStudies[slug];
  if (!languages) return null;
  const match = (languages as Partial<Record<string, CaseStudy>>)[locale];
  return match
    ? { study: match, language: locale as Locale, translated: true }
    : { study: languages.en, language: 'en', translated: false };
}
