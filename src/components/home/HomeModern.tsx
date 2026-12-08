'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import ExperienceStats from './ExperienceStats';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { triggerCommandMenu } from '@/components/ui/CommandMenu';
import { localizePath } from '@/i18n';
import { HOME_COPY } from '@/data/homeCopy';
import { leadPost, postCopy, posts } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import { audioLibrary, getAudioBySlug } from '@/content/audio';
import { readingTimeLabel } from '@/utils/readingTime';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';

const LINKEDIN_URL = 'https://www.linkedin.com/in/ali-zuhairi/';

const TESTIMONIALS_BY_LOCALE = {
  en: [
    {
      text: "Ali is a creative product designer. You will find a lot of artists with too busy layouts and art forms. But Ali takes a lead in impressive yet simple and relevant product designs. He has this cunning ability to solve complex problem with simple solutions using his design skills. His arts speaks visually, does the job perfectly and leaves a long lasting impression.",
      name: 'Fahad M',
      position: 'IT Contractor | Travelodge Hotels Limited',
      initials: 'FM',
      highlights: ['creative product designer', 'impressive yet simple', 'solve complex problem with simple solutions'],
    },
    {
      text: 'Ali is an exceptional and experienced UI/UX designer with more than ten years of professional experience specialising in product design for technology companies. Ali believes that design is not about deliverables and beautiful pixels but about solving problems and achieving business and user goals. He always delivers on time and on budget.',
      name: 'Constantin Buda',
      position: 'CMO at Vidalico Digital | Hubspot Agency Partner',
      initials: 'CB',
      highlights: ['exceptional and experienced', 'more than ten years', 'solving problems and achieving business and user goals'],
    },
  ],
  fi: [
    {
      text: 'Ali on luova tuotesuunnittelija. Ali on edelläkävijä vaikuttavissa mutta yksinkertaisissa ja merkityksellisissä tuotesuunnitteluissa. Hänellä on kyky ratkaista monimutkaisia ongelmia yksinkertaisilla ratkaisuilla ja jättää pitkäaikaisen vaikutelman.',
      name: 'Fahad M',
      position: 'IT-urakoitsija | Travelodge Hotels Limited',
      initials: 'FM',
      highlights: ['luova tuotesuunnittelija', 'vaikuttavissa mutta yksinkertaisissa', 'ratkaista monimutkaisia ongelmia yksinkertaisilla ratkaisuilla'],
    },
    {
      text: 'Ali on poikkeuksellinen ja kokenut UI/UX-suunnittelija, jolla on yli kymmenen vuoden ammattikokemus teknologiayrityksissä. Suunnittelu ei ole hänelle pelkkiä pikseleitä, vaan ongelmien ratkaisemista sekä liiketoiminnan ja käyttäjien tavoitteiden saavuttamista.',
      name: 'Constantin Buda',
      position: 'CMO, Vidalico Digital | Hubspot Agency Partner',
      initials: 'CB',
      highlights: ['poikkeuksellinen ja kokenut', 'yli kymmenen vuoden ammattikokemus', 'liiketoiminnan ja käyttäjien tavoitteiden saavuttamisesta'],
    },
  ],
  ar: [
    {
      text: 'علي مصمم منتجات مبدع يتصدّر في تقديم تصاميم مؤثرة وبسيطة وذات صلة حقيقية بالمنتج. يمتلك قدرة استثنائية على حل المشكلات المعقدة بحلول واضحة تترك انطباعاً طويل الأمد.',
      name: 'Fahad M',
      position: 'مستشار تقنية معلومات | Travelodge Hotels Limited',
      initials: 'FM',
      highlights: ['مصمم منتجات مبدع', 'حل المشكلات المعقدة بحلول واضحة'],
    },
    {
      text: 'علي مصمم واجهات وتجربة مستخدم متمرس بخبرة تتجاوز عشر سنوات في شركات التقنية. يؤمن بأن التصميم ليس مجرد عناصر جمالية بل حل للمشكلات وتحقيق لأهداف العمل والمستخدمين، مع التزام دائم بالوقت والميزانية.',
      name: 'Constantin Buda',
      position: 'المدير التنفيذي للتسويق | Vidalico Digital',
      initials: 'CB',
      highlights: ['خبرة تتجاوز عشر سنوات', 'حل للمشكلات وتحقيق لأهداف العمل والمستخدمين'],
    },
  ],
};

