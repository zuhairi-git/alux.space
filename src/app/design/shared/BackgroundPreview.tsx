'use client';

import React from 'react';
import Image from 'next/image';
import Segmented from '@/components/ui/Segmented';

export type PreviewBackground = 'theme' | 'image';

const OPTIONS: { value: PreviewBackground; label: string; icon: string }[] = [
  { value: 'theme', label: 'Theme BG', icon: 'palette' },
  { value: 'image', label: 'Image BG', icon: 'image' },
];

export function BackgroundPreviewToggle({
  mode,
  onModeChange,
}: {
  mode: PreviewBackground;
  onModeChange: (mode: PreviewBackground) => void;
}) {
  return <Segmented label="Preview background" options={OPTIONS} value={mode} onChange={onModeChange} />;
}

/** Shows a section on the theme's own background, or on a photograph. */
export function BackgroundPreviewFrame({ mode, children }: { mode: PreviewBackground; children: React.ReactNode }) {
  if (mode === 'theme') {
    return (
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--background)] p-4 sm:p-6">{children}</div>
    );
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[var(--card-border)] p-4 sm:p-6"
      style={{ '--demo-caption': 'var(--text-on-dark)' } as React.CSSProperties}
    >
      <Image src="/images/bgs/ds-bg.jpg" alt="" fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
