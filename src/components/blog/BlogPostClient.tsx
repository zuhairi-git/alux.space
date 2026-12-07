'use client';

import React, { useState, useEffect } from 'react';
import {
  TwitterShareButton,
  TwitterIcon,
  LinkedinShareButton,
  LinkedinIcon,
  FacebookShareButton,
  FacebookIcon,
} from 'next-share';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

interface BlogPostClientProps {
  children: React.ReactNode;
  shareUrl: string;
  title: string;
}

const BUTTON =
  'flex items-center justify-center size-11 rounded-full surface-elevated hover:border-[var(--primary)]/50 transition-colors';

function ShareButtons({ shareUrl, title, shareOn }: { shareUrl: string; title: string; shareOn: string }) {
  return (
    <>
      <TwitterShareButton url={shareUrl} title={title} aria-label={`${shareOn} Twitter`}>
        <span className={BUTTON}>
          <TwitterIcon size={24} round />
        </span>
      </TwitterShareButton>
      <LinkedinShareButton url={shareUrl} title={title} aria-label={`${shareOn} LinkedIn`}>
        <span className={BUTTON}>
          <LinkedinIcon size={24} round />
        </span>
      </LinkedinShareButton>
      <FacebookShareButton url={shareUrl} quote={title} aria-label={`${shareOn} Facebook`}>
        <span className={BUTTON}>
          <FacebookIcon size={24} round />
        </span>
      </FacebookShareButton>
    </>
  );
}

/**
 * Wraps an article with its share controls: a rail in the page margin once the
 * reader has scrolled, and a row after the article where there is no margin to
 * hold it (below 1280px the rail would sit on top of the text).
 */
export default function BlogPostClient({ children, shareUrl, title }: BlogPostClientProps) {
  const [scrolled, setScrolled] = useState(false);
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const shareOn = t('blog.aria.shareOn');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {scrolled && (
        <nav
          aria-label={t('blog.aria.socialShare')}
          className="fixed start-4 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-2 z-10"
        >
          <ShareButtons shareUrl={shareUrl} title={title} shareOn={shareOn} />
        </nav>
      )}

      {children}

      <nav
        aria-label={t('blog.aria.socialShare')}
        className="mt-10 flex items-center gap-3 xl:hidden"
      >
        <span className="type-ui-label text-[var(--muted-foreground)]">{t('blog.share')}</span>
        <ShareButtons shareUrl={shareUrl} title={title} shareOn={shareOn} />
      </nav>
    </div>
  );
}
