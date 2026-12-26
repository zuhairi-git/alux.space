import React from 'react';
import CodeSnippet from '@/components/CodeSnippet';

/** The code for the examples above it. */
export default function Usage({ code, title = 'Code' }: { code: string; title?: string }) {
  return (
    <section className="rule-t-strong pt-5">
      <h2 className="type-h4 mb-4">{title}</h2>
      <CodeSnippet code={code} language="tsx" />
    </section>
  );
}
