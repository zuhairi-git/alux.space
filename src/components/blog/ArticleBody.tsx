import React from 'react';
import ChapterDivider from '@/components/ui/ChapterDivider';
import Mark from '@/components/ui/Mark';
import Prose from '@/components/ui/Prose';
import QuoteBlock from '@/components/ui/QuoteBlock';
import type { Block, Inline } from '@/content/blog/markdown';

/**
 * ArticleBody — an article's typed blocks, set as a ruled document.
 *
 * Each `##` section opens on a thick rule with its heading at full width; the
 * running text keeps its reading measure at the start of the column. A `###`
 * is a ruled row: its heading at the start, its text or list beside it. A
 * quotation runs the whole column as a large statement.
 *
 * A server component: the text is in the HTML, with no client JavaScript.
 */

type Heading = Extract<Block, { type: 'heading' }>;
interface Part {
  heading: Heading;
  blocks: Block[];
}

/** The blocks before the first heading of `level`, then one part per heading. */
function partsAt(level: 2 | 3, blocks: Block[]): { before: Block[]; parts: Part[] } {
  const before: Block[] = [];
  const parts: Part[] = [];
  for (const block of blocks) {
    if (block.type === 'heading' && block.level === level) parts.push({ heading: block, blocks: [] });
    else (parts[parts.length - 1]?.blocks ?? before).push(block);
  }
  return { before, parts };
}

function renderInline(nodes: Inline[]): React.ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case 'text':
        return <React.Fragment key={index}>{node.text}</React.Fragment>;
      case 'strong':
        return <strong key={index}>{renderInline(node.children)}</strong>;
      case 'em':
        return <em key={index}>{renderInline(node.children)}</em>;
      case 'mark':
        return <Mark key={index}>{renderInline(node.children)}</Mark>;
      case 'code':
        return <code key={index}>{node.text}</code>;
      case 'link': {
        const external = /^https?:\/\//.test(node.href);
        return (
          <a key={index} href={node.href} {...(external ? { rel: 'noopener noreferrer' } : {})}>
            {renderInline(node.children)}
          </a>
        );
      }
    }
  });
}

type TextBlock = Exclude<Block, { type: 'quote' }>;

function renderText(block: TextBlock, index: number, isLead: boolean): React.ReactNode {
  switch (block.type) {
    case 'heading':
      return <h4 key={index}>{renderInline(block.children)}</h4>;

    case 'paragraph':
      return (
        <p key={index} className={isLead ? 'type-lead' : undefined}>
          {renderInline(block.children)}
        </p>
      );

    case 'list':
      // The order of a numbered list means something, so its numbers stay.
      return block.ordered ? (
        <ol key={index}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ol>
      ) : (
        <ul key={index} role="list" className="list-none ps-0">
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex} className="mt-0 py-2.5 not-first:rule-t">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );

    case 'code':
      return (
        <pre key={index} tabIndex={0} dir="ltr" className="bg-fill p-5">
          <code>{block.code}</code>
        </pre>
      );
  }
}

/** Runs of text at the reading measure, with quotations set between them. */
function Flow({ blocks, lead = false, large = false }: { blocks: Block[]; lead?: boolean; large?: boolean }) {
  const runs: (Extract<Block, { type: 'quote' }> | TextBlock[])[] = [];
  for (const block of blocks) {
    const last = runs[runs.length - 1];
    if (block.type === 'quote') runs.push(block);
    else if (Array.isArray(last)) last.push(block);
    else runs.push([block]);
  }

  return (
    <div className="space-y-12">
      {runs.map((run, index) =>
        Array.isArray(run) ? (
          <Prose key={index}>
            {run.map((block, blockIndex) => renderText(block, blockIndex, lead && blockIndex === 0 && block.type === 'paragraph'))}
          </Prose>
        ) : (
          <QuoteBlock
            key={index}
            variant={large ? 'default' : 'simple'}
            author={run.attribution}
            quote={run.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{renderInline(paragraph)}</p>
            ))}
          />
        ),
      )}
    </div>
  );
}

export default function ArticleBody({
  blocks,
  id,
  lang,
}: {
  blocks: Block[];
  id?: string;
  /** Language of the text, when it is not the page's. */
  lang?: string;
}) {
  const article = partsAt(2, blocks);

  return (
    <div id={id} className="@container" {...(lang ? { lang, dir: 'ltr' } : {})}>
      <Flow blocks={article.before} lead large />

      {article.parts.map((section) => {
        const { before, parts } = partsAt(3, section.blocks);
        return (
          <section key={section.heading.id} aria-labelledby={section.heading.id} className="pt-section">
            <ChapterDivider id={section.heading.id} title={renderInline(section.heading.children)} size="lg" />

            {before.length > 0 && (
              <div className="mt-8 lg:mt-10">
                <Flow blocks={before} large />
              </div>
            )}

            {parts.length > 0 && (
              <div className={before.length > 0 ? 'mt-10' : 'mt-8 lg:mt-10'}>
                {parts.map((part) => (
                  <div
                    key={part.heading.id}
                    className="rule-t grid gap-x-10 gap-y-3 pt-5 pb-7 @4xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]"
                  >
                    <h3 id={part.heading.id} className="scroll-mt-10 type-h3">
                      {renderInline(part.heading.children)}
                    </h3>
                    <Flow blocks={part.blocks} />
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
