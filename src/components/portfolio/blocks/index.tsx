import React from 'react';
import type { Project, StudyBlock } from '@/content/schema';
import { ChipsBlock, FeaturesBlock, LinksBlock, PersonasBlock } from './cards';
import { MatrixBlock, MetricsBlock, SharesBlock } from './data';
import { DemoBlock, GalleryBlock, StageBlock } from './media';
import { CompareBlock, DecisionsBlock, LayersBlock, StandoffBlock, StepsBlock } from './process';
import { CodeBlock, HeadingBlock, ListBlock, NoteBlock, ProseBlock, QuoteView, Reading } from './text';
import type { ItemHeading } from './rich';
import '../case-study.css';

interface BlockProps {
  block: StudyBlock;
  project: Project;
  /** The language of the study, for the labels a block adds itself. */
  locale: string;
  /** The level of the headings inside the block. */
  heading?: ItemHeading;
}

function draw({ block, project, locale, heading = 'h3' }: BlockProps) {
  switch (block.type) {
    case 'prose':
      return <ProseBlock block={block} />;
    case 'heading':
      return <HeadingBlock block={block} />;
    case 'list':
      return <ListBlock block={block} />;
    case 'note':
      return <NoteBlock block={block} />;
    case 'quote':
      return <QuoteView block={block} />;
    case 'code':
      return <CodeBlock block={block} />;
    case 'features':
      return <FeaturesBlock block={block} heading={heading} />;
    case 'chips':
      return <ChipsBlock block={block} />;
    case 'links':
      return <LinksBlock block={block} />;
    case 'personas':
      return <PersonasBlock block={block} heading={heading} />;
    case 'steps':
      return <StepsBlock block={block} heading={heading} />;
    case 'compare':
      return <CompareBlock block={block} heading={heading} />;
    case 'standoff':
      return <StandoffBlock block={block} heading={heading} />;
    case 'decisions':
      return <DecisionsBlock block={block} heading={heading} />;
    case 'layers':
      return <LayersBlock block={block} heading={heading} />;
    case 'metrics':
      return <MetricsBlock block={block} />;
    case 'matrix':
      return <MatrixBlock block={block} />;
    case 'shares':
      return <SharesBlock block={block} locale={locale} />;
    case 'gallery':
      return <GalleryBlock block={block} />;
    case 'stage':
      return <StageBlock block={block} project={project} locale={locale} />;
    case 'demo':
      return <DemoBlock block={block} locale={locale} />;
  }
}

/** One block on its own, for the page that shows them all (/design/case-study-kit). */
export default function Block(props: BlockProps) {
  return (
    <div className="case-block" data-block={props.block.type}>
      {draw(props)}
    </div>
  );
}

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

/** Running text with what stands beside it: its subheading, and the note that follows it. */
type Passage = { type: 'reading'; heading?: Of<'heading'>; prose: Of<'prose'>; note?: Of<'note'> };

/** Puts a subheading, the text under it and the note after that together. */
function passages(blocks: StudyBlock[]): (StudyBlock | Passage)[] {
  const parts: (StudyBlock | Passage)[] = [];
  for (let index = 0; index < blocks.length; index++) {
    const heading = blocks[index].type === 'heading' ? (blocks[index] as Of<'heading'>) : undefined;
    const prose = blocks[heading ? index + 1 : index];
    if (prose?.type !== 'prose' || (heading && prose.lead)) {
      parts.push(blocks[index]);
      continue;
    }
    const after = blocks[heading ? index + 2 : index + 1];
    const note = after?.type === 'note' ? after : undefined;
    if (!heading && !note) {
      parts.push(prose);
      continue;
    }
    parts.push({ type: 'reading', heading, prose, note });
    index += (heading ? 1 : 0) + (note ? 1 : 0);
  }
  return parts;
}

/**
 * The blocks of a chapter, in order. The block types are defined, with what each is for, in
 * src/content/schema.ts. A new type is added there and here.
 *
 * Blocks render on the server. Only the stage and the demos send JavaScript. Each is a size
 * container: its columns follow the room it has.
 */
export function Blocks({ blocks, project, locale }: { blocks: StudyBlock[]; project: Project; locale: string }) {
  let level: ItemHeading = 'h3';
  return passages(blocks).map((part, index, all) => {
    const heading = level;
    if (part.type === 'heading' || (part.type === 'reading' && part.heading)) level = 'h4';
    return (
      <div key={index} className="case-block" data-block={part.type} data-after={all[index - 1]?.type}>
        {part.type === 'reading' ? <Reading {...part} /> : draw({ block: part, project, locale, heading })}
      </div>
    );
  });
}
