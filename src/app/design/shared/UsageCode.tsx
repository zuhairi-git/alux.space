import React from 'react';

/** A short, static usage note. For a live example with its code, use DemoSection. */
export default function UsageCode({ title, code }: { title: string; code: string }) {
  return (
    <div className="theme-card-flex p-4 rounded-xl">
      <p className="type-ui-meta font-mono text-muted-foreground mb-3">{title}</p>
      <pre className="type-ui-meta font-mono whitespace-pre-wrap leading-relaxed text-foreground">{code}</pre>
    </div>
  );
}
