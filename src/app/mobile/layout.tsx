import React from 'react';
import type { Metadata } from 'next';
import AluxDeviceStudio from './AluxDeviceStudio';
import './kit/device.css';

export const metadata: Metadata = {
  title: 'Interactive Mobile Prototype | Alux Device Studio',
  description: 'Interactive iOS 26 Liquid Glass and Android 16 Material 3 Expressive mobile prototypes by Ali Al-Zuhairi.',
};

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AluxDeviceStudio>{children}</AluxDeviceStudio>;
}
