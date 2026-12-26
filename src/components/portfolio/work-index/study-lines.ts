import type { CaseStudy, StudyBlock } from '@/content/schema';
import type { LinesSource } from './showcase';

export interface KeyLine {
  title: string;
  note?: string;
  marked?: 'title' | 'note';
  struck?: boolean;
}

/** Drops the `**strong**`, `code` and `==marked==` signs and the full stop that ends a label. */
const plain = (text: string) => text.replace(/\*\*|`|==/g, '').trim();
const label = (text: string) => plain(text).replace(/[.:]$/, '');

function linesOf(block: StudyBlock, cells: number[] = []): { title: string; note?: string }[] {
  switch (block.type) {
    case 'matrix':
      return block.rows.map((row) => ({
        // A ticket number after the name is of no use here.
        title: label(plain(row.header).replace(/\s+[A-Z]+[-\u2010\u2011]\d+$/, '')),
        note: cells.map((index) => plain(row.cells[index])).join(': '),
      }));
    case 'list':
      return block.items.map((item) => {
        const [, title, note] = /^\*\*(.+?)\*\*\s*([\s\S]*)$/.exec(item) ?? [null, item, ''];
        return { title: label(title), note: plain(note) };
      });
    case 'steps':
    case 'features':
      return block.items.map((item) => ({ title: label(item.title), note: item.text && plain(item.text) }));
    default:
      return [];
  }
}

/** The key lines of a case study, in the language the study is given in. */
export function studyLines(study: CaseStudy, source: LinesSource): KeyLine[] {
  const chapter = study.chapters.find(({ key }) => key === source.chapter);
  const block = chapter?.blocks.find(({ type }) => type === source.block);
  if (!block) throw new Error(`work index: "${study.title}" has no ${source.block} in "${source.chapter}"`);

  return linesOf(block, source.cells)
    .slice(...(source.take ?? []))
    .map((line, index) => ({
      ...line,
      marked:
        source.mark && (source.mark.line === 'all' || source.mark.line === index) ? source.mark.part : undefined,
      struck: source.strike === index,
    }));
}
