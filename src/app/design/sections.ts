/**
 * Every entry of the design system, in the order it is listed. The list of
 * sections, the overview and the pages themselves all read this file. What a
 * section shows is in registry.ts.
 *
 * An entry is a section at /design/<id>, or has an `href` and is a page of its own.
 */
export interface DesignEntry {
  id: string;
  /** The name in the lists, and the title of the section. */
  label: string;
  /** What it covers, in one line. */
  summary: string;
  href?: string;
}

const foundations = [
  { id: 'worlds', label: 'Five worlds', summary: 'The same house in five places. Each has its own door, colours, typefaces and light.' },
  { id: 'colors', label: 'Colour', summary: 'Colours belong to a scene: a sky, a wall, one light. One of them is the accent.' },
  { id: 'type', label: 'Type', summary: 'A serif for titles, a plain sans for everything else, and two faces of their own for Arabic and Persian.' },
  { id: 'type-specimen', label: 'Type specimen', summary: 'Every type role in every world and language, measured in the browser.', href: '/design/typography' },
  { id: 'space', label: 'Space and depth', summary: 'A scene is a stack of flat pictures at real distances, and a camera that walks between them.' },
  { id: 'openings', label: 'Openings and frames', summary: 'A door, a window, a wide view, a frame on the wall. One opening to a page.' },
  { id: 'spacing', label: 'Spacing and shape', summary: 'Room between things does the work of boxes. Hairlines do the rest.' },
  { id: 'motion', label: 'Motion', summary: 'The page moves when you do. Three levels decide how much.' },
  { id: 'writing', label: 'Writing', summary: 'Plain words, short sentences, eight languages.' },
] as const;

const components = [
  { id: 'alerts', label: 'Alerts', summary: 'A message that needs to be read now.' },
  { id: 'avatars', label: 'Avatars', summary: 'A person as a picture, initials or an icon.' },
  { id: 'badges', label: 'Badges', summary: 'A status or a category, said in words.' },
  { id: 'breadcrumbs', label: 'Breadcrumbs', summary: 'The path from the start page to this one.' },
  { id: 'buttons', label: 'Buttons', summary: 'One solid button for the main action. The others are words on a line.' },
  { id: 'case-study-kit', label: 'Case-study kit', summary: 'Every block a case study is built from, with the content that makes it.', href: '/design/case-study-kit' },
  { id: 'chapter-divider', label: 'Chapter divider', summary: 'Room, a heading, and a quiet way back to the top.' },
  { id: 'code-snippet', label: 'Code snippet', summary: 'Code, with a button that copies it.' },
  { id: 'dividers', label: 'Dividers', summary: 'One hairline, across or upright.' },
  { id: 'groups', label: 'Groups', summary: 'What belongs together stands together, under one hairline. No box around it.' },
  { id: 'icons', label: 'Icons', summary: 'Thin line drawings in the colour of the text beside them.' },
  { id: 'inputs', label: 'Inputs', summary: 'A line to write on, with a label, a hint and an error.' },
  { id: 'links', label: 'Links', summary: 'Words with a hairline under them, and an arrow that takes a step.' },
  { id: 'logo', label: 'Logo', summary: 'A door left ajar, and the emblem and name of ALUX.' },
  { id: 'modals', label: 'Modals', summary: 'A window that holds the page until it is closed.' },
  { id: 'progress', label: 'Progress', summary: 'How far something has come, as a bar or a ring.' },
  { id: 'quotes', label: 'Quotes', summary: 'What someone said, with their name.' },
  { id: 'segmented', label: 'Segmented', summary: 'One choice out of a few, all of them visible.' },
  { id: 'selects', label: 'Selects', summary: 'One choice out of many, in a menu.' },
  { id: 'skeletons', label: 'Skeletons', summary: 'The room something will take once it has loaded.' },
  { id: 'slider', label: 'Slider', summary: 'A value between two ends.' },
  { id: 'tabs', label: 'Tabs', summary: 'Views that share one place on the page.' },
  { id: 'text', label: 'Text and headings', summary: 'The two components that set type by its role.' },
  { id: 'toggles', label: 'Toggles', summary: 'A setting that is on or off.' },
  { id: 'tooltips', label: 'Tooltips', summary: 'A few words about the control you point at.' },
] as const;

const making = [
  { id: 'reference', label: 'Component reference', summary: 'Every component, with its props and what it does for accessibility.' },
  { id: 'conventions', label: 'Conventions', summary: 'The rules of the look and of the code.' },
  { id: 'contributing', label: 'Contributing', summary: 'How to change a colour, add a component or build a world.' },
  { id: 'lint-rules', label: 'Lint rules', summary: 'Four rules that fail a check.' },
] as const;

type Listed = (typeof foundations | typeof components | typeof making)[number];
/** The entries that are sections, by id. */
export type SectionId = Exclude<Listed, { href: string }>['id'];

export const groups: { title: string; entries: readonly DesignEntry[] }[] = [
  { title: 'Foundations', entries: foundations },
  { title: 'Components', entries: components },
  { title: 'Working on it', entries: making },
];

export const sections = groups.flatMap(({ entries }) => entries).filter(({ href }) => !href);

const order: readonly string[] = groups.flatMap(({ entries }) => entries.map(({ id }) => id));
/** How far down the list an entry is: 0 at the start, 1 at the end. Its opening stands as far along the way. */
export const distanceTo = (id: string) => Math.max(0, order.indexOf(id)) / (order.length - 1);
/** Components have a low window, so their first example is on the first screen. Everything else has the door. */
export const shapeOf = (id: string) => (components.some((entry) => entry.id === id) ? 'window' : 'door');

export const pageHref = ({ id, href }: DesignEntry) => href ?? `/design/${id}`;

/** Sections that were joined to another one, and where their part is now. */
const moved: Record<string, string> = {
  highlighter: 'colors#accent',
  rules: 'spacing#hairlines',
  typography: 'type',
  'cards-surface': 'groups',
  primitives: 'reference#primitive',
  composite: 'reference#composite',
  section: 'reference#section',
  a11y: 'reference#a11y',
  layout: 'reference#layout',
};

/** The address of a section in the form it had before: /design?s=<id>. */
export function addressOf(id: string) {
  const [section, part] = (moved[id] ?? id).split('#');
  if (!sections.some((entry) => entry.id === section)) return null;
  return `/design/${section}${part ? `#${part}` : ''}`;
}
