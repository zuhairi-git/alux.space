import React from 'react';
import Prose from '@/components/ui/Prose';
import type { StudyBlock } from '@/content/schema';
import { rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

export function ProseBlock({ block }: { block: Of<'prose'> }) {
  return (
    <Prose>
      {block.paragraphs.map((paragraph, index) => (
        <p key={index} className={block.lead && index === 0 ? 'type-lead text-[var(--foreground)]' : undefined}>
          {rich(paragraph)}
        </p>
      ))}
    </Prose>
  );
}

export function HeadingBlock({ block }: { block: Of<'heading'> }) {
  return <h3 className="type-h3 pt-6">{block.text}</h3>;
}

export function ListBlock({ block }: { block: Of<'list'> }) {
  return (
    <Prose>
      <ul>
        {block.items.map((item) => (
          <li key={item}>{rich(item)}</li>
        ))}
      </ul>
    </Prose>
  );
}

export function NoteBlock({ block }: { block: Of<'note'> }) {
  return (
    <div className="border-s-2 border-[var(--project-accent)] ps-4 space-y-1">
      <p className="type-micro text-[var(--muted-foreground)]">{block.label}</p>
      <p className="type-body measure-reading">{rich(block.text)}</p>
    </div>
  );
}

export function QuoteView({ block }: { block: Of<'quote'> }) {
  return (
    <figure className="border-s-2 border-[var(--project-accent)] ps-5 md:ps-6 space-y-3">
      <blockquote className="type-h3 measure-reading text-[var(--foreground)]">{rich(block.text)}</blockquote>
      {block.cite && (
        <figcaption className="type-caption text-[var(--muted-foreground)]">{block.cite}</figcaption>
      )}
    </figure>
  );
}

export function CodeBlock({ block }: { block: Of<'code'> }) {
  return (
    <figure className="space-y-2">
      <div className="surface-panel rounded-2xl overflow-hidden">
        <p className="type-ui-meta px-4 py-2 border-b border-[var(--border-subtle)] text-[var(--muted-foreground)]">
          {block.language}
        </p>
        {/* A long line scrolls inside the panel, so the panel takes keyboard focus. */}
        <pre dir="ltr" tabIndex={0} className="overflow-x-auto p-4 type-ui-data font-normal leading-relaxed">
          <code>{block.code}</code>
        </pre>
      </div>
      {block.caption && (
        <figcaption className="type-caption text-[var(--muted-foreground)]">{block.caption}</figcaption>
      )}
    </figure>
  );
}
