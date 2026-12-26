import type PptxGenJS from 'pptxgenjs';
import { plain, type ExportOptions } from './index';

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
    };
  }

  /** The slide's title, which PowerPoint shows in its outline. */
  title(text: string, style: Partial<TextStyle> = {}) {
    this.slide.addText(plain(text), {
      placeholder: 'title',
      lang: this.options.language,
      rtlMode: this.options.rtl,
      align: this.align(style.align),
      ...this.runStyle({ color: this.ink, ...style }),
    });
  }

  text(content: string | Run[], box: Box, style: TextStyle) {
    const { rtl, language, colors } = this.options;
    const runs = typeof content === 'string' ? [{ text: content }] : content;
    this.slide.addText(
      runs.map(({ text, break: breakLine = true, spaceBefore, ...own }) => ({
        text: plain(text),
        options: {
          breakLine,
          rtlMode: rtl,
          lang: language,
          align: this.align(style.align),
          ...(spaceBefore ? { paraSpaceBefore: spaceBefore } : null),
          ...this.runStyle(own),
        },
      })),
      {
        ...this.place(box),
        ...this.runStyle({ color: this.ink, ...style }),
        fontFace: FONT,
        lang: language,
        rtlMode: rtl,
        align: this.align(style.align),
        valign: style.valign ?? 'top',
        margin: style.inset ?? 0,
        fit: 'shrink',
        ...(style.fill ? { fill: { color: colors[style.fill] } } : null),
      },
    );
  }

  /** A filled area, or with next to no height or width, a rule. */
  block(box: Box, color: Color) {
    this.slide.addShape('rect' as PptxGenJS.ShapeType, {
      ...this.place(box),
      fill: { color: this.options.colors[color] },
      line: { type: 'none' },
    });
  }

  rule(x: number, y: number, w: number, color: Color = 'rule') {
    this.block({ x, y, w, h: 0.015 }, color);
  }

  dot(x: number, y: number, size: number, color: Color = 'accent') {
    this.slide.addShape('ellipse' as PptxGenJS.ShapeType, {
      ...this.place({ x: x - size / 2, y: y - size / 2, w: size, h: size }),
      fill: { color: this.options.colors[color] },
      line: { type: 'none' },
    });
  }

  arrow(box: Box, color: Color = 'accent') {
    this.slide.addShape((this.options.rtl ? 'leftArrow' : 'rightArrow') as PptxGenJS.ShapeType, {
      ...this.place(box),
      fill: { color: this.options.colors[color] },
      line: { type: 'none' },
    });
  }
}
