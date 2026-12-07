import React from 'react';
import type { Metadata } from 'next';
import { androidFace } from '../../kit/fonts';

export const metadata: Metadata = {
  title: 'Meridian for Android — Market Intelligence prototype',
  description: 'The Market Intelligence mobile app on Android: scrubbable charts, a Copilot that cites its sources, and price alerts, on Material 3 tonal surfaces in Roboto Flex.',
};

export default function AndroidLayout({ children }: { children: React.ReactNode }) {
  // Makes Roboto Flex available to the app. The wrapper draws no box of its
  // own, so the app still fills the frame.
  return (
    <div className={androidFace.variable} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}
