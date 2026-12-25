/**
 * Case-study copy, one file per project and language.
 *
 * To move a study here: write `<slug>/en.ts` (and one file per translation),
 * add it below, and render the route with <CaseStudyArticle slug="…" />.
 * The languages listed here must match `translated` in the project file.
 */
import type { CaseStudy, Locale } from '../schema';

import workflowEn from './workflow/en';
import workflowAr from './workflow/ar';
import workflowFi from './workflow/fi';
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
