import type { DeckSlide } from '@/content/portfolio/healthcare-prioritization/deck/types';
import { HEIGHT, INNER, PAD, WIDTH, type Run, type Sheet } from './sheet';

type Slide<Kind extends DeckSlide['kind']> = Extract<DeckSlide, { kind: Kind }>;

function title(sheet: Sheet, slide: Slide<'title'>) {
  sheet.block({ x: 8.6, y: 0, w: WIDTH - 8.6, h: HEIGHT }, 'tint');
  // The study's cover: requests placed on a two-by-two matrix.
  sheet.block({ x: 10.96, y: 2.6, w: 0.015, h: 2.3 }, 'accent');
  sheet.block({ x: 9.2, y: 3.74, w: 3.53, h: 0.015 }, 'accent');
  sheet.dot(11.9, 3.15, 0.62);
  sheet.dot(10.05, 3.2, 0.32);
  sheet.dot(10.2, 4.35, 0.42);
  sheet.dot(12.15, 4.4, 0.24);
  sheet.text(slide.label, { x: PAD, y: PAD, w: 7.2, h: 0.35 }, { size: 13, color: 'accent' });
  sheet.text(slide.lead, { x: PAD, y: 4.95, w: 7.2, h: 1.1 }, { size: 18, color: 'muted' });
  sheet.text(slide.author, { x: PAD, y: 6.5, w: 7.2, h: 0.35 }, { size: 14 });
}

function agenda(sheet: Sheet, slide: Slide<'agenda'>, numberOf: (key: string) => number) {
  const x = 5;
  const w = WIDTH - PAD - x;
  const height = (HEIGHT - PAD * 2) / slide.items.length;
  slide.items.forEach((item, index) => {
    const y = PAD + index * height;
    sheet.rule(x, y, w);
    sheet.text(String(index + 1), { x, y: y + 0.24, w: 0.6, h: 0.5 }, { size: 26, color: 'accent', bold: true });
    sheet.text(
      [
        { text: item.title, size: 26, bold: true },
        { text: item.text, size: 14, color: 'muted', spaceBefore: 5 },
      ],
      { x: x + 0.7, y: y + 0.24, w: w - 1.4, h: height - 0.35 },
      { size: 14 },
    );
    sheet.text(
      String(numberOf(item.slide)),
      { x: x + w - 0.6, y: y + 0.32, w: 0.6, h: 0.35 },
      { size: 14, color: 'muted', align: 'end' },
    );
  });
}

function criteria(sheet: Sheet, slide: Slide<'criteria'>) {
  sheet.text(slide.lead, { x: 8.3, y: 1.06, w: WIDTH - PAD - 8.3, h: 1.2 }, { size: 14, color: 'muted' });
  const rows = { 3: { size: 54, h: 1.3 }, 2: { size: 36, h: 0.98 }, 1: { size: 25, h: 0.8 } } as const;
  let y = 2.75;
  for (const item of slide.items) {
    const { size, h } = rows[item.weight];
    sheet.rule(PAD, y, INNER);
    sheet.text(item.label, { x: PAD, y, w: 9, h }, { size, bold: true, valign: 'middle' });
    sheet.text(
      item.level,
      { x: PAD + 9, y, w: INNER - 9, h },
      { size: 18, bold: item.weight === 3, color: item.weight === 3 ? 'accent' : 'muted', valign: 'middle', align: 'end' },
    );
    y += h;
  }
}

function ranking(sheet: Sheet, slide: Slide<'ranking'>) {
  const [first, ...rest] = slide.items;
  const facts = (item: typeof first): Run => ({
    text: [...item.tags, `${slide.affectsLabel}: ${item.affects}`].join(' · '),
    size: 12,
    color: 'muted',
    spaceBefore: 6,
  });
  const level = { color: 'accent', bold: true, align: 'end' } as const;
  const top = 1.85;
  const h = 5.0;
  sheet.block({ x: PAD, y: top, w: 5.3, h }, 'tint');
  sheet.text('1', { x: PAD + 0.3, y: top + 0.2, w: 2, h: 1.0 }, { size: 60, bold: true, color: 'accent' });
  sheet.text(first.level, { x: PAD + 2.6, y: top + 0.2, w: 2.4, h: 1.0 }, { size: 20, valign: 'bottom', ...level });
  sheet.text(
    [{ text: first.title, size: 25, bold: true }, { text: first.why, spaceBefore: 8 }, facts(first)],
    { x: PAD + 0.3, y: top + 1.35, w: 4.7, h: h - 1.6 },
    { size: 14, valign: 'bottom' },
  );
  const x = 6.4;
  const right = WIDTH - PAD;
  const height = h / rest.length;
  rest.forEach((item, index) => {
    const y = top + index * height;
    if (index > 0) sheet.rule(x, y, right - x);
    sheet.text(String(index + 2), { x, y: y + 0.14, w: 0.6, h: 0.5 }, { size: 26, bold: true, color: 'accent' });
    sheet.text(item.level, { x: right - 1, y: y + 0.16, w: 1, h: 0.3 }, { size: 14, ...level });
    sheet.text(item.title, { x: x + 0.65, y: y + 0.16, w: right - x - 1.65, h: 0.3 }, { size: 14, bold: true });
    sheet.text(
      [{ text: item.why }, facts(item)],
      { x: x + 0.65, y: y + 0.5, w: right - x - 0.65, h: height - 0.58 },
      { size: 13 },
    );
  });
  sheet.text(slide.note, { x, y: 7.02, w: 4.5, h: 0.28 }, { size: 10, color: 'muted' });
}

