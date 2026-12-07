import React from 'react';
import type { Metadata } from 'next';
import { androidFace } from '../../kit/fonts';

export const metadata: Metadata = {
  title: 'Lanes for Android — Workflow Platform prototype',
  description: 'The Workflow Platform mobile app on Android: the Material 3 type scale in Roboto Flex, a top app bar and a tonal navigation bar.',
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
