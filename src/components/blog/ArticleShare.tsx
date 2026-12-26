'use client';

import React from 'react';
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton } from 'next-share';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

const WORD = 'link inline-flex min-h-11 items-center';
/** The share buttons switch their focus outline off in a style attribute; this leaves it to the page. */
const KEEP_FOCUS = { outline: undefined };

/** The places an article can be shared to, as words at its end. */
export default function ArticleShare({ shareUrl, title }: { shareUrl: string; title: string }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const shareOn = t('blog.aria.shareOn');

  return (
    <nav aria-label={t('blog.aria.socialShare')} className="flex flex-wrap items-center gap-x-7 type-lead">
      <span>{t('blog.share')}</span>
      <LinkedinShareButton style={KEEP_FOCUS} url={shareUrl} title={title} aria-label={`${shareOn} LinkedIn`}>
        <span className={WORD}>LinkedIn</span>
      </LinkedinShareButton>
      <TwitterShareButton style={KEEP_FOCUS} url={shareUrl} title={title} aria-label={`${shareOn} Twitter`}>
        <span className={WORD}>Twitter</span>
      </TwitterShareButton>
      <FacebookShareButton style={KEEP_FOCUS} url={shareUrl} quote={title} aria-label={`${shareOn} Facebook`}>
        <span className={WORD}>Facebook</span>
      </FacebookShareButton>
    </nav>
  );
}
