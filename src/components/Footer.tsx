'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ArrowLink from '@/components/ui/ArrowLink';
import { useLanguage } from '@/context/LanguageContext';
import { LINKEDIN_URL } from '@/data/links';
import Picture from '@/design-system/space/Picture';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { useAnalyticsTracking } from '../../seo/AnalyticsProvider';
import { LanguageList } from './LanguageSwitcher';

const LINKS = [
  { href: '/', textKey: 'nav.home' },
  { href: '/portfolio', textKey: 'nav.portfolio' },
  { href: '/blog', textKey: 'nav.blog' },
  { href: '/audio', textKey: 'nav.audio' },
  { href: '/prompt', textKey: 'nav.prompts' },
  { href: '/design', textKey: 'nav.designSystem' },
];

/** Full-screen tools: the design system, the device studio and the admin portal. */
const isTool = (pathname: string | null) =>
  Boolean(pathname && (/^\/(design|mobile)(\/|$)/.test(pathname) || pathname.includes('/portfolio/workflow/admin')));

/**
 * The closing shot at the end of every page: one last wide view of the world
 * you are in, with the name, a few links and the small print on its lower
 * part. The view itself is laid out in space.css, the words in footer.css.
 */
export default function Footer() {
  const pathname = usePathname();
  const { locale, config } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent, trackNavigation, trackSocialShare } = useAnalyticsTracking();
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const hidden = isTool(pathname);

  // Back-to-top steps aside while the footer, with its own way up, is on the screen.
  useEffect(() => {
    if (hidden || !root.current) return;
    const words = root.current.querySelector('.site-foot') ?? root.current;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    observer.observe(words);
    return () => observer.disconnect();
  }, [hidden]);

  if (hidden) return null;
  const here = pathname?.replace(/\/$/, '');

  return (
    <footer ref={root} id="footer" className="site-footer" aria-label={t('footer.aria.siteFooter')} data-seen={seen || undefined}>
      <Picture name="end" className="closing-view" />
      <div className="site-foot">
        <div className="site-foot__who">
          <p className="site-foot__name" dir="ltr" lang="en">
            Ali Al-Zuhairi
          </p>
          <p className="type-body">
            {t('footer.profession')}
            <br />
            {t('footer.location')}
          </p>
        </div>

        <nav aria-label={t('footer.aria.quickLinks')} className="site-foot__links">
          <ul>
            {LINKS.map(({ href, textKey }) => {
              const target = href === '/design' ? href : localizePath(href, locale);
              return (
                <li key={href}>
                  <Link
                    href={target}
                    aria-current={here === target ? 'page' : undefined}
                    onClick={() => {
                      trackNavigation(href, 'internal');
                      trackEvent('footer_link_click', 'footer', t(textKey));
                    }}
                  >
                    <span className="mark-sweep">{t(textKey)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="site-foot__contact type-body">
          <ArrowLink
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('footer.contact')}: LinkedIn`}
            onClick={() => {
              trackSocialShare('LinkedIn', 'profile_visit', LINKEDIN_URL);
              trackEvent('social_click', 'footer', 'LinkedIn');
            }}
          >
            LinkedIn
          </ArrowLink>
        </p>

        <div className="site-foot__small type-ui-meta">
          <p>
            &copy; {new Date().getFullYear()} Ali Al-Zuhairi. {t('footer.copyright')}
            {config.machineTranslated && <> {t('translationBadge.machineTranslated')}.</>}
          </p>
          <LanguageList />
        </div>
      </div>
    </footer>
  );
}
