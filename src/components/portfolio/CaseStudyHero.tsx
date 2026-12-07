'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Icon } from '@/design-system';
import Badge from '@/components/ui/Badge';
import { useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/i18n';

interface HeroAction {
  label: string;
  icon: string;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'cosmic' | 'prototype';
}

interface CaseStudyHeroProps {
  title: string;
  subtitle: string;
  image: string;
  tags?: string[];
  actions?: HeroAction[];
  meta?: { label: string; value: string; icon: string }[];
}

export default function CaseStudyHero({
  title,
  subtitle,
  image,
  tags,
  actions = [],
  meta = [],
}: CaseStudyHeroProps) {
  const { locale } = useLanguage();

  const backLabel =
    locale === 'fi'
      ? 'Takaisin portfolioon'
      : locale === 'ar'
      ? 'العودة إلى معرض الأعمال'
      : 'Back to Selected Works';

  return (
    <header className="mb-14 space-y-8">
      {/* Breadcrumb Back Link */}
      <nav aria-label="Portfolio breadcrumb">
        <Link
          href={localizePath('/portfolio', locale)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
        >
          <Icon name="arrow_back" size="xs" className="rtl-mirror" />
          <span>{backLabel}</span>
        </Link>
      </nav>

      {/* Editorial Brief Hero Split / Frame */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative min-h-[420px] sm:min-h-[460px] overflow-hidden rounded-3xl border border-[var(--border-strong)] shadow-xl flex items-end"
      >
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1152px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/15" />

        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 space-y-4">
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <Badge key={i} variant="glass">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white max-w-4xl">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            {subtitle}
          </p>

          {actions.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-3">
              {actions.map((action, i) => {
                const variant =
                  action.variant === 'cosmic' || action.variant === 'prototype'
                    ? ('cosmic' as const)
                    : action.variant === 'secondary'
                    ? ('overlay' as const)
                    : ('glass' as const);
                const icon = <Icon name={action.icon} size="sm" />;

                if (action.href) {
                  if (action.href.startsWith('/')) {
                    return (
                      <Link key={i} href={action.href}>
                        <Button variant={variant} leftIcon={icon} className="rounded-xl">
                          {action.label}
                        </Button>
                      </Link>
                    );
                  }
                  return (
                    <a
                      key={i}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant={variant} leftIcon={icon} className="rounded-xl">
                        {action.label}
                      </Button>
                    </a>
                  );
                }

                return (
                  <Button
                    key={i}
                    variant={variant}
                    leftIcon={icon}
                    onClick={action.onClick}
                    className="rounded-xl"
                  >
                    {action.label}
                  </Button>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>

      {/* Executive Metadata Strip */}
      {meta.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {meta.map((item, i) => (
            <div
              key={i}
              className="surface-panel rounded-2xl p-4 flex items-start gap-3"
            >
              <span className="h-9 w-9 rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] flex items-center justify-center shrink-0">
                <Icon name={item.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <span className="editorial-kicker text-[10px] block">{item.label}</span>
                <p className="text-xs sm:text-sm font-semibold text-[var(--foreground)] mt-0.5 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