export default function HomeModern() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent } = useAnalyticsTracking();
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();

  const copy = HOME_COPY[locale as keyof typeof HOME_COPY] ?? HOME_COPY.en;
  const [activeEcosystemId, setActiveEcosystemId] = useState<'workflow' | 'market' | 'jobseeking'>('workflow');

  const activeEcosystem =
    copy.flagships.find((item) => item.id === activeEcosystemId) ?? copy.flagships[0];

  // The article that leads the blog also leads here, with its narration when it
  // has one; otherwise the audio card falls back to a featured audio item.
  const featuredPost = leadPost(posts);
  const featuredCopy = featuredPost ? postCopy(featuredPost, locale) : null;
  const narration = featuredPost?.audio ? getAudioBySlug(featuredPost.audio) : null;
  const featuredAudio = narration ?? audioLibrary.find((audio) => audio.featured) ?? audioLibrary[0];
  // A narration plays under the post's id, so Home, the blog index and the
  // article all show the same playing state.
  const featuredTrackId = narration && featuredPost ? featuredPost.slug : featuredAudio.id;
  const featuredAudioTitle = narration && featuredCopy ? featuredCopy.title : featuredAudio.title;

  const isFeaturedTrackPlaying = currentTrack?.id === featuredTrackId && isPlaying;

  const handleFeaturedAudioToggle = () => {
    playTrack({
      id: featuredTrackId,
      title: featuredAudioTitle,
      subtitle: `${featuredAudio.author} · ${t('blog.audioVersion')}`,
      src: featuredAudio.filePath,
      slug: featuredAudio.slug,
      durationLabel: featuredAudio.duration,
    });
    trackEvent('home_audio_toggle', 'audio', featuredAudio.slug);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main id="main-content" className="pt-10 md:pt-32 pb-20">
        {/* =========================================================
            00 · EDITORIAL HERO
           ========================================================= */}
        <section className="container mx-auto px-4 max-w-6xl pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Thesis */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full surface-panel type-micro text-[var(--foreground)]/90">
                <span className="h-2 w-2 rounded-full bg-[var(--color-success)] animate-pulse" />
                <span>{copy.statusBadge}</span>
              </div>

              <p className="editorial-kicker">{copy.heroEyebrow}</p>

              <h1 className="type-display">
                {copy.heroTitlePre}
                <span className="bg-gradient-to-r from-[var(--primary)] via-[var(--gradient-mid)] to-[var(--gradient-end)] bg-clip-text text-transparent">
                  {copy.heroTitleHighlight}
                </span>
                {copy.heroTitlePost}
              </h1>

              <p className="type-lead text-[var(--muted-foreground)] measure-lead">
                {copy.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={localizePath('/portfolio', locale)}
                  onClick={() => trackEvent('hero_cta_portfolio', 'home', locale)}
                  className="ds-btn ds-btn--primary inline-flex items-center gap-2 h-12 px-6 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] type-body-sm font-semibold shadow-lg hover:opacity-95 transition-all"
                >
                  <span>{copy.ctaPrimary}</span>
                  <Icon name="arrow_forward" size="sm" className="rtl-mirror" />
                </Link>

                <a
                  href="#flagship-ecosystems"
                  onClick={() => trackEvent('hero_cta_prototypes', 'home', locale)}
                  className="ds-btn ds-btn--secondary inline-flex items-center gap-2 h-12 px-5 rounded-xl surface-panel hover:border-[var(--primary)]/50 type-body-sm font-semibold text-[var(--foreground)] transition-colors"
                >
                  <Icon name="ios" size="sm" tone="primary" />
                  <span>{copy.ctaPrototypes}</span>
                </a>

                <Button
                  variant="tertiary"
                  size="lg"
                  onClick={triggerCommandMenu}
                  leftIcon={<Icon name="search" size="sm" />}
                  className="rounded-xl border border-[var(--border-subtle)] max-sm:hidden"
                >
                  <span className="font-mono-tabular type-micro text-[var(--muted-foreground)]">⌘K</span>
                </Button>
              </div>
            </div>

            {/* Right Portrait & Craft Ledger Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:max-w-none surface-panel rounded-3xl p-4 sm:p-5">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[var(--surface-2)]">
                  <Image
                    src="/images/me/ali.webp"
                    alt="Ali Al-Zuhairi"
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 440px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                  <div className="absolute bottom-3.5 inset-x-3.5 flex items-end justify-between gap-3 text-white">
                    <div>
                      <div className="type-body font-bold leading-tight">Ali Al-Zuhairi</div>
                      <div className="type-micro text-white/80">{copy.portraitRole}</div>
                    </div>
                    <span className="type-micro px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-md border border-white/15">
                      {copy.portraitLocation}
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 px-1 flex items-center justify-between gap-2 type-micro text-[var(--muted-foreground)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="verified" size="xs" tone="primary" />
                    <span>{copy.portraitCaption}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Discipline Telemetry */}
          <div className="mt-12 md:mt-16">
            <ExperienceStats />
          </div>
        </section>

        {/* =========================================================
            01 · INTERACTIVE FLAGSHIP PRODUCT STAGE
           ========================================================= */}
        <section
          id="flagship-ecosystems"
          className="py-16 md:py-24 border-y border-[var(--border-subtle)] bg-[var(--surface-1)]/60"
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2.5">
                <p className="editorial-kicker">{copy.flagshipKicker}</p>
                <h2 className="type-h2">
                  {copy.flagshipTitle}
                </h2>
                <p className="type-body text-[var(--muted-foreground)] measure-reading">
                  {copy.flagshipSubtitle}
                </p>
              </div>

              {/* Ecosystem Selector Tabs */}
              <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl surface-elevated shrink-0">
                {copy.flagships.map((eco, idx) => {
                  const selected = eco.id === activeEcosystem.id;
                  return (
                    <Button
                      key={eco.id}
                      variant={selected ? 'primary' : 'tertiary'}
                      size="sm"
                      onClick={() => setActiveEcosystemId(eco.id)}
                      className="rounded-xl"
                    >
                      <span className="type-micro nums-tabular opacity-75">0{idx + 1}</span>
                      <span>{eco.title.split(' ')[0]}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Active Flagship Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEcosystem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="surface-panel rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Left Narrative + Metrics + Direct App Launchers */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <span className="type-micro text-[var(--primary)]">{activeEcosystem.kicker}</span>
                    <h3 className="type-h3">
                      {activeEcosystem.title}
                    </h3>
                    <p className="type-body text-[var(--muted-foreground)] measure-reading">
                      {activeEcosystem.thesis}
                    </p>
                  </div>

                  {/* Quantified Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    {activeEcosystem.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl surface-elevated p-3.5 text-start"
                      >
                        <div className="type-h3 nums-tabular text-[var(--primary)]">
                          {metric.value}
                        </div>
                        <div className="type-micro text-[var(--muted-foreground)] mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Architectural Highlights */}
                  <ul className="space-y-2">
                    {activeEcosystem.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 type-body-sm text-[var(--foreground)]/90">
                        <Icon name="check_circle" size="sm" tone="primary" className="mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Direct OS / Web Prototype Launch Pills */}
                  <div className="pt-2 space-y-3">
                    <div className="flex flex-wrap gap-2.5">
                      {activeEcosystem.platforms.map((plat) => {
                        const targetHref = plat.external
                          ? plat.href
                          : localizePath(plat.href, locale);
                        return (
                          <Link
                            key={plat.id}
                            href={targetHref}
                            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl surface-elevated hover:border-[var(--primary)]/60 hover:text-[var(--primary)] transition-colors type-body-sm font-semibold"
                          >
                            <Icon name={plat.icon} size="sm" tone="primary" />
                            <span>{plat.label}</span>
                            <span className="type-micro px-2 py-0.5 rounded-md bg-[var(--primary)]/12 text-[var(--primary)]">
                              {plat.badge}
                            </span>
                          </Link>
                        );
                      })}
                    </div>

                    <div>
                      <Link
                        href={localizePath(activeEcosystem.caseStudyHref, locale)}
                        className="inline-flex items-center gap-2 type-body-sm font-semibold text-[var(--primary)] hover:underline"
                      >
                        <span>{copy.flagshipReadCase}</span>
                        <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Visual Stage Card */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-2)] aspect-[4/3.4] shadow-xl group">
                    <Image
                      src={activeEcosystem.coverImage}
                      alt={activeEcosystem.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 460px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-3">
                      <div className="text-white">
                        <div className="type-micro text-white/75">
                          Alux Device &amp; Web Studio
                        </div>
                        <div className="type-body-sm font-semibold">{activeEcosystem.title}</div>
                      </div>
                      <Link
                        href={
                          activeEcosystem.platforms[0].external
                            ? activeEcosystem.platforms[0].href
                            : localizePath(activeEcosystem.platforms[0].href, locale)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-black type-micro font-semibold hover:opacity-90 transition-opacity shrink-0"
                      >
                        <span>{copy.flagshipTryApp}</span>
                        <Icon name="open_in_new" size="xs" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =========================================================
            02 · STRATEGY, SYSTEMS & AI-NATIVE UX CASE STUDIES
           ========================================================= */}
        <section className="container mx-auto px-4 max-w-6xl py-16 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="editorial-kicker">{copy.strategicKicker}</p>
              <h2 className="type-h2">
                {copy.strategicTitle}
              </h2>
              <p className="type-body text-[var(--muted-foreground)] measure-reading">
                {copy.strategicSubtitle}
              </p>
            </div>
            <Link
              href={localizePath('/portfolio', locale)}
              className="inline-flex items-center gap-2 type-body-sm font-semibold text-[var(--primary)] hover:underline shrink-0"
            >
              <span>{copy.strategicViewAll}</span>
              <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {copy.strategicItems.map((item) => (
              <Link
                key={item.slug}
                href={localizePath(item.slug, locale)}
                className="group surface-panel rounded-2xl p-6 flex flex-col justify-between hover:border-[var(--primary)]/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="h-10 w-10 rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] flex items-center justify-center">
                      <Icon name={item.icon} size="sm" />
                    </span>
                    <span className="type-micro px-2.5 py-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border-subtle)] text-[var(--muted-foreground)]">
                      {item.badge}
                    </span>
                  </div>
                  <div className="type-micro text-[var(--primary)] mb-1.5">{item.kicker}</div>
                  <h3 className="type-h4 group-hover:text-[var(--primary)] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="type-body-sm text-[var(--muted-foreground)]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between type-micro font-semibold text-[var(--primary)]">
                  <span>{copy.flagshipReadCase}</span>
                  <Icon
                    name="arrow_forward"
                    size="xs"
                    className="rtl-mirror transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================
            03 · LEADERSHIP, CAREER TRAJECTORY & OPERATING MODEL
           ========================================================= */}
        <section
          id="digital-dreams"
          className="py-16 md:py-24 border-y border-[var(--border-subtle)] bg-[var(--surface-1)]/60"
        >
          <div className="container mx-auto px-4 max-w-6xl space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="editorial-kicker">{copy.ledgerKicker}</p>
              <h2 className="type-h2">
                {copy.ledgerTitle}
              </h2>
            </div>

            {/* Row 1: Philosophy (7 cols) + Current Leadership Role (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 surface-panel rounded-3xl p-6 sm:p-8 space-y-4">
                <h3 className="type-h3">
                  {copy.aboutHeading}
                </h3>
                {copy.aboutParagraphs.map((para) => (
                  <p key={para} className="type-body text-[var(--muted-foreground)]">
                    {para}
                  </p>
                ))}
                <div className="pt-3 flex flex-wrap gap-2">
                  {copy.spokenLanguages.map((lang) => (
                    <span
                      key={lang.code}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl surface-elevated type-micro"
                    >
                      <strong className="font-semibold text-[var(--primary)]">{lang.code}</strong>
                      <span className="font-semibold">{lang.name}</span>
                      <span className="text-[var(--muted-foreground)]">· {lang.level}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-[var(--border-strong)]">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 type-micro text-[var(--primary)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" />
                    <span>{copy.nowBadge}</span>
                  </div>
                  <h3 className="type-h3">{copy.nowRole}</h3>
                  <div className="flex items-center justify-between type-micro nums-tabular text-[var(--muted-foreground)] pb-2 border-b border-[var(--border-subtle)]">
                    <span>{copy.nowCompany}</span>
                    <span>{copy.nowPeriod}</span>
                  </div>
                  <ul className="space-y-2.5 pt-1">
                    {copy.nowBullets.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 type-body-sm text-[var(--foreground)]/90">
                        <Icon name="check" size="xs" tone="primary" className="mt-1 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Row 2: Career Trajectory Ledger */}
            <div id="work-experience" className="surface-panel rounded-3xl p-6 sm:p-8">
              <h3 className="type-h4 mb-6">{copy.careerHeading}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {copy.careerEntries.map((entry, idx) => (
                  <div
                    key={entry.role + entry.period}
                    className="rounded-2xl surface-elevated p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="type-micro nums-tabular font-bold text-[var(--primary)]">
                          0{idx + 1}
                        </span>
                        <span className="type-micro nums-tabular text-[var(--muted-foreground)]">
                          {entry.period}
                        </span>
                      </div>
                      <h4 className="type-body font-semibold text-[var(--foreground)]">{entry.role}</h4>
                      <div className="type-micro font-semibold text-[var(--primary)] mt-0.5 mb-3">
                        {entry.company}
                      </div>
                      <p className="type-body-sm text-[var(--muted-foreground)]">
                        {entry.impact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 3: Core Capabilities + Ecosystem Tooling */}
            <div id="strengths-skills" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 surface-panel rounded-3xl p-6 sm:p-8">
                <h3 className="type-h4 mb-5">{copy.capabilitiesHeading}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {copy.capabilities.map((cap) => (
                    <div key={cap.title} className="rounded-2xl surface-elevated p-4 space-y-2">
                      <div className="h-9 w-9 rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] flex items-center justify-center">
                        <Icon name={cap.icon} size="sm" />
                      </div>
                      <h4 className="type-body-sm font-semibold">{cap.title}</h4>
                      <p className="type-body-sm text-[var(--muted-foreground)]">
                        {cap.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="type-h4 mb-5">{copy.stackHeading}</h3>
                  <div className="space-y-4">
                    {copy.stackGroups.map((group) => (
                      <div key={group.label}>
                        <div className="type-micro text-[var(--muted-foreground)] mb-2">{group.label}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((tool) => (
                            <span
                              key={tool}
                              className="type-micro px-2.5 py-1 rounded-lg surface-elevated text-[var(--foreground)]/85"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            04 · ARTICLES & PODCAST
           ========================================================= */}
        <section id="podcast" className="container mx-auto px-4 max-w-6xl py-16 md:py-24">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="editorial-kicker">{copy.editorialKicker}</p>
            <h2 className="type-h2">
              {copy.editorialTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured article */}
            {featuredPost && featuredCopy && (
              <div className="lg:col-span-7 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="type-micro nums-tabular text-[var(--primary)]">
                    {copy.featuredArticleBadge} · {readingTimeLabel(t, featuredPost.readingMinutes)}
                  </span>
                  <h3 className="type-h3">{featuredCopy.title}</h3>
                  <p className="type-body text-[var(--muted-foreground)] measure-reading">
                    {featuredCopy.description}
                  </p>
                  <div className="type-micro text-[var(--muted-foreground)] pt-1">
                    {featuredPost.tags
                      .slice(0, 3)
                      .map((tag) => topicLabel(tag, locale))
                      .join(' · ')}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={localizePath(`/blog/${featuredPost.slug}`, locale)}
                    className="inline-flex items-center gap-2 max-md:min-h-11 type-body-sm font-semibold text-[var(--primary)] hover:underline"
                  >
                    <span>{copy.featuredArticleCta}</span>
                    <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                  </Link>
                  <Link
                    href={localizePath('/blog', locale)}
                    className="inline-flex items-center max-md:min-h-11 type-micro font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    {copy.allArticlesCta}
                  </Link>
                </div>
              </div>
            )}

            {/* Single Focal Cosmic Audio Card */}
            <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 [background:var(--gradient-cosmic)] text-[var(--text-on-cosmic)] shadow-xl flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="type-micro font-semibold px-2.5 py-1 rounded-full bg-white/15">
                    {copy.featuredAudioBadge}
                  </span>
                  <span className="type-micro nums-tabular text-white/85">
                    {featuredAudio.duration}
                  </span>
                </div>
                <h3 className="type-h3 text-white">{featuredAudioTitle}</h3>
                <p className="type-body-sm text-white/85">
                  {copy.featuredAudioDesc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/15 flex flex-wrap items-center gap-3">
                <Button
                  variant="glass"
                  size="md"
                  onClick={handleFeaturedAudioToggle}
                  leftIcon={<Icon name={isFeaturedTrackPlaying ? 'stop' : 'play_arrow'} size="sm" />}
                  className="rounded-xl bg-white/20 hover:bg-white/30 border-white/30 text-white font-semibold"
                >
                  {isFeaturedTrackPlaying ? copy.pauseAudioCta : copy.playAudioCta}
                </Button>

                <Link
                  href={localizePath('/audio', locale)}
                  className="inline-flex items-center gap-1.5 type-micro font-semibold text-white/90 hover:text-white underline-offset-4 hover:underline"
                >
                  <span>{copy.openAudioStudioCta}</span>
                  <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            05 · EXECUTIVE ENDORSEMENTS & COLLABORATION CTA
           ========================================================= */}
        <section id="testimonials" className="container mx-auto px-4 max-w-6xl pt-4 pb-8 space-y-16">
          <div>
            <div className="mb-8 space-y-2">
              <p className="editorial-kicker">{copy.endorsementsKicker}</p>
              <h2 className="type-h2">
                {t('home.testimonials.title')}
              </h2>
            </div>
            <TestimonialCarousel
              testimonials={
                TESTIMONIALS_BY_LOCALE[locale as keyof typeof TESTIMONIALS_BY_LOCALE] ??
                TESTIMONIALS_BY_LOCALE.en
              }
            />
          </div>

          {/* Closing Contact Ledger */}
          <div className="surface-panel rounded-3xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-[var(--border-strong)]">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="type-h3">
                {copy.contactTitle}
              </h2>
              <p className="type-body text-[var(--muted-foreground)] measure-reading">
                {copy.contactBody}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_linkedin_click', 'home', locale)}
                className="ds-btn ds-btn--primary inline-flex items-center gap-2 h-11 px-5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] type-body-sm font-semibold shadow-md hover:opacity-95 transition-opacity"
              >
                <span>{copy.contactLinkedin}</span>
                <Icon name="open_in_new" size="xs" />
              </a>
              <Link
                href="/design"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl surface-elevated hover:border-[var(--primary)]/50 type-body-sm font-semibold transition-colors"
              >
                <Icon name="palette" size="sm" tone="primary" />
                <span>{copy.contactDesignSystem}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
