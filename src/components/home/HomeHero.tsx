import React from 'react';
import Icon from '@/components/ui/Icon';
import SearchTrigger from '@/components/ui/SearchTrigger';
import TrackedLink from '@/components/TrackedLink';
import { getButtonClassName } from '@/components/ui/button-classes';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { PORTRAIT_COPY } from '@/data/portraitCopy';
import { localizePath, type Locale } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import ExperienceStats from './ExperienceStats';
import PortraitCard from './PortraitCard';

export default function HomeHero({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  // The eyebrow reads "NAME · ROLE × ROLE × ROLE" in every locale: the name
  // leads a ruled nameplate and the roles become a numbered index.
  const [name, rolesText = ''] = copy.heroEyebrow.split(' · ');
  const roles = rolesText.split(' × ').map((role) => role.trim()).filter(Boolean);

  return (
    <section className="container mx-auto px-4 max-w-6xl pb-16 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="hero-statement lg:col-span-7 space-y-6">
          <div className="hero-statement__meta">
            <div className="hero-statement__nameline">
              <p className="editorial-kicker hero-statement__name">{name}</p>
              <span className="hero-statement__rule" aria-hidden="true" />
            </div>
            {roles.length > 0 && (
              <ol className="hero-statement__roles">
                {roles.map((role, index) => (
                  <li key={role} className="hero-statement__role">
                    <span className="hero-statement__index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    {role}
                  </li>
                ))}
              </ol>
            )}
          </div>

          <h1 className="type-display hero-statement__title">
            {copy.heroTitlePre}
            <span className="hero-statement__mark">{copy.heroTitleHighlight}</span>
            <span className="hero-statement__end">{copy.heroTitlePost}</span>
          </h1>

          <p className="type-lead text-[var(--muted-foreground)] measure-lead hero-statement__lead">
            {copy.heroDescription}
          </p>

          <div className="space-y-5 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <TrackedLink
                href={localizePath('/portfolio', locale)}
                event={['hero_cta_portfolio', 'home', locale]}
                className={getButtonClassName({ size: 'lg', className: 'gap-2 rounded-xl' })}
              >
                <span>{copy.ctaPrimary}</span>
                <Icon name="arrow_forward" size="sm" className="rtl-mirror" />
              </TrackedLink>
              <TrackedLink
                href="#flagship-ecosystems"
                event={['hero_cta_prototypes', 'home', locale]}
                className={getButtonClassName({ variant: 'secondary', size: 'lg', className: 'gap-2 rounded-xl' })}
              >
                <Icon name="ios" size="sm" />
                <span>{copy.ctaPrototypes}</span>
              </TrackedLink>
            </div>
            <SearchTrigger
              variant="field"
              label={getTranslation(locale, 'nav.search')}
              placeholder={getTranslation(locale, 'command.placeholder')}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <PortraitCard
            person={{
              role: copy.portraitRole,
              location: copy.portraitLocation,
              proof: copy.portraitCaption.split(' · '),
              nowRole: copy.nowRole,
              nowCompany: copy.nowCompany,
              nowPeriod: copy.nowPeriod,
              languages: copy.spokenLanguages,
            }}
            portrait={PORTRAIT_COPY[locale as Locale] ?? PORTRAIT_COPY.en}
            locale={locale}
          />
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <ExperienceStats locale={locale} />
      </div>
    </section>
  );
}
