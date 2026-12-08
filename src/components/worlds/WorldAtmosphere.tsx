'use client';

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { getTranslation } from '@/utils/translations';
import { loadWorldEffect } from '@/worlds/assets';
import type { WorldEffectContext, WorldEffectHandle } from '@/worlds/types';

const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  document.documentElement.hasAttribute('data-reduce-motion');

function isLowPower(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    window.innerWidth < 768 ||
    (nav.hardwareConcurrency ?? 8) <= 4 ||
    (nav.deviceMemory ?? 8) <= 4 ||
    !!nav.connection?.saveData
  );
}

/**
 * The environment behind the page: a fixed, aria-hidden layer whose CSS
 * (halftone, hex lattice, coordinate field) comes from the world stylesheet
 * and whose live part (canvas or layers) is the world's effect module,
 * loaded only while that world is active and disposed when it is left.
 */
export default function WorldAtmosphere() {
  const { world, definition, resolvedAppearance, ambient } = useWorld();
  const { locale } = useLanguage();
  const systemReduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => false);
  const reduced = systemReduced || ambient === 'paused';
  const hostRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<WorldEffectHandle | null>(null);
  const contextRef = useRef<WorldEffectContext | null>(null);

  const t = useCallback((key: string) => getTranslation(locale, key), [locale]);

  contextRef.current = {
    appearance: resolvedAppearance,
    reducedMotion: reduced,
    lowPower: contextRef.current?.lowPower ?? false,
    t,
  };

  useEffect(() => {
    if (!definition.loadEffect || !hostRef.current) return;
    const host = hostRef.current;
    let disposed = false;
    if (contextRef.current) contextRef.current.lowPower = isLowPower();
    loadWorldEffect(world).then((effect) => {
      if (disposed || !effect || !contextRef.current) return;
      handleRef.current = effect(host, contextRef.current);
    });
    return () => {
      disposed = true;
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, [world, definition]);

  useEffect(() => {
    if (contextRef.current) handleRef.current?.update?.(contextRef.current);
  }, [resolvedAppearance, reduced, t]);

  if (!definition.atmosphere) return null;
  return <div ref={hostRef} key={world} className="world-atmosphere" data-atmosphere-world={world} aria-hidden="true" />;
}
