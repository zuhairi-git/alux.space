import React from 'react';
import type { Project, StudyBlock } from '@/content/schema';
import { ChipsBlock, FeaturesBlock, LinksBlock, PersonasBlock } from './cards';
import { MatrixBlock, MetricsBlock, SharesBlock } from './data';
import { DemoBlock, GalleryBlock, StageBlock } from './media';
import { CompareBlock, DecisionsBlock, LayersBlock, StandoffBlock, StepsBlock } from './process';
import { AnnotatedProse, CodeBlock, HeadingBlock, ListBlock, NoteBlock, ProseBlock, QuoteView } from './text';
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

/**
 * One block of a case study. The block types are defined, with what each is
 * for, in src/content/schema.ts. A new type is added there and here.
 *
 * Blocks render on the server. Only the stage and the demos send JavaScript.
 * Each is a size container: its columns follow the room it has.
 */
export default function Block(props: BlockProps) {
  return <div className="@container">{draw(props)}</div>;
}

/** The space above a block: a heading stands apart and holds what follows it. */
function spaceAbove(block: StudyBlock, previous?: StudyBlock): string {
  if (!previous) return '';
  if (previous.type === 'heading') return 'mt-6';
  if (block.type === 'heading') return 'mt-16 lg:mt-20';
  if (block.type === 'prose' && previous.type === 'prose') return 'mt-6';
  return 'mt-10 lg:mt-12';
}

/** The blocks of a chapter, in order. A note that follows running text stands beside it. */
export function Blocks({ blocks, project, locale }: { blocks: StudyBlock[]; project: Project; locale: string }) {
  const firstHeading = blocks.findIndex((block) => block.type === 'heading');
  return blocks.map((block, index) => {
    const heading = firstHeading !== -1 && index > firstHeading ? 'h4' : 'h3';
    const previous = blocks[index - 1];
    if (block.type === 'note' && previous?.type === 'prose') return null;
    const next = blocks[index + 1];
    return (
      <div key={index} className={spaceAbove(block, previous)}>
        {block.type === 'prose' && next?.type === 'note' ? (
          <div className="@container">
            <AnnotatedProse prose={block} note={next} />
          </div>
        ) : (
          <Block block={block} project={project} locale={locale} heading={heading} />
        )}
      </div>
    );
  });
}
