import type { DeckSlide } from '@/content/portfolio/healthcare-prioritization/deck/types';
import { listText } from '../../list-text';
import { HEIGHT, INNER, PAD, WIDTH, type Run, type Sheet } from './sheet';

type Slide<Kind extends DeckSlide['kind']> = Extract<DeckSlide, { kind: Kind }>;

const RIGHT = WIDTH - PAD;
const STRONG = { strong: true } as const;

function title(sheet: Sheet, slide: Slide<'title'>) {
  sheet.text(slide.label, { x: PAD, y: PAD, w: INNER, h: 0.4 }, { size: 18 });
  sheet.rule(PAD, 5.4, INNER, STRONG);
  sheet.text(slide.lead, { x: PAD, y: 5.65, w: 8.4, h: 1.3 }, { size: 18 });
  sheet.text(slide.author, { x: 9.2, y: 5.65, w: RIGHT - 9.2, h: 0.4 }, { size: 14, align: 'end' });
}

function agenda(sheet: Sheet, slide: Slide<'agenda'>, numberOf: (key: string) => number) {
  const x = 5;
  const w = RIGHT - x;
  const height = (HEIGHT - PAD * 2) / slide.items.length;
  slide.items.forEach((item, index) => {
    const y = PAD + index * height;
    sheet.rule(x, y, w, { strong: index === 0 });
    sheet.text(
      [
        { text: item.title, size: 26, bold: true },
        { text: item.text, color: 'muted', spaceBefore: 5 },
      ],
      { x, y: y + 0.24, w: w - 0.8, h: height - 0.35 },
      { size: 14 },
    );
    sheet.text(
      String(numberOf(item.slide)),
      { x: RIGHT - 0.6, y: y + 0.32, w: 0.6, h: 0.35 },
      { size: 14, color: 'muted', align: 'end' },
    );
  });
  sheet.rule(x, HEIGHT - PAD, w);
}

function criteria(sheet: Sheet, slide: Slide<'criteria'>) {
  sheet.text(slide.lead, { x: 8.3, y: 1.06, w: RIGHT - 8.3, h: 1.2 }, { size: 14 });
  const rows = { 3: { size: 54, h: 1.3 }, 2: { size: 36, h: 0.98 }, 1: { size: 25, h: 0.8 } } as const;
  let y = 2.75;
  slide.items.forEach((item, index) => {
    const { size, h } = rows[item.weight];
    const heaviest = item.weight === 3;
    sheet.rule(PAD, y, INNER, { strong: index === 0 });
    sheet.text(
      heaviest ? `==${item.label}==` : item.label,
      { x: PAD, y, w: 9, h },
      { size, bold: true, valign: 'middle' },
    );
    sheet.text(
      item.level,
      { x: PAD + 9, y, w: INNER - 9, h },
      { size: 18, bold: heaviest, valign: 'middle', align: 'end' },
    );
    y += h;
  });
  sheet.rule(PAD, y, INNER);
}

function ranking(sheet: Sheet, slide: Slide<'ranking'>) {
  const [first, ...rest] = slide.items;
  const facts = (item: typeof first) => listText([...item.tags, `${slide.affectsLabel}: ${item.affects}`]);
  const top = 1.85;
  const h = 5.0;
  sheet.block({ x: PAD, y: top, w: 5.3, h }, 'mark');
  sheet.text('1', { x: PAD + 0.3, y: top + 0.2, w: 2, h: 1.0 }, { size: 60, bold: true, color: 'onMark' });
  sheet.text(
    first.level,
    { x: PAD + 2.6, y: top + 0.2, w: 2.4, h: 1.0 },
    { size: 20, bold: true, color: 'onMark', valign: 'bottom', align: 'end' },
  );
  sheet.text(
    [
      { text: first.title, size: 25, bold: true },
      { text: first.why, spaceBefore: 8 },
      { text: facts(first), size: 12, spaceBefore: 6 },
    ],
    { x: PAD + 0.3, y: top + 1.35, w: 4.7, h: h - 1.6 },
    { size: 14, color: 'onMark', valign: 'bottom' },
  );
  const x = 6.4;
  const height = h / rest.length;
  rest.forEach((item, index) => {
    const y = top + index * height;
    sheet.rule(x, y, RIGHT - x);
    sheet.text(String(index + 2), { x, y: y + 0.14, w: 0.6, h: 0.5 }, { size: 26, bold: true });
    sheet.text(item.level, { x: RIGHT - 1.2, y: y + 0.16, w: 1.2, h: 0.3 }, { size: 14, align: 'end' });
    sheet.text(item.title, { x: x + 0.65, y: y + 0.16, w: RIGHT - x - 1.85, h: 0.3 }, { size: 14, bold: true });
    sheet.text(
      [{ text: item.why }, { text: facts(item), size: 12, color: 'muted', spaceBefore: 6 }],
      { x: x + 0.65, y: y + 0.5, w: RIGHT - x - 0.65, h: height - 0.58 },
      { size: 13 },
    );
  });
  sheet.rule(x, top + h, RIGHT - x);
  sheet.text(slide.note, { x: PAD, y: 7.02, w: 5.3, h: 0.28 }, { size: 10, color: 'muted' });
}

