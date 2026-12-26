import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import SectionLoading from './shared/SectionLoading';

/**
 * Every entry of the design system, in the order it is listed. The sidebar,
 * the overview and the section view all read this file.
 *
 * An entry has a Body or an href. A Body opens at /design?s=<id> and is fetched
 * when it is opened; an href is a page of its own.
 */
export interface DesignEntry {
  id: string;
  /** The name in the sidebar and the overview, and the title of the section. */
  label: string;
  /** What it covers, in one line. */
  summary: string;
  Body?: ComponentType;
  href?: string;
}

export interface DesignGroup {
  title: string;
  entries: DesignEntry[];
}

/* next/dynamic needs its options written out at every call. */

const foundations: DesignEntry[] = [
  { id: 'colors', label: 'Colours', summary: 'Paper, ink, quiet text, a neutral fill, the highlighter and one red.', Body: dynamic(() => import('./sections/foundations/Colors'), { loading: SectionLoading }) },
  { id: 'highlighter', label: 'Highlighter', summary: 'The one colour of the site. It marks what matters.', Body: dynamic(() => import('./sections/foundations/Highlighter'), { loading: SectionLoading }) },
  { id: 'rules', label: 'Rules and rows', summary: 'Ink lines separate things. There are no boxes.', Body: dynamic(() => import('./sections/foundations/Rules'), { loading: SectionLoading }) },
  { id: 'typography', label: 'Type scale', summary: 'IBM Plex Sans in two weights, from 15 to 264 pixels.', Body: dynamic(() => import('./sections/foundations/TypeScale'), { loading: SectionLoading }) },
  { id: 'type-specimen', label: 'Type specimen', summary: 'Every type role in every world and language, measured in the browser.', href: '/design/typography' },
  { id: 'spacing', label: 'Spacing and shape', summary: 'The spacing steps, the page margin, and square corners.', Body: dynamic(() => import('./sections/foundations/Spacing'), { loading: SectionLoading }) },
  { id: 'motion', label: 'Motion', summary: 'The highlighter moves, and rows open and close. Little else does.', Body: dynamic(() => import('./sections/foundations/Motion'), { loading: SectionLoading }) },
];

