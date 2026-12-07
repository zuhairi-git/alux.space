import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Meridian for iOS — Market Intelligence prototype',
  description: 'The Market Intelligence mobile app on iOS: scrubbable charts, a Copilot that cites its sources, and price alerts, on glass chrome with Dynamic Type sizes.',
};

export default function IOSLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
