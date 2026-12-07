import React from 'react';
import Prose from '@/components/ui/Prose';
import ChapterDivider from '@/components/ui/ChapterDivider';
import type { Block, Inline } from '@/content/blog/markdown';

/**
 * ArticleBody — renders an article's typed blocks as prose.
 *
 * A server component: the text is in the HTML, with no client JavaScript and
 * no entrance animation. Type, spacing and line length come from <Prose>;
 * nothing here picks a size.
 */

function renderInline(nodes: Inline[]): React.ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case 'text':
        return <React.Fragment key={index}>{node.text}</React.Fragment>;
      case 'strong':
        return <strong key={index}>{renderInline(node.children)}</strong>;
      case 'em':
        return <em key={index}>{renderInline(node.children)}</em>;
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

function renderBlock(block: Block, index: number, isLead: boolean, backToTop?: string): React.ReactNode {
  switch (block.type) {
    case 'heading': {
      if (block.level === 2) {
        // Each section opens with the centred chapter divider: numbered tile,
        // heading, accent rule and a link back to the top.
        return (
          <ChapterDivider
            key={index}
            id={block.id}
            number={block.number}
            title={renderInline(block.children)}
            backToTop={backToTop}
          />
        );
      }
      if (block.level === 3) {
        return (
          <h3 key={index} id={block.id}>
            {renderInline(block.children)}
          </h3>
        );
      }
      return <h4 key={index}>{renderInline(block.children)}</h4>;
    }

    case 'paragraph':
      return (
        <p key={index} className={isLead ? 'type-lead text-[var(--foreground)]' : undefined}>
          {renderInline(block.children)}
        </p>
      );

    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag key={index}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </Tag>
      );
    }

    case 'quote':
      return (
        <blockquote key={index} className="space-y-3">
          {block.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{renderInline(paragraph)}</p>
          ))}
          {block.attribution && (
            <footer className="type-caption text-[var(--muted-foreground)]">
              — {block.attribution}
            </footer>
          )}
        </blockquote>
      );

    case 'code':
      return (
        <pre
          key={index}
          tabIndex={0}
          className="surface-elevated rounded-xl p-4 font-mono-tabular"
          dir="ltr"
        >
          <code>{block.code}</code>
        </pre>
      );
  }
}

export default function ArticleBody({
  blocks,
  id,
  backToTop,
}: {
  blocks: Block[];
  id?: string;
  /** Label for the link back to the top under each section heading. */
  backToTop?: string;
}) {
  // The first paragraph of the article is set as the lead.
  const leadIndex = blocks.findIndex((block) => block.type === 'paragraph');
  const firstHeading = blocks.findIndex((block) => block.type === 'heading');
  const hasLead = leadIndex !== -1 && (firstHeading === -1 || leadIndex < firstHeading);

  return (
    <Prose id={id}>
      {blocks.map((block, index) => renderBlock(block, index, hasLead && index === leadIndex, backToTop))}
    </Prose>
  );
}
