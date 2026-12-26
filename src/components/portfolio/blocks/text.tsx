import React from 'react';
import type { StudyBlock } from '@/content/schema';
import { rich, textSize, GROUP, ROW } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

export function ProseBlock({ block }: { block: Of<'prose'> }) {
  return (
    <div className="space-y-6">
      {block.paragraphs.map((paragraph, index) =>
        block.lead && index === 0 ? (
          <p key={index} className="case-statement mb-10 last:mb-0">
            {rich(paragraph)}
          </p>
        ) : (
          <p key={index} className={textSize(paragraph, 'type-lead max-w-[46rem]')}>
            {rich(paragraph)}
          </p>
        ),
      )}
    </div>
  );
}

export function HeadingBlock({ block }: { block: Of<'heading'> }) {
  return <h3 className="type-h2">{block.text}</h3>;
}

export function ListBlock({ block }: { block: Of<'list'> }) {
  return (
    <ul className="ruled-list">
      {block.items.map((item) => (
        <li key={item} className="py-4">
          <span className={`block ${textSize(item, 'type-lead max-w-[56rem]')}`}>{rich(item)}</span>
        </li>
      ))}
    </ul>
  );
}

/** A labelled statement on a line of its own. */
export function NoteBlock({ block }: { block: Of<'note'> }) {
  return (
    <div role="note" className={`rule-t rule-b ${ROW}`}>
      <p className="type-h4">{block.label}</p>
      <p className={textSize(block.text, 'type-body')}>{rich(block.text)}</p>
    </div>
  );
}

/** Running text and the note that follows it, which stands in the margin where there is one. */
export function AnnotatedProse({ prose, note }: { prose: Of<'prose'>; note: Of<'note'> }) {
  const last = prose.paragraphs.length - 1;
  const linked = prose.paragraphs[last].endsWith('==');
  const words = (
    <>
      <span className="case-note__label block font-semibold">{note.label}</span>
      <span className="block">{rich(note.text)}</span>
    </>
  );

  if (!linked) {
    return (
      <div className="case-annotated">
        <ProseBlock block={prose} />
        <p role="note" className="case-note">
          {words}
        </p>
      </div>
    );
  }
  return (
    <div className="case-annotated--linked space-y-6">
      {prose.paragraphs.map((paragraph, index) => (
        <p key={index} className="type-lead">
          <span className="case-text">{rich(paragraph)}</span>
          {index === last && (
            <span role="note" className="case-note">
              <span aria-hidden="true" className="case-note__band">
                <span className="mark">&nbsp;</span>
              </span>
              {words}
            </span>
          )}
        </p>
      ))}
    </div>
  );
}

export function QuoteView({ block }: { block: Of<'quote'> }) {
  return (
    <figure>
      <blockquote className="case-statement">{rich(block.text)}</blockquote>
      {block.cite && (
        <figcaption className="mt-4 type-body-sm text-[var(--muted-foreground)]">{block.cite}</figcaption>
      )}
    </figure>
  );
}

export function CodeBlock({ block }: { block: Of<'code'> }) {
  return (
    <figure className={GROUP}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 pb-3 type-body-sm">
        {block.caption && <span className="max-w-[46rem]">{block.caption}</span>}
        <span className="text-[var(--muted-foreground)]">{block.language}</span>
      </figcaption>
      {/* A long line scrolls inside the block, so the block takes keyboard focus. */}
      <pre dir="ltr" tabIndex={0} className="overflow-x-auto bg-[var(--fill)] p-5 type-ui-data leading-relaxed">
        <code>{block.code}</code>
      </pre>
    </figure>
  );
}
