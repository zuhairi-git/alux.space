import type PptxGenJS from 'pptxgenjs';
import { pieces, type ExportOptions } from './index';

/** Slide size and margin, in inches. */
export const WIDTH = 13.333;
export const HEIGHT = 7.5;
export const PAD = 0.62;
export const INNER = WIDTH - PAD * 2;

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type Color = keyof ExportOptions['colors'];

export interface TextStyle {
  size: number;
  color?: Color;
  bold?: boolean;
  strike?: boolean;
  /** Draws the highlighter behind the words. */
  marked?: boolean;
  /** Fills the box behind the text. */
  fill?: Color;
  /** Space between the edge of the box and the text, in points. */
  inset?: number;
  valign?: 'top' | 'middle' | 'bottom';
  align?: 'start' | 'center' | 'end';
}

export type Run = Partial<TextStyle> & { text: string; break?: boolean; spaceBefore?: number };

/** Arial is on every computer that opens these files, and it has Arabic. */
export const FONT = 'Arial';

/**
 * One PowerPoint slide. Positions are given for a left-to-right reader and
 * mirrored for a right-to-left one, so a layout is written once.
 */
export class Sheet {
  constructor(
    private slide: PptxGenJS.Slide,
    private options: ExportOptions,
    private ink: Color,
  ) {}

  private place({ x, y, w, h }: Box): Box {
    return { x: this.options.rtl ? WIDTH - x - w : x, y, w, h };
  }

  private align(align: TextStyle['align'] = 'start'): 'left' | 'center' | 'right' {
    if (align === 'center') return 'center';
    return (align === 'start') === this.options.rtl ? 'right' : 'left';
  }

  private runStyle(style: Partial<TextStyle>): PptxGenJS.TextPropsOptions {
    return {
      ...(style.size ? { fontSize: style.size } : null),
      ...(style.color ? { color: this.options.colors[style.color] } : null),
      ...(style.bold === undefined ? null : { bold: style.bold }),
      ...(style.strike ? { strike: 'sngStrike' as const } : null),
      ...(style.marked ? { highlight: this.options.colors.mark, color: this.options.colors.onMark } : null),
    };
  }

  /** The runs of a text, cut at its marks. Only the last piece ends the line. */
  private runs(content: string | Run[], paragraph: PptxGenJS.TextPropsOptions): PptxGenJS.TextProps[] {
    const runs = typeof content === 'string' ? [{ text: content }] : content;
    return runs.flatMap(({ text, break: breakLine = true, spaceBefore, ...own }) => {
      const cut = pieces(text);
      return cut.map((piece, index) => ({
        text: piece.text,
        options: {
          ...paragraph,
          breakLine: breakLine && index === cut.length - 1,
          ...(spaceBefore ? { paraSpaceBefore: spaceBefore } : null),
          ...this.runStyle(piece.marked ? { ...own, marked: true } : own),
        },
      }));
    });
  }

  /** The slide's title, which PowerPoint shows in its outline. */
  title(text: string, style: Partial<TextStyle> = {}) {
    const paragraph = {
      lang: this.options.language,
      rtlMode: this.options.rtl,
      align: this.align(style.align),
    };
    this.slide.addText(this.runs(text, paragraph), {
      placeholder: 'title',
      ...paragraph,
      ...this.runStyle({ color: this.ink, ...style }),
    });
  }

  text(content: string | Run[], box: Box, style: TextStyle) {
    const { rtl, language, colors } = this.options;
    const paragraph = { lang: language, rtlMode: rtl, align: this.align(style.align) };
    this.slide.addText(this.runs(content, paragraph), {
      ...this.place(box),
      ...paragraph,
      ...this.runStyle({ color: this.ink, ...style }),
      fontFace: FONT,
      valign: style.valign ?? 'top',
      margin: style.inset ?? 0,
      fit: 'shrink',
      ...(style.fill ? { fill: { color: colors[style.fill] } } : null),
    });
  }

  /** A filled area, or with next to no height or width, a rule. */
  block(box: Box, color: Color) {
    this.slide.addShape('rect' as PptxGenJS.ShapeType, {
      ...this.place(box),
      fill: { color: this.options.colors[color] },
      line: { type: 'none' },
    });
  }

  rule(x: number, y: number, w: number, { strong = false, color = 'rule' as Color } = {}) {
    this.block({ x, y, w, h: strong ? 0.028 : 0.012 }, color);
  }
}
