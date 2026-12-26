/**
 * Article format: a small, explicit subset of Markdown, parsed into typed
 * blocks. Nothing is inferred from wording; a heading is a heading because it
 * starts with `##`.
 *
 *   ## Section            numbered in the article and listed in the outline
 *   ### Sub-section
 *   #### Label
 *   - item / * item       bulleted list
 *   1. item               numbered list
 *   > quote               last line `> — Name` becomes the attribution
 *   ```lang … ```         code
 *   **strong**  *emphasis*  `code`  [text](https://…)  ==highlighted==
 *
 * `#` is not allowed in a body: the page title is the only h1. Anything the
 * parser does not recognise is reported in `problems`, which fails
 * `npm run lint:content`.
 *
 * Pure and dependency-free, so the validator can run it in plain Node.
 */

export type Inline =
  | { type: 'text'; text: string }
  | { type: 'strong'; children: Inline[] }
  | { type: 'em'; children: Inline[] }
  | { type: 'mark'; children: Inline[] }
  | { type: 'code'; text: string }
  | { type: 'link'; href: string; children: Inline[] };

export type Block =
  | {
      type: 'heading';
      level: 2 | 3 | 4;
      /** Position-based, so it is the same in every language. Empty for level 4. */
      id: string;
      /** 1-based section number, on level 2 only. */
      number?: number;
      children: Inline[];
      /** The heading without markup, for the outline. */
      text: string;
    }
  | { type: 'paragraph'; children: Inline[] }
  | { type: 'list'; ordered: boolean; items: Inline[][] }
  | { type: 'quote'; paragraphs: Inline[][]; attribution?: string }
  | { type: 'code'; language?: string; code: string };

export interface Article {
  blocks: Block[];
  /** Constructs the format does not allow, with their line numbers. */
  problems: string[];
}

export interface OutlineEntry {
  id: string;
  number: number;
  title: string;
}

/* ── Inline ───────────────────────────────────────────────────────────────── */

const INLINE_PATTERNS: { type: 'code' | 'link' | 'strong' | 'em' | 'mark'; pattern: RegExp }[] = [
  { type: 'code', pattern: /`([^`]+)`/ },
  { type: 'link', pattern: /\[([^\]]+)\]\(([^)\s]+)\)/ },
  { type: 'strong', pattern: /\*\*([^*]+(?:\*(?!\*)[^*]*)*)\*\*/ },
  { type: 'em', pattern: /\*([^*\s][^*]*)\*/ },
  { type: 'mark', pattern: /==([^=]+)==/ },
];

export function parseInline(source: string): Inline[] {
  const nodes: Inline[] = [];
  let rest = source;

  while (rest.length > 0) {
    let first: { index: number; match: RegExpExecArray; type: (typeof INLINE_PATTERNS)[number]['type'] } | null =
      null;
    for (const { type, pattern } of INLINE_PATTERNS) {
      const match = pattern.exec(rest);
      if (match && (first === null || match.index < first.index)) {
        first = { index: match.index, match, type };
      }
    }

    if (!first) {
      nodes.push({ type: 'text', text: rest });
      break;
    }

    if (first.index > 0) nodes.push({ type: 'text', text: rest.slice(0, first.index) });

    const [whole, inner, href] = first.match;
    if (first.type === 'code') nodes.push({ type: 'code', text: inner });
    else if (first.type === 'link') nodes.push({ type: 'link', href, children: parseInline(inner) });
    else nodes.push({ type: first.type, children: parseInline(inner) });

    rest = rest.slice(first.index + whole.length);
  }

  return nodes;
}

export function plainText(nodes: Inline[]): string {
  return nodes
    .map((node) => ('text' in node ? node.text : plainText(node.children)))
    .join('');
}

/* ── Blocks ───────────────────────────────────────────────────────────────── */

const HEADING = /^(#{1,6})\s+(.+?)\s*#*$/;
const BULLET = /^\s{0,3}[-*]\s+(.*)$/;
const ORDERED = /^\s{0,3}\d+[.)]\s+(.*)$/;
const QUOTE = /^>\s?(.*)$/;
const FENCE = /^```\s*([\w-]*)\s*$/;
const ATTRIBUTION = /^(?:—|–|--)\s*(.+)$/;
const HTML = /^<\/?[a-zA-Z][^>]*>/;