const components: DesignEntry[] = [
  { id: 'alerts', label: 'Alerts', summary: 'A message that needs to be read now.', Body: dynamic(() => import('./sections/components/Alerts'), { loading: SectionLoading }) },
  { id: 'avatars', label: 'Avatars', summary: 'A person as a square picture, initials or an icon.', Body: dynamic(() => import('./sections/components/Avatars'), { loading: SectionLoading }) },
  { id: 'badges', label: 'Badges', summary: 'A status or a category, said in words.', Body: dynamic(() => import('./sections/components/Badges'), { loading: SectionLoading }) },
  { id: 'breadcrumbs', label: 'Breadcrumbs', summary: 'The path from the start page to this one.', Body: dynamic(() => import('./sections/components/Breadcrumbs'), { loading: SectionLoading }) },
  { id: 'buttons', label: 'Buttons', summary: 'Solid ink, an ink outline, or an underlined word.', Body: dynamic(() => import('./sections/components/Buttons'), { loading: SectionLoading }) },
  { id: 'cards-surface', label: 'Ruled block', summary: 'A group of related things that starts with an ink line.', Body: dynamic(() => import('./sections/components/RuledBlock'), { loading: SectionLoading }) },
  { id: 'case-study-kit', label: 'Case-study kit', summary: 'Every block a case study is built from, with the code that makes it.', href: '/design/case-study-kit' },
  { id: 'chapter-divider', label: 'Chapter divider', summary: 'A thick line and the name of the chapter it opens.', Body: dynamic(() => import('./sections/components/ChapterDividers'), { loading: SectionLoading }) },
  { id: 'code-snippet', label: 'Code snippet', summary: 'Code on the neutral fill, with a button that copies it.', Body: dynamic(() => import('./sections/components/CodeSnippets'), { loading: SectionLoading }) },
  { id: 'dividers', label: 'Dividers', summary: 'One ink line, across or upright.', Body: dynamic(() => import('./sections/components/Dividers'), { loading: SectionLoading }) },
  { id: 'icons', label: 'Icons', summary: 'Plain line drawings in the colour of the text beside them.', Body: dynamic(() => import('./sections/components/Icons'), { loading: SectionLoading }) },
  { id: 'inputs', label: 'Inputs', summary: 'A line of text with a label, a hint and an error.', Body: dynamic(() => import('./sections/components/Inputs'), { loading: SectionLoading }) },
  { id: 'logo', label: 'Logo', summary: 'The ALUX emblem and name.', Body: dynamic(() => import('./sections/components/Logo'), { loading: SectionLoading }) },
  { id: 'modals', label: 'Modals', summary: 'A window that holds the page until it is closed.', Body: dynamic(() => import('./sections/components/Modals'), { loading: SectionLoading }) },
  { id: 'progress', label: 'Progress', summary: 'How far something has come, as a bar or a ring.', Body: dynamic(() => import('./sections/components/ProgressDemo'), { loading: SectionLoading }) },
  { id: 'quotes', label: 'Quotes', summary: 'What someone said, with their name.', Body: dynamic(() => import('./sections/components/Quotes'), { loading: SectionLoading }) },
  { id: 'segmented', label: 'Segmented', summary: 'One choice out of a few, all of them visible.', Body: dynamic(() => import('./sections/components/SegmentedDemo'), { loading: SectionLoading }) },
  { id: 'selects', label: 'Selects', summary: 'One choice out of many, in a menu.', Body: dynamic(() => import('./sections/components/Selects'), { loading: SectionLoading }) },
  { id: 'skeletons', label: 'Skeletons', summary: 'The space something will take once it has loaded.', Body: dynamic(() => import('./sections/components/Skeletons'), { loading: SectionLoading }) },
  { id: 'slider', label: 'Slider', summary: 'A value between two ends.', Body: dynamic(() => import('./sections/components/Sliders'), { loading: SectionLoading }) },
  { id: 'tabs', label: 'Tabs', summary: 'Views that share one place on the page.', Body: dynamic(() => import('./sections/components/TabsDemo'), { loading: SectionLoading }) },
  { id: 'text', label: 'Text and headings', summary: 'The two components that set type by its role.', Body: dynamic(() => import('./sections/components/TextVariants'), { loading: SectionLoading }) },
  { id: 'toggles', label: 'Toggles', summary: 'A setting that is on or off.', Body: dynamic(() => import('./sections/components/Toggles'), { loading: SectionLoading }) },
  { id: 'tooltips', label: 'Tooltips', summary: 'A few words about the control being pointed at.', Body: dynamic(() => import('./sections/components/Tooltips'), { loading: SectionLoading }) },
];

const componentRegistry: DesignEntry[] = [
  { id: 'primitives', label: 'Primitives', summary: 'Text, buttons, form controls and other single elements.', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.Primitives), { loading: SectionLoading }) },
  { id: 'composite', label: 'Composite', summary: 'Components built from several primitives.', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.Composite), { loading: SectionLoading }) },
  { id: 'section', label: 'Section level', summary: 'Whole parts of a page.', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.SectionLevel), { loading: SectionLoading }) },
  { id: 'layout', label: 'Layout', summary: 'What every page stands in: navigation, footer and providers.', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.LayoutProviders), { loading: SectionLoading }) },
  { id: 'a11y', label: 'Accessibility', summary: 'Components that exist for keyboards and screen readers.', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.Accessibility), { loading: SectionLoading }) },
];

const governance: DesignEntry[] = [
  { id: 'conventions', label: 'Conventions', summary: 'The rules of the look and of the code.', Body: dynamic(() => import('./sections/governance/Conventions'), { loading: SectionLoading }) },
  { id: 'contributing', label: 'Contributing', summary: 'How to change a token or add a component.', Body: dynamic(() => import('./sections/governance/Contributing'), { loading: SectionLoading }) },
  { id: 'lint-rules', label: 'Lint rules', summary: 'The four rules that fail a check.', Body: dynamic(() => import('./sections/governance/LintRules'), { loading: SectionLoading }) },
];

export const designGroups: DesignGroup[] = [
  { title: 'Foundations', entries: foundations },
  { title: 'Components', entries: components },
  { title: 'Component reference', entries: componentRegistry },
  { title: 'Governance', entries: governance },
];

const entries = designGroups.flatMap((group) => group.entries);

/** The section with this id. Pages of their own are not sections. */
export const findSection = (id: string | null) => entries.find((entry) => entry.id === id && entry.Body);

export const pageHref = (entry: DesignEntry) => entry.href ?? `/design?s=${entry.id}`;
