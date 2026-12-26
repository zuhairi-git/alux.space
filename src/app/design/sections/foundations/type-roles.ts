/**
 * The type scale, in the order it is shown. `cls` is the utility from
 * src/design-system/typography.css, written out so Tailwind can see it; the
 * sizes in pixels are read from the browser, not kept here.
 */
export interface TypeRole {
  role: string;
  cls: string;
  use: string;
  sample: string;
}

export const EDITORIAL_ROLES: TypeRole[] = [
  { role: 'title', cls: 'type-title', use: 'The title of a page. A case study sets it larger still, up to 264px.', sample: 'Career Coach' },
  { role: 'display', cls: 'type-display', use: 'The title of any other page.', sample: 'Portfolio' },
  { role: 'statement', cls: 'type-statement', use: 'A sentence as large as a title, with its key phrase marked.', sample: 'A whole sentence, ==set large==' },
  { role: 'h1', cls: 'type-h1', use: 'A chapter.', sample: 'What changed' },
  { role: 'h2', cls: 'type-h2', use: 'A section, and the title of a row.', sample: 'One list for every team' },
  { role: 'metric', cls: 'type-metric', use: 'A number that is the news.', sample: '1,204' },
  { role: 'h3', cls: 'type-h3', use: 'A part of a section.', sample: 'What the first test showed' },
  { role: 'lead', cls: 'type-lead', use: 'The paragraph under a title.', sample: 'One or two sentences that say what the page is about, and why it matters.' },
  { role: 'h4', cls: 'type-h4', use: 'A small heading: a column, a step, a question.', sample: 'Who decides' },
  { role: 'reading', cls: 'type-reading', use: 'Articles and case studies.', sample: 'Long text needs room between the lines and no more than about seventy characters on each of them.' },
  { role: 'body', cls: 'type-body', use: 'Short text on a page.', sample: 'A description, an answer, the text of a row that has been opened.' },
  { role: 'body-sm', cls: 'type-body-sm', use: 'Quiet facts beside a title.', sample: 'Product owner, Helsinki, 2024' },
  { role: 'kicker', cls: 'type-kicker', use: 'A few plain words that place what follows. Never in capitals.', sample: 'Case study' },
  { role: 'caption', cls: 'type-caption', use: 'The text under a picture or a chart.', sample: 'The list before and after the change' },
  { role: 'micro', cls: 'type-micro', use: 'The smallest text: a copyright line, a source.', sample: 'Source: product analytics' },
];

export const INTERFACE_ROLES: TypeRole[] = [
  { role: 'ui-metric', cls: 'type-ui-metric', use: 'The result of a calculation.', sample: '86%' },
  { role: 'ui-title', cls: 'type-ui-title', use: 'The name of a tool.', sample: 'Priority score' },
  { role: 'ui-heading', cls: 'type-ui-heading', use: 'A group of controls.', sample: 'Who is affected' },
  { role: 'ui-body', cls: 'type-ui-body', use: 'Text in tools, tables and menus.', sample: 'Change a weight and the order follows.' },
  { role: 'ui-label', cls: 'type-ui-label', use: 'The label of a field or a control.', sample: 'Share of patients' },
  { role: 'ui-meta', cls: 'type-ui-meta', use: 'A hint under a field, a time, a count.', sample: 'Between 0 and 100' },
  { role: 'ui-data', cls: 'type-ui-data', use: 'Ids, paths and columns of numbers, in IBM Plex Mono.', sample: 'src/design-system/tokens.css' },
];
