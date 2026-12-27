import type {
  DeckContent,
  DeckSlide,
} from '@/content/portfolio/healthcare-prioritization/deck/types';
import { plain, type ExportOptions } from './index';
import { loadPptxGen } from './load-pptxgen';
import { FONT, HEIGHT, INNER, PAD, Sheet, WIDTH, type Box } from './sheet';
import { drawSlide } from './pptx-slides';

/** Where the title goes on each kind of slide, and its size in points. */
const TITLES: Record<DeckSlide['kind'], Box & { size: number; valign?: 'top' | 'bottom' }> = {
  title: { x: PAD, y: 1.75, w: INNER, h: 3.4, size: 72, valign: 'bottom' },
  agenda: { x: PAD, y: PAD, w: 4, h: 1, size: 48 },
  criteria: { x: PAD, y: 1.02, w: 7.2, h: 1.3, size: 26 },
  ranking: { x: PAD, y: 0.98, w: INNER, h: 0.6, size: 26 },
  rejected: { x: PAD, y: 0.98, w: INNER, h: 0.6, size: 26 },
  reasons: { x: PAD, y: 0.98, w: INNER, h: 0.8, size: 36 },
  sides: { x: PAD, y: 0.98, w: INNER, h: 0.8, size: 36 },
  statement: { x: PAD, y: 1.0, w: INNER, h: 3.6, size: 66 },
  steps: { x: PAD, y: 0.98, w: INNER, h: 0.8, size: 34 },
  actions: { x: PAD, y: 0.98, w: INNER, h: 0.95, size: 26 },
  meetings: { x: PAD, y: 0.98, w: INNER, h: 0.8, size: 36 },
  principles: { x: PAD, y: 1.0, w: INNER, h: 1.7, size: 48 },
  closing: { x: PAD, y: 0.75, w: INNER, h: 1.4, size: 72 },
};

/** The slides that are one page of highlighter, as on the web. */
const isMarked = (slide: DeckSlide) => slide.kind === 'statement' || slide.kind === 'closing';

export async function buildPptx(deck: DeckContent, options: ExportOptions): Promise<Blob> {
  const { colors, rtl } = options;
  const PptxGenJS = await loadPptxGen();
  const file = new PptxGenJS();
  file.defineLayout({ name: 'DECK', width: WIDTH, height: HEIGHT });
  file.layout = 'DECK';
  file.rtlMode = rtl;
  file.title = plain(deck.name);
  file.subject = plain(deck.heading);
  file.author = 'Ali Al-Zuhairi';
  file.company = '';
  file.theme = { headFontFace: FONT, bodyFontFace: FONT };

  const agenda = deck.slides.find((slide) => slide.kind === 'agenda');

  deck.slides.forEach((slide, index) => {
    const onMark = isMarked(slide);
    const { size, valign, ...box } = TITLES[slide.kind];
    file.defineSlideMaster({
      title: slide.key,
      background: { color: onMark ? colors.mark : colors.paper },
      ...(index > 0
        ? {
            slideNumber: {
              x: rtl ? PAD : WIDTH - PAD - 1,
              y: 7.02,
              w: 1,
              h: 0.28,
              margin: 0,
              align: rtl ? 'left' : 'right',
              fontFace: FONT,
              fontSize: 10,
              color: onMark ? colors.onMark : colors.muted,
            },
          }
        : null),
      objects: [
        {
          placeholder: {
            options: {
              name: 'title',
              type: 'title',
              ...box,
              x: rtl ? WIDTH - box.x - box.w : box.x,
              fontSize: size,
              fontFace: FONT,
              bold: true,
              color: onMark ? colors.onMark : colors.ink,
              align: rtl ? 'right' : 'left',
              valign: valign ?? 'top',
              margin: 0,
            },
            text: '',
          },
        },
      ],
    });

    const page = file.addSlide({ masterName: slide.key });
    const sheet = new Sheet(page, options, onMark ? 'onMark' : 'ink');
    sheet.title(slide.title, { size, bold: true });
    const part = slide.part === undefined ? undefined : agenda?.items[slide.part]?.title;
    if (part) {
      sheet.text(part, { x: PAD, y: 0.55, w: INNER, h: 0.3 }, { size: 12, color: onMark ? 'onMark' : 'muted' });
    }
    drawSlide(sheet, slide, (key) => deck.slides.findIndex((other) => other.key === key) + 1);
  });

  return (await file.write({ outputType: 'blob', compression: true })) as Blob;
}
