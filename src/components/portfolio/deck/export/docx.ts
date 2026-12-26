import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeadingLevel,
  LevelFormat,
  LineRuleType,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  TextRun,
  type IRunOptions,
  type ISectionOptions,
} from 'docx';
import type {
  DeckContent,
  DeckSlide,
} from '@/content/portfolio/healthcare-prioritization/deck/types';
import { listText } from '../../list-text';
import { pieces, plain, type ExportOptions } from './index';

const FONT = 'Arial';
/** 2.2 cm, in twentieths of a point. */
const MARGIN = 1247;

/** Builds the paragraphs of one document, in its reading direction. */
class Writer {
  constructor(private options: ExportOptions) {}

  /** The text as runs, with the highlighter behind its marked words. */
  runs(text: string, style: IRunOptions = {}) {
    const { rtl, colors } = this.options;
    const highlighter = {
      color: colors.onMark,
      shading: { type: ShadingType.CLEAR, color: 'auto', fill: colors.mark },
    };
    return pieces(text).map(
      (piece) =>
        new TextRun({ text: piece.text, rightToLeft: rtl, ...style, ...(piece.marked ? highlighter : null) }),
    );
  }

  paragraph(text: string, extra: { style?: string; after?: number; run?: IRunOptions } = {}) {
    return new Paragraph({
      style: extra.style,
      bidirectional: this.options.rtl,
      ...(extra.after === undefined ? null : { spacing: { after: extra.after } }),
      children: this.runs(text, extra.run),
    });
  }

  muted(text: string) {
    return this.paragraph(text, { run: { color: this.options.colors.muted } });
  }

  heading(text: string, level: 1 | 2) {
    return new Paragraph({
      heading: level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
      bidirectional: this.options.rtl,
      children: this.runs(text),
    });
  }

  /** A list item, with an optional lead-in in bold. */
  item(list: 'bullets' | 'numbers', instance: number, text: string, term?: string, level = 0) {
    return new Paragraph({
      numbering: { reference: list, level, instance },
      bidirectional: this.options.rtl,
      spacing: { after: 80 },
      children: [...(term ? this.runs(`${term}: `, { bold: true }) : []), ...this.runs(text)],
    });
  }
}

/** The content of one slide as running text. `list` numbers its lists apart from the others. */
function write(writer: Writer, slide: DeckSlide, list: number): Paragraph[] {
  const strong = { bold: true };
  switch (slide.kind) {
    case 'title':
      return [];
    case 'agenda':
      return slide.items.map((item) => writer.item('numbers', list, item.text, item.title));
    case 'criteria':
      return [
        writer.paragraph(slide.lead),
        ...slide.items.map((item) => writer.item('numbers', list, item.level, item.label)),
      ];
    case 'ranking':
      return [
        ...slide.items.flatMap((item, index) => [
          writer.heading(`${index + 1}. ${index === 0 ? `==${item.title}==` : item.title}`, 2),
          writer.paragraph(item.why),
          writer.muted(`${listText([item.level, ...item.tags])}. ${slide.affectsLabel}: ${item.affects}`),
        ]),
        writer.muted(slide.note),
      ];
    case 'rejected':
      return [
        writer.heading(slide.request, 2),
        writer.paragraph(`==${slide.status}==`, { run: strong }),
        writer.muted(listText(slide.tags)),
        writer.paragraph(slide.verdict),
      ];
    case 'reasons':
      return [
        ...slide.items.map((item) => writer.item('numbers', list, item.text, item.title)),
        writer.heading(slide.condition.title, 2),
        writer.paragraph(slide.condition.text),
      ];
    case 'sides':
      return [
        ...slide.sides.flatMap((side) => [
          writer.heading(side.name, 2),
          writer.paragraph(side.position),
          ...side.pressures.map((pressure) => writer.item('bullets', list, pressure)),
        ]),
        writer.paragraph(`==${slide.question}==`, { run: strong }),
      ];
    case 'statement':
      return [writer.paragraph(slide.text)];
    case 'steps':
      return slide.items.flatMap((step) => [
        writer.heading(step.title, 2),
        ...(step.text ? [writer.paragraph(step.text)] : []),
        ...(step.points ?? []).map((point) => writer.item('bullets', list, point.text, point.term)),
      ]);
    case 'actions':
      return [
        ...slide.lanes.map((lane) => writer.item('numbers', list, lane.text, lane.owner)),
        writer.item('numbers', list, slide.gate.text, slide.gate.title),
        writer.paragraph(slide.outcome),
      ];
    case 'meetings':
      return [
        ...slide.items.flatMap((meeting) => [
          writer.heading(meeting.title, 2),
          writer.muted(meeting.who),
          writer.paragraph(meeting.text),
          ...meeting.points.map((point) => writer.item('bullets', list, point)),
        ]),
        writer.heading(`==${slide.decision}==`, 2),
        writer.paragraph(slide.outcome),
      ];
    case 'principles':
      return [
        writer.paragraph(slide.lead),
        ...slide.items.flatMap((item) => [writer.heading(item.title, 2), writer.paragraph(item.text)]),
      ];
    case 'closing':
      return [writer.paragraph(slide.text), writer.paragraph(slide.invitation, { run: strong })];
  }
}

