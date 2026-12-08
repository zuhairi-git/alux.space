'use client';

import { MotionConfig } from 'framer-motion';
import { useSyncExternalStore } from 'react';
import { useWorld } from '@/context/WorldContext';

/**
 * Read the flag set by the blocking <script> in layout.tsx.
 * This runs synchronously during hydration — before the first paint —
 * so framer-motion gets the correct reducedMotion value instantly.
 */
const noopSubscribe = () => () => {};
const getDisabled = () => !!(window as unknown as Record<string, unknown>).__ALUX_DISABLE_ANIM;
const serverFalse = () => false;

/**
 * Global Framer Motion defaults. Duration and easing come from the active
 * world's motion identity (src/worlds/registry.ts), so every reveal on the
 * site moves at Original's measured pace, Multiverse's springy snap,
 * Hextech's cinematic glide or Trisolaris's slow, deliberate drift.
 */
export default function SmoothMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // useSyncExternalStore triggers a synchronous re-render BEFORE the
  // browser paints when the client snapshot differs from the server
  // snapshot, so there is zero visual gap on mobile.
  const disabled = useSyncExternalStore(noopSubscribe, getDisabled, serverFalse);
  const { definition } = useWorld();

  return (
    <MotionConfig
      transition={{
        type: 'tween',
        ease: [...definition.motion.ease],
        duration: definition.motion.duration,
      }}
      reducedMotion={disabled ? 'always' : 'user'}
    >
      {children}
    </MotionConfig>
  );
}