function rejected(sheet: Sheet, slide: Slide<'rejected'>) {
  sheet.text(
    slide.request,
    { x: PAD, y: 1.9, w: INNER, h: 2.8 },
    { size: 50, bold: true, strike: true, valign: 'middle' },
  );
  sheet.rule(PAD, 5.05, INNER, STRONG);
  sheet.text(
    [
      { text: `==${slide.status}==`, size: 26, bold: true },
      { text: listText(slide.tags), size: 12, color: 'muted', spaceBefore: 4 },
    ],
    { x: PAD, y: 5.3, w: 3.6, h: 1.4 },
    { size: 12 },
  );
  sheet.text(slide.verdict, { x: 4.6, y: 5.3, w: RIGHT - 4.6, h: 1.5 }, { size: 18 });
}

function reasons(sheet: Sheet, slide: Slide<'reasons'>) {
  const gap = 0.32;
  const w = (INNER - gap * 3) / 4;
  const h = 2.36;
  const at = (index: number) => ({
    x: PAD + (index % 4) * (w + gap),
    y: 1.98 + Math.floor(index / 4) * (h + 0.2),
  });
  const entry = (item: { title: string; text: string }): Run[] => [
    { text: item.title, size: 15, bold: true },
    { text: item.text, spaceBefore: 5 },
  ];
  slide.items.forEach((item, index) => {
    const { x, y } = at(index);
    sheet.rule(x, y, w);
    sheet.text(entry(item), { x, y: y + 0.14, w, h: h - 0.16 }, { size: 13 });
  });
  sheet.text(
    entry(slide.condition),
    { ...at(slide.items.length), w, h: h - 0.02 },
    { size: 13, color: 'onMark', fill: 'mark', inset: 13 },
  );
}

function sides(sheet: Sheet, slide: Slide<'sides'>) {
  const y = 2.05;
  const h = 3.9;
  const gutter = 0.42;
  const w = INNER / 2 - gutter;
  sheet.block({ x: WIDTH / 2, y, w: 0.028, h }, 'rule');
  slide.sides.forEach((side, index) => {
    const x = PAD + index * (w + gutter * 2);
    sheet.text(side.name, { x, y, w, h: 0.4 }, { size: 20, bold: true });
    sheet.text(side.position, { x, y: y + 0.6, w, h: 1.9 }, { size: 26 });
    side.pressures.forEach((pressure, row) => {
      const at = y + h - 0.48 * (side.pressures.length - row);
      sheet.rule(x, at, w, { strong: row === 0 });
      sheet.text(pressure, { x, y: at, w, h: 0.48 }, { size: 14, valign: 'middle' });
    });
  });
  sheet.text(`==${slide.question}==`, { x: PAD, y: 6.2, w: INNER, h: 0.6 }, { size: 24, bold: true, valign: 'middle' });
}

function statement(sheet: Sheet, slide: Slide<'statement'>) {
  sheet.text(slide.text, { x: 7.2, y: 5.2, w: RIGHT - 7.2, h: 1.6 }, { size: 18, valign: 'bottom' });
}

