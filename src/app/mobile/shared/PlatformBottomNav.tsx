'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { resolveFontAwesomeName } from '@/components/ui/Icon';

export interface PlatformTabEntry<T extends string = string> {
  key: T;
  icon: string;
  label: string;
}

interface PlatformBottomNavProps<T extends string = string> {
  platform: 'ios' | 'android';
  themeMode: 'light' | 'dark' | 'colorful';
  tabs: PlatformTabEntry<T>[];
  activeTab: T;
  onSelect: (tab: T) => void;
  layoutNamespace: string;
}

/**
 * Authentic Dual-OS Bottom Navigation:
 * - iOS 26: Floating Liquid Glass Capsule hovering above the bottom safe-area with a sliding specular lens pill.
 * - Android 16: Full-width Material 3 Expressive Tonal Navigation Bar with 64×32 stadium active pill & expressive springs.
 */
export function PlatformBottomNav<T extends string = string>({
  platform,
  themeMode,
  tabs,
  activeTab,
  onSelect,
  layoutNamespace,
}: PlatformBottomNavProps<T>) {
  const isLight = themeMode === 'light';
  const isColorful = themeMode === 'colorful';

  if (platform === 'ios') {
    const capsuleSurface = isLight
      ? 'bg-white/68 border-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_32px_rgba(15,23,42,0.12)]'
      : isColorful
      ? 'bg-[#14112e]/72 border-primary/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_14px_36px_rgba(0,0,0,0.5)]'
      : 'bg-[#161922]/72 border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_36px_rgba(0,0,0,0.55)]';

    const lensSurface = isLight
      ? 'bg-primary/14 border border-primary/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'
      : 'bg-white/12 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]';

    return (
      <nav
        aria-label="iOS Liquid Glass Tab Bar"
        className={`absolute bottom-3.5 inset-x-3.5 z-40 h-[64px] rounded-[32px] px-1.5 border backdrop-blur-[32px] backdrop-saturate-[200%] flex items-center justify-around ${capsuleSurface}`}
      >
        {tabs.map((tab) => {
          const active = tab.key === activeTab;
          const textTone = active
            ? isLight
              ? 'text-primary-600'
              : 'text-primary'
            : isLight
            ? 'text-slate-500'
            : 'text-slate-400';

          return (
            <motion.button
              key={tab.key}
              type="button"
              onClick={() => onSelect(tab.key)}
              whileTap={{ scale: 0.88 }}
              transition={{ type: 'spring', stiffness: 480, damping: 28 }}
              className="relative flex-1 h-[52px] rounded-[26px] flex flex-col items-center justify-center gap-0.5 cursor-pointer"
            >
              {active && (
                <motion.div
                  layoutId={`${layoutNamespace}-ios-lens`}
                  transition={{ type: 'spring', stiffness: 420, damping: 30, mass: 0.75 }}
                  className={`absolute inset-x-1 inset-y-0.5 rounded-[24px] ${lensSurface}`}
                />
              )}
              <motion.span
                animate={{ scale: active ? 1.12 : 1, y: active ? -0.5 : 0 }}
                transition={{ type: 'spring', stiffness: 480, damping: 26 }}
                className={`relative z-10 icon-glyph fa-duotone fa-thin fa-${resolveFontAwesomeName(
                  tab.icon
                )} text-[20px] ${textTone} ${active ? 'fa-swap-opacity' : ''}`}
                aria-hidden="true"
              />
              <span
                className={`relative z-10 text-[10px] font-semibold tracking-tight leading-none ${textTone}`}
              >
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </nav>
    );
  }

  // Android 16 Material 3 Expressive Tonal Navigation Bar (solid tonal container, zero glass blur)
  const m3BarSurface = isLight
    ? 'bg-[#F0EFEA] border-t border-slate-900/8'
    : isColorful
    ? 'bg-[#13102B] border-t border-primary/20'
    : 'bg-[#131820] border-t border-white/8';

  const m3PillSurface = isLight
    ? 'bg-primary-100'
    : isColorful
    ? 'bg-primary/28'
    : 'bg-primary-900/70';

  return (
    <nav
      aria-label="Android Material 3 Navigation Bar"
      className={`absolute bottom-0 inset-x-0 z-40 h-[78px] pb-2 pt-1.5 px-2 flex items-center justify-around ${m3BarSurface}`}
    >
      {tabs.map((tab) => {
        const active = tab.key === activeTab;
        const iconTone = active
          ? isLight
            ? 'text-primary-800'
            : 'text-primary-200'
          : isLight
          ? 'text-slate-600'
          : 'text-slate-400';

        return (
          <motion.button
            key={tab.key}
            type="button"
            onClick={() => onSelect(tab.key)}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 520, damping: 24 }}
            className="flex-1 h-full flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <div className="relative w-16 h-8 rounded-full flex items-center justify-center">
              {active && (
                <motion.div
                  layoutId={`${layoutNamespace}-m3-pill`}
                  transition={{ type: 'spring', stiffness: 440, damping: 25, mass: 0.7 }}
                  className={`absolute inset-0 rounded-full ${m3PillSurface}`}
                />
              )}
              <motion.span
                animate={{ scale: active ? 1.14 : 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                className={`relative z-10 icon-glyph fa-duotone fa-thin fa-${resolveFontAwesomeName(
                  tab.icon
                )} text-[21px] ${iconTone} ${active ? 'fa-swap-opacity' : ''}`}
                aria-hidden="true"
              />
            </div>
            <span
              className={`text-[11px] leading-none tracking-tight ${
                active ? `font-bold ${iconTone}` : `font-medium ${iconTone} opacity-80`
              }`}
            >
              {tab.label}
            </span>
          </motion.button>
        );
      })}
    </nav>
  );
}