export async function buildDocx(deck: DeckContent, options: ExportOptions): Promise<Blob> {
  const { colors, rtl, language } = options;
  const writer = new Writer(options);
  const agenda = deck.slides.find((slide) => slide.kind === 'agenda');
  const cover = deck.slides.find((slide) => slide.kind === 'title');

  const body: Paragraph[] = [];
  if (cover) {
    body.push(
      writer.muted(cover.label),
      writer.paragraph(cover.title, { style: 'Title' }),
      writer.paragraph(cover.lead, { run: { size: 26 } }),
      writer.paragraph(cover.author),
    );
  }
  let part: number | undefined;
  deck.slides.forEach((slide, index) => {
    if (slide.kind === 'title') return;
    if (slide.part !== undefined && slide.part !== part) {
      part = slide.part;
      body.push(writer.paragraph(agenda?.items[part]?.title ?? '', { style: 'Part' }));
    }
    body.push(writer.heading(slide.title, 1), ...write(writer, slide, index));
  });

  const levels = (format: (typeof LevelFormat)[keyof typeof LevelFormat], text: string) => [
    {
      level: 0,
      format,
      text,
      alignment: AlignmentType.START,
      style: { paragraph: { indent: { start: 480, hanging: 360 } } },
    },
  ];
  const heading = (size: number, before: number, after: number) => ({
    run: { font: FONT, size, bold: true, color: colors.ink },
    paragraph: { spacing: { before, after }, keepNext: true },
  });
  const section: ISectionOptions = {
    properties: {
      page: { size: { width: 11906, height: 16838 }, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } },
    },
    footers: {
      default: new Footer({
        children: [
          new Paragraph({
            bidirectional: rtl,
            children: [
              ...writer.runs(`${plain(deck.name)}  `, { size: 18, color: colors.muted }),
              new TextRun({ children: [PageNumber.CURRENT], size: 18, color: colors.muted, rightToLeft: rtl }),
            ],
          }),
        ],
      }),
    },
    children: body,
  };

  const file = new Document({
    title: plain(deck.name),
    description: plain(deck.heading),
    creator: 'Ali Al-Zuhairi',
    lastModifiedBy: 'Ali Al-Zuhairi',
    styles: {
      default: {
        document: {
          run: { font: FONT, size: 22, color: colors.ink, language: { value: language, bidirectional: rtl ? 'ar-SA' : undefined } },
          paragraph: { spacing: { after: 140, line: 288, lineRule: LineRuleType.AUTO } },
        },
        title: { run: { font: FONT, size: 60, bold: true, color: colors.ink }, paragraph: { spacing: { before: 120, after: 200 } } },
        heading1: heading(32, 240, 120),
        heading2: heading(24, 200, 60),
      },
      paragraphStyles: [
        {
          id: 'Part',
          name: 'Part',
          basedOn: 'Normal',
          next: 'Heading1',
          run: { color: colors.muted, size: 22 },
          paragraph: {
            spacing: { before: 520, after: 0 },
            keepNext: true,
            border: { top: { style: BorderStyle.SINGLE, size: 12, space: 10, color: colors.rule } },
          },
        },
      ],
    },
    numbering: {
      config: [
        { reference: 'numbers', levels: levels(LevelFormat.DECIMAL, '%1.') },
        { reference: 'bullets', levels: levels(LevelFormat.BULLET, '•') },
      ],
    },
    sections: [section],
  });
  return Packer.toBlob(file);
}