function steps(sheet: Sheet, slide: Slide<'steps'>) {
  const gap = 0.35;
  const w = (INNER - gap * 3) / 4;
  const y = 2.1;
  sheet.rule(PAD, y, INNER, STRONG);
  slide.items.forEach((step, index) => {
    const x = PAD + index * (w + gap);
    const body: Run[] = step.text
      ? [{ text: step.text }]
      : (step.points ?? []).flatMap((point, row) => [
          { text: point.term, bold: true, spaceBefore: row === 0 ? 0 : 8 },
          { text: point.text },
        ]);
    sheet.text(step.title, { x, y: y + 0.25, w, h: 0.75 }, { size: 20, bold: true });
    sheet.text(body, { x, y: y + 1.15, w, h: 3.5 }, { size: 14 });
  });
}

function actions(sheet: Sheet, slide: Slide<'actions'>) {
  const top = 2.1;
  const h = 1.85;
  const x = PAD + 8.0;
  slide.lanes.forEach((lane, index) => {
    const y = top + index * h;
    sheet.rule(PAD, y, 8.0, STRONG);
    sheet.text(lane.owner, { x: PAD, y: y + 0.2, w: 2.3, h: h - 0.3 }, { size: 22, bold: true });
    sheet.text(lane.text, { x: PAD + 2.5, y: y + 0.2, w: 5.0, h: h - 0.3 }, { size: 17 });
  });
  const gate = { x: x + 0.3, w: RIGHT - x - 0.6 };
  sheet.block({ x, y: top, w: RIGHT - x, h: h * 2 }, 'mark');
  sheet.text(slide.gate.title, { ...gate, y: top + 0.25, h: 1.4 }, { size: 25, bold: true, color: 'onMark' });
  sheet.text(slide.gate.text, { ...gate, y: top + h, h: h - 0.25 }, { size: 17, color: 'onMark', valign: 'bottom' });
  sheet.text(slide.outcome, { x: PAD, y: 6.05, w: 9.6, h: 0.85 }, { size: 17, valign: 'middle' });
}

function meetings(sheet: Sheet, slide: Slide<'meetings'>) {
  const gap = 0.35;
  const w = 4.35;
  const y = 2.1;
  const h = 3.8;
  slide.items.forEach((meeting, index) => {
    const x = PAD + index * (w + gap);
    sheet.rule(x, y, w + gap, STRONG);
    sheet.text(
      [
        { text: meeting.title, size: 25, bold: true },
        { text: meeting.who, size: 12, color: 'muted', spaceBefore: 4 },
        { text: meeting.text, bold: true, spaceBefore: 8 },
        ...meeting.points.map((point) => ({ text: point, spaceBefore: 8 })),
      ],
      { x, y: y + 0.22, w, h: h - 0.3 },
      { size: 15 },
    );
  });
  const x = PAD + slide.items.length * (w + gap);
  sheet.block({ x, y, w: RIGHT - x, h }, 'mark');
  sheet.text(
    slide.decision,
    { x: x + 0.2, y: y + 0.22, w: RIGHT - x - 0.4, h: h - 0.44 },
    { size: 22, bold: true, color: 'onMark' },
  );
  sheet.text(slide.outcome, { x: PAD, y: 6.1, w: 11, h: 0.75 }, { size: 15 });
}

function principles(sheet: Sheet, slide: Slide<'principles'>) {
  sheet.text(slide.lead, { x: PAD, y: 2.85, w: 9, h: 0.8 }, { size: 18 });
  const gap = 0.35;
  const w = (INNER - gap * (slide.items.length - 1)) / slide.items.length;
  slide.items.forEach((item, index) => {
    const x = PAD + index * (w + gap);
    sheet.rule(x, 4.7, w, STRONG);
    sheet.text(
      [
        { text: item.title, size: 26, bold: true },
        { text: item.text, spaceBefore: 8 },
      ],
      { x, y: 4.9, w, h: 1.95 },
      { size: 16 },
    );
  });
}

function closing(sheet: Sheet, slide: Slide<'closing'>) {
  sheet.text(slide.invitation, { x: PAD, y: 2.15, w: INNER, h: 0.6 }, { size: 27 });
  sheet.rule(PAD, 5.2, INNER, { strong: true, color: 'onMark' });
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
