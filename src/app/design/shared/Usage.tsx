import React from 'react';
import CodeSnippet from '@/components/CodeSnippet';

/** The code for the examples above it. */
export default function Usage({ code, title = 'In code' }: { code: string; title?: string }) {
  return (
    <section className="guide-code">
      <h2 className="type-h4">{title}</h2>
      <CodeSnippet code={code} language="tsx" />
    </section>
  );
}