function rejected(sheet: Sheet, slide: Slide<'rejected'>) {
  sheet.text(slide.request, { x: PAD, y: 1.9, w: INNER, h: 2.8 }, { size: 50, bold: true, strike: true, valign: 'middle' });
  sheet.rule(PAD, 5.05, INNER);
  sheet.text(
    [
      { text: slide.status, size: 22, bold: true, color: 'error' },
      { text: slide.tags.join(' · '), size: 12, color: 'muted', spaceBefore: 4 },
    ],
    { x: PAD, y: 5.3, w: 3.6, h: 1.4 },
    { size: 12 },
  );
  sheet.text(slide.verdict, { x: 4.6, y: 5.3, w: WIDTH - PAD - 4.6, h: 1.5 }, { size: 18 });
}

function reasons(sheet: Sheet, slide: Slide<'reasons'>) {
  const gap = 0.32;
  const w = (INNER - gap * 3) / 4;
  const h = 2.36;
  const at = (index: number) => ({
    x: PAD + (index % 4) * (w + gap),
    y: 1.98 + Math.floor(index / 4) * (h + 0.2),
  });
  slide.items.forEach((item, index) => {
    const { x, y } = at(index);
    sheet.rule(x, y, w);
    sheet.text(
      [
        { text: `${index + 1}  `, size: 15, bold: true, color: 'accent', break: false },
        { text: item.title, size: 15, bold: true },
        { text: item.text, color: 'muted', spaceBefore: 5 },
      ],
      { x, y: y + 0.14, w, h: h - 0.16 },
      { size: 13 },
    );
  });
  sheet.text(
    [
      { text: slide.condition.title, size: 15, bold: true },
      { text: slide.condition.text, spaceBefore: 5 },
    ],
    { ...at(slide.items.length), w, h: h - 0.02 },
    { size: 13, color: 'onAccent', fill: 'accent', inset: 13 },
  );
}

function sides(sheet: Sheet, slide: Slide<'sides'>) {
  const y = 2.05;
  const h = 3.95;
  slide.sides.forEach((side, index) => {
    const left = index * (WIDTH / 2);
    const x = left + PAD;
    const w = WIDTH / 2 - PAD * 2;
    sheet.block({ x: left, y, w: WIDTH / 2, h }, index === 0 ? 'soft' : 'tint');
    sheet.text(side.name, { x, y: y + 0.35, w, h: 0.4 }, { size: 20, bold: true, color: 'accent' });
    sheet.text(side.position, { x, y: y + 0.95, w, h: 1.7 }, { size: 25, bold: true });
    side.pressures.forEach((pressure, column) => {
      const width = (w - 0.3) / 2;
      const start = x + column * (width + 0.3);
      sheet.block({ x: start, y: y + h - 0.95, w: width, h: 0.025 }, 'accent');
      sheet.text(pressure, { x: start, y: y + h - 0.82, w: width, h: 0.55 }, { size: 14 });
    });
  });
  sheet.text(slide.question, { x: PAD, y: 6.2, w: INNER, h: 0.6 }, { size: 20, bold: true, valign: 'middle' });
}

function statement(sheet: Sheet, slide: Slide<'statement'>) {
  sheet.text(slide.text, { x: 7.2, y: 5.2, w: WIDTH - PAD - 7.2, h: 1.6 }, { size: 18, valign: 'bottom' });
}

function steps(sheet: Sheet, slide: Slide<'steps'>) {
  const gap = 0.35;
  const w = (INNER - gap * 3) / 4;
  const y = 2.4;
  sheet.block({ x: PAD, y, w: INNER, h: 0.03 }, 'accent');
  slide.items.forEach((step, index) => {
    const x = PAD + index * (w + gap);
    sheet.text(String(index + 1), { x, y: y + 0.25, w, h: 0.65 }, { size: 34, bold: true, color: 'accent' });
    const body: Run[] = step.text
      ? [{ text: step.text }]
      : (step.points ?? []).flatMap((point, row) => [
          { text: point.term, bold: true, spaceBefore: row === 0 ? 0 : 8 },
          { text: point.text, color: 'muted' as const },
        ]);
    sheet.text(step.title, { x, y: y + 0.95, w, h: 0.8 }, { size: 19, bold: true });
    sheet.text(body, { x, y: y + 1.85, w, h: 2.8 }, { size: 14 });
  });
}

