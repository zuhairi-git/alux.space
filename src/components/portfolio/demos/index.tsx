'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import type { DemoId } from '@/content/schema';

/**
 * The demos that run inside case studies.
 *
 * Each one is its own chunk, so a study only downloads the demo it shows. A
 * demo is rendered on the server first, which means it takes up its real
 * space from the start. Its copy lives with the study, in
 * src/content/portfolio/<slug>/demo.ts.
 *
 * To add one: add its id to DEMO_IDS in src/content/schema.ts, add the
 * component here, and place it in a study with { type: 'demo', id }.
 */
export interface DemoProps {
  /** The visitor's language. A demo falls back to English by itself. */
  locale: string;
}

const DEMOS: Record<DemoId, React.ComponentType<DemoProps>> = {
  'healthcare-simulator': dynamic(() => import('./HealthcareSimulator')),
  'accessibility-audit': dynamic(() => import('./AccessibilityAudit')),
  'game-economy': dynamic(() => import('./GameEconomy')),
  'promptforge-canvas': dynamic(() => import('./PromptForgeCanvas')),
  'axiom-workbench': dynamic(() => import('./AxiomWorkbench')),
  'delegate-control-center': dynamic(() => import('./DelegateControlCenter')),
  'intelligence-before-after': dynamic(() => import('./IntelligenceBeforeAfter')),
  'prompt-conversation': dynamic(() => import('./PromptConversation')),
};

/**
 * The demo waits for its chunk on its own. Without this the whole page waits with it: the study
 * that was already on the screen gives way to the loader (src/app/loading.tsx) and comes back.
 */
export default function DemoSlot({ id, locale }: { id: DemoId; locale: string }) {
  const Demo = DEMOS[id];
  return (
    <Suspense>
      <Demo locale={locale} />
    </Suspense>
  );
}
