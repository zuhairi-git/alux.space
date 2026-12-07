import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lanes for iOS — Workflow Platform prototype',
  description: 'The Workflow Platform mobile app on iOS: Dynamic Type sizes, a large-title navigation bar and a floating glass tab bar.',
};

export default function IOSLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
