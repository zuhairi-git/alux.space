import React from 'react';
import type { StudyBlock } from '@/content/schema';
import { rich, sized } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

function Paragraphs({ block }: { block: Of<'prose'> }) {
  return block.paragraphs.map((paragraph, index) => (
    <p key={index} className={block.lead && index === 0 ? 'case-lead' : sized(paragraph, 'case-reading')}>
      {rich(paragraph)}
    </p>
  ));
}

export function ProseBlock({ block }: { block: Of<'prose'> }) {
  return (
    <div className="case-prose">
      <Paragraphs block={block} />
    </div>
  );
}

/** Running text on its column. What belongs to it stands beside it, where there is room. */
export function Reading({ heading, prose, note }: { heading?: Of<'heading'>; prose: Of<'prose'>; note?: Of<'note'> }) {
  return (
    <div className="case-beside">
      {heading && <h3 className="case-subhead">{heading.text}</h3>}
      <div className="case-prose">
        <Paragraphs block={prose} />
      </div>
      {note && <Slip note={note} />}
    </div>
  );
}

export function HeadingBlock({ block }: { block: Of<'heading'> }) {
  return <h3 className="case-subhead case-subhead--alone">{block.text}</h3>;
}

export function ListBlock({ block }: { block: Of<'list'> }) {
  return (
    <ul className="case-list">
      {block.items.map((item) => (
        <li key={item} className={sized(item, 'case-reading')}>
          {rich(item)}
        </li>
      ))}
    </ul>
  );
}

/** A slip of paper on the wall. */
function Slip({ note }: { note: Of<'note'> }) {
  return (
    <div role="note" className="case-slip">
      <p className="case-slip-label">{note.label}</p>
      <p>{rich(note.text)}</p>
    </div>
  );
}

export function NoteBlock({ block }: { block: Of<'note'> }) {
  return (
    <div className="case-beside case-beside--slip">
      <Slip note={block} />
    </div>
  );
}

export function QuoteView({ block }: { block: Of<'quote'> }) {
  return (
    <figure className="case-quote" data-long={block.text.length > 90 || undefined}>
      <blockquote>{rich(block.text)}</blockquote>
      {block.cite && <figcaption>{block.cite}</figcaption>}
    </figure>
  );
}

/** A sheet of paper that lies in the light, with code on it. */
export function CodeBlock({ block }: { block: Of<'code'> }) {
  return (
    <figure className="case-sheet">
      <figcaption>
        {block.caption && <span>{block.caption}</span>}
        <span className="case-quiet">{block.language}</span>
      </figcaption>
      {/* A long line scrolls inside the sheet, so it takes keyboard focus. */}
      <pre dir="ltr" tabIndex={0}>
        <code>{block.code}</code>
      </pre>
    </figure>
  );
}
