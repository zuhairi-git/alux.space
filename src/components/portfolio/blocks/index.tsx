import React from 'react';
import type { Project, StudyBlock } from '@/content/schema';
import { ChipsBlock, FeaturesBlock, LinksBlock, PersonasBlock } from './cards';
import { MatrixBlock, MetricsBlock, SharesBlock } from './data';
import { DemoBlock, GalleryBlock, StageBlock } from './media';
import { CompareBlock, DecisionsBlock, LayersBlock, StepsBlock } from './process';
import { CodeBlock, HeadingBlock, ListBlock, NoteBlock, ProseBlock, QuoteView } from './text';

/**
 * One block of a case study. The block types are defined, with what each is
 * for, in src/content/schema.ts. A new type is added there and here.
 *
 * Blocks render on the server. Only the stage and the demos send JavaScript.
 */
export default function Block({
  block,
  project,
  locale,
}: {
  block: StudyBlock;
  project: Project;
  /** The language of the study, for the labels a block adds itself. */
  locale: string;
}) {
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
      return <FeaturesBlock block={block} />;
    case 'chips':
      return <ChipsBlock block={block} />;
    case 'links':
      return <LinksBlock block={block} />;
    case 'personas':
      return <PersonasBlock block={block} />;
    case 'steps':
      return <StepsBlock block={block} />;
    case 'compare':
      return <CompareBlock block={block} />;
    case 'decisions':
      return <DecisionsBlock block={block} />;
    case 'layers':
      return <LayersBlock block={block} />;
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
