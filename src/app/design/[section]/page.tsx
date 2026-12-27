import React from 'react';
import type { Metadata } from 'next';
import { sections } from '../sections';
import SectionView from '../SectionView';

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sections.map(({ id }) => ({ section: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const entry = sections.find(({ id }) => id === section);
  return { title: entry && `${entry.label}, design system`, description: entry?.summary };
}

/** One section of the design system. */
export default async function SectionPage({ params }: Props) {
  return <SectionView id={(await params).section} />;
}
