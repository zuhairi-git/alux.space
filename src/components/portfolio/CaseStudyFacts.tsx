import React from 'react';
import type { CaseStudy } from '@/content/schema';
import { getLocaleConfig } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { listText } from './list-text';

/** Who, when and with what: a small label at the start of the wall, before the first chapter. */
export default function CaseStudyFacts({ study, locale }: { study: Pick<CaseStudy, 'roles' | 'facts'>; locale: string }) {
  const roles = listText(study.roles);
  const hasRolesFact = study.facts.some((fact) => fact.value === roles);
  return (
    <div className="case-facts">
      {roles && !hasRolesFact && <p className="case-roles">{roles}</p>}
      {study.facts.length > 0 && (
        <dl>
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {/* Until each figure has a confirmed source (decision D2), the study says so once, up front. */}
      <p lang={locale} dir={getLocaleConfig(locale).dir} className="case-figures-note">
        {getTranslation(locale, 'caseStudy.figuresNote')}
      </p>
    </div>
  );
}
