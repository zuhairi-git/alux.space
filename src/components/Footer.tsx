'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { i18n } from '@/i18n';
import { BrandLogo, Button, Icon } from '@/design-system';
import { triggerCommandMenu } from '@/components/ui/CommandMenu';
import { useAnalyticsTracking } from '../../seo/AnalyticsProvider';

export default function Footer() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent, trackNavigation, trackSocialShare } = useAnalyticsTracking();

  // Hide global footer inside Design Studio, Mobile Device Studio, and Fullscreen Admin Portal
  if (
    pathname?.startsWith('/design') ||
    pathname?.startsWith('/mobile') ||
    pathname?.includes('/portfolio/workflow/admin')
  ) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  const localizedHref = (path: string) => {
    if (path === '/design') return '/design';
    if (path.startsWith('/') && i18n.locales.some((loc) => path === `/${loc}` || path.startsWith(`/${loc}/`))) {
      return path;
    }
    return path === '/' ? `/${locale}` : `/${locale}${path}`;
  };

  const handleFooterLinkClick = (label: string, destination: string) => {
    trackNavigation(destination, 'internal');
    trackEvent('footer_link_click', 'footer', label);
  };

  const ecosystemLinks = [
    { href: '/', textKey: 'nav.home' },
    { href: '/portfolio', textKey: 'nav.portfolio' },
    { href: '/blog', textKey: 'nav.blog' },
    { href: '/audio', textKey: 'nav.audio' },
    { href: '/prompt', textKey: 'nav.prompts' },
    { href: '/design', textKey: 'nav.designSystem' },
  ];

  const flagshipLinks = [
    { href: '/portfolio/workflow', textKey: 'portfolio.cases.collaboration' },
    { href: '/portfolio/market-intelligence', textKey: 'portfolio.cases.marketIntelligence' },
    { href: '/portfolio/jobseeking', textKey: 'portfolio.cases.jobseeking' },
    { href: '/portfolio/healthcare-prioritization', textKey: 'portfolio.cases.healthcare' },
    { href: '/portfolio/promptforge', textKey: 'portfolio.cases.promptforge' },
    { href: '/portfolio/axiom', textKey: 'portfolio.cases.axiom' },
  ];

  return (
    <footer
      id="footer"
      role="contentinfo"
      aria-label={t('footer.aria.siteFooter')}
      className="bg-[var(--surface-1)] border-t border-[var(--border-subtle)] pt-16 pb-28 md:pb-12"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subtle)]">
          {/* Identity & Colophon */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href={localizedHref('/')}
              aria-label="Alux home"
              className="inline-flex items-center gap-3 max-md:min-h-11 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <BrandLogo size="md" tone="primary" label="none" />
              <div>
                <div className="type-h4 text-[var(--foreground)]">
                  Ali Al-Zuhairi
                </div>
                <div className="type-micro text-[var(--muted-foreground)]">
                  {t('footer.profession')} · {t('footer.location')}
                </div>
              </div>
            </Link>

            <p className="type-body-sm text-[var(--muted-foreground)] max-w-md">
              {t('home.about.quote')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/ali-zuhairi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('footer.aria.socialPlatform')} LinkedIn`}
                onClick={() => {
                  trackSocialShare('LinkedIn', 'profile_visit', 'https://www.linkedin.com/in/ali-zuhairi/');
                  trackEvent('social_click', 'footer', 'LinkedIn');
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 max-md:min-h-11 rounded-xl surface-elevated type-micro font-semibold text-[var(--foreground)] hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-colors"
              >
                <Icon name="open_in_new" size="xs" />
                <span>LinkedIn</span>
              </a>
              <Button
                variant="tertiary"
                size="sm"
                onClick={triggerCommandMenu}
                leftIcon={<Icon name="search" size="xs" />}
                className="rounded-xl border border-[var(--border-subtle)]"
              >
                <span>{t('nav.search')}</span>
                <kbd className="font-mono-tabular type-micro opacity-60">⌘K</kbd>
              </Button>
            </div>
          </div>

          {/* Ecosystem Links */}
          <div className="md:col-span-3">
            <h4 className="editorial-kicker mb-4">{t('footer.quickLinks')}</h4>
            <nav aria-label={t('footer.aria.quickLinks')}>
              <ul className="md:space-y-2.5">
                {ecosystemLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localizedHref(link.href)}
                      onClick={() => handleFooterLinkClick(t(link.textKey), link.href)}
                      className="type-body-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors inline-flex items-center gap-1.5 max-md:min-h-11 max-md:min-w-11"
                    >
                      <span>{t(link.textKey)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Flagship Portfolio Links */}
          <div className="md:col-span-4">
            <h4 className="editorial-kicker mb-4">{t('footer.portfolio')}</h4>
            <nav aria-label={t('footer.aria.portfolioLinks')}>
              <ul className="md:space-y-2.5">
                {flagshipLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localizedHref(link.href)}
                      onClick={() => handleFooterLinkClick(t(link.textKey), link.href)}
                      className="type-body-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors inline-flex items-center gap-1.5 max-md:min-h-11 max-md:min-w-11"
                    >
                      <span>{t(link.textKey)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom Legal & Status Bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 type-micro text-[var(--muted-foreground)]">
          <div>
            &copy; {currentYear} Ali Al-Zuhairi. {t('footer.copyright')}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>EN · FI · AR (RTL)</span>
            <span>Alux Foundations 2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
