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

type StudyLanguages = { en: CaseStudy } & Partial<Record<Exclude<Locale, 'en'>, CaseStudy>>;

export const caseStudies: Record<string, StudyLanguages> = {
  workflow: { en: workflowEn, fi: workflowFi, ar: workflowAr },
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