function startsBlock(line: string): boolean {
  return HEADING.test(line) || BULLET.test(line) || ORDERED.test(line) || QUOTE.test(line) || FENCE.test(line);
}

export function parseArticle(markdown: string): Article {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  const problems: string[] = [];

  let section = 0;
  let subsection = 0;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const lineNumber = i + 1;

    if (line.trim() === '') {
      i += 1;
      continue;
    }

    // Code
    const fence = FENCE.exec(line);
    if (fence) {
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !FENCE.test(lines[i])) {
        code.push(lines[i]);
        i += 1;
      }
      if (i >= lines.length) problems.push(`line ${lineNumber}: code block is never closed`);
      i += 1;
      blocks.push({ type: 'code', language: fence[1] || undefined, code: code.join('\n') });
      continue;
    }

    // Heading
    const heading = HEADING.exec(line);
    if (heading) {
      const level = heading[1].length;
      const children = parseInline(heading[2]);
      if (level === 1) {
        problems.push(`line ${lineNumber}: "#" is reserved for the page title; start sections with "##"`);
      } else if (level > 4) {
        problems.push(`line ${lineNumber}: headings go down to "####" only`);
      } else if (level === 2) {
        section += 1;
        subsection = 0;
        blocks.push({
          type: 'heading',
          level: 2,
          id: `section-${section}`,
          number: section,
          children,
          text: plainText(children),
        });
      } else if (level === 3) {
        subsection += 1;
        blocks.push({
          type: 'heading',
          level: 3,
          id: `section-${section}-${subsection}`,
          children,
          text: plainText(children),
        });
      } else {
        blocks.push({ type: 'heading', level: 4, id: '', children, text: plainText(children) });
      }
      i += 1;
      continue;
    }

    // Quote
    if (QUOTE.test(line)) {
      const paragraphs: string[][] = [[]];
      while (i < lines.length && QUOTE.test(lines[i])) {
        const text = QUOTE.exec(lines[i])![1].trim();
        if (text === '') paragraphs.push([]);
        else paragraphs[paragraphs.length - 1].push(text);
        i += 1;
      }
      const filled = paragraphs.filter((paragraph) => paragraph.length > 0).map((p) => p.join(' '));
      let attribution: string | undefined;
      const last = filled[filled.length - 1];
      const credit = last ? ATTRIBUTION.exec(last) : null;
      if (credit && filled.length > 1) {
        attribution = credit[1];
        filled.pop();
      }
      blocks.push({ type: 'quote', paragraphs: filled.map(parseInline), attribution });
      continue;
    }

    // Lists
    const listPattern = BULLET.test(line) ? BULLET : ORDERED.test(line) ? ORDERED : null;
    if (listPattern) {
      const items: string[] = [];
      while (i < lines.length) {
        const item = listPattern.exec(lines[i]);
        if (item) {
          items.push(item[1].trim());
        } else if (/^\s{2,}\S/.test(lines[i]) && items.length > 0) {
          // An indented line continues the item above it.
          items[items.length - 1] += ` ${lines[i].trim()}`;
        } else {
          break;
        }
        i += 1;
      }
      blocks.push({ type: 'list', ordered: listPattern === ORDERED, items: items.map(parseInline) });
      continue;
    }

    // Paragraph: lines up to the next blank line or the next block.
    if (HTML.test(line.trim())) {
      problems.push(`line ${lineNumber}: HTML is not part of the article format`);
    }
    const text: string[] = [];
    while (i < lines.length && lines[i].trim() !== '' && !(text.length > 0 && startsBlock(lines[i]))) {
      text.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'paragraph', children: parseInline(text.join(' ')) });
  }

  return { blocks, problems };
}

/** The numbered sections of an article, for the table of contents. */
export function outlineOf(blocks: Block[]): OutlineEntry[] {
  return blocks.flatMap((block) =>
    block.type === 'heading' && block.level === 2 && block.number !== undefined
      ? [{ id: block.id, number: block.number, title: block.text }]
      : []
  );
}

/** Words in the running text, for structured data. */
export function wordCount(blocks: Block[]): number {
  const text = blocks
    .map((block) => {
      if (block.type === 'heading' || block.type === 'paragraph') return plainText(block.children);
      if (block.type === 'list') return block.items.map(plainText).join(' ');
      if (block.type === 'quote') return block.paragraphs.map(plainText).join(' ');
      return '';
    })
    .join(' ');
  return text.split(/\s+/).filter(Boolean).length;
}