function actions(sheet: Sheet, slide: Slide<'actions'>) {
  const top = 2.25;
  const h = 1.6;
  slide.lanes.forEach((lane, index) => {
    const y = top + index * (h + 0.2);
    sheet.block({ x: PAD, y, w: 7.9, h }, 'tint');
    sheet.text(String(index + 1), { x: PAD + 0.25, y, w: 0.6, h }, { size: 34, bold: true, color: 'accent', valign: 'middle' });
    sheet.text(lane.owner, { x: PAD + 0.9, y, w: 1.9, h }, { size: 19, bold: true, valign: 'middle' });
    sheet.text(lane.text, { x: PAD + 2.85, y, w: 4.0, h }, { size: 15, valign: 'middle' });
    sheet.arrow({ x: PAD + 7.1, y: y + h / 2 - 0.2, w: 0.55, h: 0.4 });
  });
  const x = PAD + 7.9;
  sheet.block({ x, y: top, w: WIDTH - PAD - x, h: h * 2 + 0.2 }, 'accent');
  sheet.text('3', { x: x + 0.3, y: top + 0.25, w: 2, h: 0.65 }, { size: 34, bold: true, color: 'onAccent' });
  sheet.text(
    [
      { text: slide.gate.title, size: 25, bold: true },
      { text: slide.gate.text, size: 15, spaceBefore: 6 },
    ],
    { x: x + 0.3, y: top + 1.0, w: WIDTH - PAD - x - 0.6, h: h * 2 + 0.2 - 1.25 },
    { size: 14, color: 'onAccent', valign: 'bottom' },
  );
  sheet.text(slide.outcome, { x: PAD, y: 5.95, w: 9.6, h: 0.9 }, { size: 17, valign: 'middle' });
}

function meetings(sheet: Sheet, slide: Slide<'meetings'>) {
  const w = 4.1;
  const y = 2.15;
  slide.items.forEach((meeting, index) => {
    const x = PAD + index * (w + 0.85);
    sheet.block({ x, y, w, h: 0.03 }, 'accent');
    sheet.text(
      [
        { text: String(index + 1), size: 27, bold: true, color: 'accent' },
        { text: meeting.title, size: 25, bold: true },
        { text: meeting.who, size: 12, color: 'muted', spaceBefore: 4 },
        { text: meeting.text, bold: true, spaceBefore: 8 },
        ...meeting.points.map((point) => ({ text: point, spaceBefore: 6 })),
      ],
      { x, y: y + 0.2, w, h: 3.6 },
      { size: 15 },
    );
    sheet.arrow({ x: x + w + 0.18, y: y + 1.65, w: 0.5, h: 0.38 });
  });
  const x = PAD + 2 * (w + 0.85);
  sheet.text(
    slide.decision,
    { x, y, w: WIDTH - PAD - x, h: 3.7 },
    { size: 18, bold: true, color: 'onAccent', fill: 'accent', inset: 6, align: 'center', valign: 'middle' },
  );
  sheet.text(slide.outcome, { x: PAD, y: 6.1, w: 11, h: 0.75 }, { size: 15 });
}

function principles(sheet: Sheet, slide: Slide<'principles'>) {
  sheet.text(slide.lead, { x: PAD, y: 2.9, w: 9, h: 0.8 }, { size: 18, color: 'muted' });
  const w = INNER / 3;
  slide.items.forEach((item, index) => {
    const x = PAD + index * w;
    sheet.block({ x, y: 4.5, w: 0.03, h: 2.2 }, 'accent');
    sheet.text(
      [
        { text: item.title, size: 26, bold: true },
        { text: item.text, spaceBefore: 8 },
      ],
      { x: x + 0.25, y: 4.5, w: w - 0.6, h: 2.2 },
      { size: 16 },
    );
  });
}

function closing(sheet: Sheet, slide: Slide<'closing'>) {
  sheet.text(slide.invitation, { x: PAD, y: 2.05, w: INNER, h: 0.6 }, { size: 27, bold: true });
  sheet.rule(PAD, 5.2, INNER, 'onAccent');
  sheet.text(slide.text, { x: PAD, y: 5.45, w: 8.4, h: 1.3 }, { size: 18 });
}

/** Everything on a slide apart from its title, part and number. */
export function drawSlide(sheet: Sheet, slide: DeckSlide, numberOf: (key: string) => number) {
  switch (slide.kind) {
    case 'title': return title(sheet, slide);
    case 'agenda': return agenda(sheet, slide, numberOf);
    case 'criteria': return criteria(sheet, slide);
    case 'ranking': return ranking(sheet, slide);
    case 'rejected': return rejected(sheet, slide);
    case 'reasons': return reasons(sheet, slide);
    case 'sides': return sides(sheet, slide);
    case 'statement': return statement(sheet, slide);
    case 'steps': return steps(sheet, slide);
    case 'actions': return actions(sheet, slide);
    case 'meetings': return meetings(sheet, slide);
    case 'principles': return principles(sheet, slide);
    case 'closing': return closing(sheet, slide);
  }
}
