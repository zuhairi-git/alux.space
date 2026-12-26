import React from 'react';
import Mark from '@/components/ui/Mark';
import type { Block, Inline } from '@/content/blog/markdown';
import CalmView from './CalmView';
import Pane from './Pane';
import './reading.css';

/**
 * ArticleBody: the typed blocks of an article in one column, set for long reading. Each `##`
 * opens a section with room above it, a quotation is set large and hangs out of the column,
 * and halfway a long article a low window shows the calm view of the world.
 *
 * A server component: the text is in the HTML, with no client JavaScript. The look, also of
 * tables, figures and notes, is in reading.css.
 */

type Heading = Extract<Block, { type: 'heading' }>;
interface Section {
  heading: Heading;
  blocks: Block[];
}

/** From this many sections on, there is a view between two of them. */
const LONG = 5;

/** The blocks before the first `##`, then one section per `##`. */
function sectionsOf(blocks: Block[]): { before: Block[]; sections: Section[] } {
  const before: Block[] = [];
  const sections: Section[] = [];
  for (const block of blocks) {
    if (block.type === 'heading' && block.level === 2) sections.push({ heading: block, blocks: [] });
    else (sections[sections.length - 1]?.blocks ?? before).push(block);
  }
  return { before, sections };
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
          <a key={index} href={node.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {renderInline(node.children)}
          </a>
        );
      }
    }
  });
}

function renderBlock(block: Block, index: number): React.ReactNode {
  switch (block.type) {
    case 'heading':
      return block.level === 4 ? (
        <h4 key={index}>{renderInline(block.children)}</h4>
      ) : (
        <h3 key={index} id={block.id} tabIndex={-1}>
          {renderInline(block.children)}
        </h3>
      );

    case 'paragraph':
      return <p key={index}>{renderInline(block.children)}</p>;

    case 'list': {
      const items = block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>);
      // Safari forgets that a list without its own signs is one, unless it is told.
      return block.ordered ? (
        <ol key={index} role="list">
          {items}
        </ol>
      ) : (
        <ul key={index} role="list">
          {items}
        </ul>
      );
    }

    case 'quote':
      return (
        <figure key={index} className="reading-quote">
          <blockquote>
            {block.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{renderInline(paragraph)}</p>
            ))}
          </blockquote>
          {block.attribution && <figcaption>{block.attribution}</figcaption>}
        </figure>
      );

    case 'code':
      return (
        <pre key={index} tabIndex={0} dir="ltr">
          <code>{block.code}</code>
        </pre>
      );
  }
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
  const { before, sections } = sectionsOf(blocks);
  const view = sections.length >= LONG ? Math.ceil(sections.length / 2) : -1;

  return (
    <div id={id} className="reading-text alux-prose" {...(lang ? { lang, dir: 'ltr' } : {})}>
      {before.map(renderBlock)}
      {sections.map((section, index) => (
        <React.Fragment key={section.heading.id}>
          {index === view && (
            <Pane className="reading-view">
              <CalmView />
            </Pane>
          )}
          <section aria-labelledby={section.heading.id}>
            <h2 id={section.heading.id} tabIndex={-1}>
              {renderInline(section.heading.children)}
            </h2>
            {section.blocks.map(renderBlock)}
          </section>
        </React.Fragment>
      ))}
    </div>
  );
}
