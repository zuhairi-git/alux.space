'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchTrigger from '@/components/ui/SearchTrigger';
import { useLanguage } from '@/context/LanguageContext';
import { LINKEDIN_URL } from '@/data/links';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { useAnalyticsTracking } from '../../seo/AnalyticsProvider';
import { LanguageList } from './LanguageSwitcher';

const SITE_LINKS = [
  { href: '/', textKey: 'nav.home' },
  { href: '/portfolio', textKey: 'nav.portfolio' },
  { href: '/blog', textKey: 'nav.blog' },
  { href: '/audio', textKey: 'nav.audio' },
  { href: '/prompt', textKey: 'nav.prompts' },
  { href: '/design', textKey: 'nav.designSystem' },
];

const WORK_LINKS = [
  { href: '/portfolio/workflow', textKey: 'portfolio.cases.collaboration' },
  { href: '/portfolio/market-intelligence', textKey: 'portfolio.cases.marketIntelligence' },
  { href: '/portfolio/jobseeking', textKey: 'portfolio.cases.jobseeking' },
  { href: '/portfolio/healthcare-prioritization', textKey: 'portfolio.cases.healthcare' },
  { href: '/portfolio/promptforge', textKey: 'portfolio.cases.promptforge' },
  { href: '/portfolio/axiom', textKey: 'portfolio.cases.axiom' },
];

/**
 * The end of every page: the site and the main works in ruled columns, how to
 * reach Ali, and the page in the other languages.
 */
export default function Footer() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent, trackNavigation, trackSocialShare } = useAnalyticsTracking();

  // Not in the design system, the device studio or the full-screen admin portal.
  if (
    pathname?.startsWith('/design') ||
    pathname?.startsWith('/mobile') ||
    pathname?.includes('/portfolio/workflow/admin')
  ) {
    return null;
  }

  const here = pathname?.replace(/\/$/, '');

  const column = (heading: string, label: string, links: typeof SITE_LINKS, className: string) => (
    // Rows are shared by the columns, so a name on two lines moves both.
    <div className={`row-span-7 grid grid-rows-subgrid ${className}`}>
      <h2 className="px-page py-4 type-body-sm font-normal text-[var(--muted-foreground)]">{heading}</h2>
      <nav aria-label={label} className="row-span-6 grid grid-rows-subgrid">
        <ul className="row-span-6 grid grid-rows-subgrid">
          {links.map(({ href, textKey }) => {
            const target = href === '/design' ? href : localizePath(href, locale);
            return (
              <li key={href} className="rule-t">
                <Link
                  href={target}
                  aria-current={here === target ? 'page' : undefined}
                  onClick={() => {
                    trackNavigation(href, 'internal');
                    trackEvent('footer_link_click', 'footer', t(textKey));
                  }}
                  className="flex h-full min-h-14 items-center px-page py-2 type-h3"
                >
                  <span className="mark-sweep">{t(textKey)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );

  return (
    <footer
      id="footer"
      role="contentinfo"
      aria-label={t('footer.aria.siteFooter')}
      className="bg-[var(--background)] text-[var(--foreground)] rule-t-strong"
    >
      <div className="grid grid-rows-[3.5rem] md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.25fr]">
        {column(t('footer.quickLinks'), t('footer.aria.quickLinks'), SITE_LINKS, '')}
        {column(
          t('footer.portfolio'),
          t('footer.aria.portfolioLinks'),
          WORK_LINKS,
          'border-[var(--border-strong)] max-md:border-t-[length:var(--rule-width-strong)] md:border-s',
        )}
        <div className="flex flex-col gap-y-10 border-[var(--border-strong)] px-page pb-8 pt-4 max-xl:border-t-[length:var(--rule-width-strong)] md:max-xl:col-span-2 xl:row-span-7 xl:border-s">
          <h2 className="type-body-sm font-normal text-[var(--muted-foreground)]">{t('footer.contact')}</h2>
          <p className="type-h1">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('footer.aria.socialPlatform')} LinkedIn`}
              onClick={() => {
                trackSocialShare('LinkedIn', 'profile_visit', LINKEDIN_URL);
                trackEvent('social_click', 'footer', 'LinkedIn');
              }}
              className="underline decoration-[0.05em] underline-offset-[0.1em]"
            >
              <span className="mark-sweep">LinkedIn</span>
            </a>
          </p>
          <div className="mt-auto space-y-3">
            <p className="type-lead measure-lead">{t('home.about.quote')}</p>
            <p className="type-ui-body">
              <span className="font-semibold">Ali Al-Zuhairi</span>
              <br />
              {t('footer.profession')}
              <br />
              {t('footer.location')}
            </p>
          </div>
        </div>
      </div>

      <LanguageList className="px-page py-4 type-h3 font-normal rule-t max-lg:grid max-lg:grid-cols-4" />

      {/* The end of the line is left free for the back-to-top button. */}
      <div className="px-page py-3 rule-t">
        <div className="flex flex-wrap items-center gap-x-10 pe-16 type-ui-body">
          <p>
            &copy; {new Date().getFullYear()} Ali Al-Zuhairi. <span className="inline-block">{t('footer.copyright')}</span>
          </p>
          <SearchTrigger label={t('nav.search')} />
        </div>
      </div>
    </footer>
  );
}
