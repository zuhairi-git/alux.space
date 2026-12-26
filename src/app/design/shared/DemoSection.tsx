'use client';

import React, { useId, useState } from 'react';
import CodeSnippet from '@/components/CodeSnippet';
import Button, { ButtonIcon } from '@/components/ui/Button';
import { CAPTION } from './caption';

/** A live example with the code that makes it, closed until asked for. */
export default function DemoSection({
  children,
  code,
  language = 'tsx',
}: {
  children: React.ReactNode;
  code: string;
  language?: string;
}) {
  const [showCode, setShowCode] = useState(false);
  const codeId = useId();
  return (
    <div className="rounded-xl border border-[var(--card-border)] overflow-hidden">
      <div className="p-6 max-sm:p-4">{children}</div>
      <div className="flex items-center justify-between px-4 py-1 border-t border-[var(--card-border)] bg-foreground/[0.025]">
        <span className={`type-ui-meta font-mono uppercase tracking-widest ${CAPTION}`}>Preview</span>
        <Button
          variant="tertiary"
          size="sm"
          aria-expanded={showCode}
          aria-controls={codeId}
          onClick={() => setShowCode(!showCode)}
          leftIcon={<ButtonIcon name={showCode ? 'visibility_off' : 'code'} buttonSize="sm" />}
          className="text-[var(--demo-caption,var(--primary))]!"
        >
          {showCode ? 'Hide code' : 'View code'}
        </Button>
      </div>
      <div id={codeId}>{showCode && <CodeSnippet code={code} language={language} />}</div>
    </div>
  );
}
