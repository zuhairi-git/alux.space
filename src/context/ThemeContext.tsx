'use client';

/**
 * Compatibility layer over the World Engine.
 *
 * Before ALUX Worlds the site had three flat themes (light / dark / colorful).
 * They are now two axes — a world and an appearance — managed by
 * src/context/WorldContext.tsx. This module keeps the old API working so
 * existing consumers need no changes:
 *
 *   theme      the legacy class on <html>: Original light → 'light',
 *              Original dark → 'dark', Nebula → 'colorful', and the new
 *              worlds report their resolved appearance ('light' | 'dark').
 *   setTheme   'colorful' travels to Nebula; 'light' / 'dark' set the
 *              appearance (and return to Original if the current world does
 *              not support it).
 *
 * New code should use `useWorld()` instead.
 */

import React from 'react';
import { WorldProvider, useLegacyThemeSetter, useWorld } from './WorldContext';
import type { LegacyThemeClass } from '@/worlds/types';

export type Theme = LegacyThemeClass;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <WorldProvider>{children}</WorldProvider>;
}

export function useTheme(): { theme: Theme; setTheme: (theme: Theme) => void } {
  const { themeClass } = useWorld();
  const setTheme = useLegacyThemeSetter();
  return { theme: themeClass, setTheme };
}
