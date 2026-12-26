import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { sections, type SectionId } from './sections';
import SectionLoading from './shared/SectionLoading';

export { groups, pageHref, type DesignEntry } from './sections';

/**
 * What each section shows. It is fetched when the section is opened.
 * next/dynamic needs its options written out at every call.
 */
const bodies: Record<SectionId, ComponentType> = {
  worlds: dynamic(() => import('./sections/foundations/Worlds'), { loading: SectionLoading }),
  colors: dynamic(() => import('./sections/foundations/Colors'), { loading: SectionLoading }),
  type: dynamic(() => import('./sections/foundations/TypeScale'), { loading: SectionLoading }),
  space: dynamic(() => import('./sections/foundations/Space'), { loading: SectionLoading }),
  openings: dynamic(() => import('./sections/foundations/Openings'), { loading: SectionLoading }),
  spacing: dynamic(() => import('./sections/foundations/Spacing'), { loading: SectionLoading }),
  motion: dynamic(() => import('./sections/foundations/Motion'), { loading: SectionLoading }),
  writing: dynamic(() => import('./sections/foundations/Writing'), { loading: SectionLoading }),

  alerts: dynamic(() => import('./sections/components/Alerts'), { loading: SectionLoading }),
  avatars: dynamic(() => import('./sections/components/Avatars'), { loading: SectionLoading }),
  badges: dynamic(() => import('./sections/components/Badges'), { loading: SectionLoading }),
  breadcrumbs: dynamic(() => import('./sections/components/Breadcrumbs'), { loading: SectionLoading }),
  buttons: dynamic(() => import('./sections/components/Buttons'), { loading: SectionLoading }),
  'chapter-divider': dynamic(() => import('./sections/components/ChapterDividers'), { loading: SectionLoading }),
  'code-snippet': dynamic(() => import('./sections/components/CodeSnippets'), { loading: SectionLoading }),
  dividers: dynamic(() => import('./sections/components/Dividers'), { loading: SectionLoading }),
  groups: dynamic(() => import('./sections/components/Groups'), { loading: SectionLoading }),
  icons: dynamic(() => import('./sections/components/Icons'), { loading: SectionLoading }),
  inputs: dynamic(() => import('./sections/components/Inputs'), { loading: SectionLoading }),
  links: dynamic(() => import('./sections/components/Links'), { loading: SectionLoading }),
  logo: dynamic(() => import('./sections/components/Logo'), { loading: SectionLoading }),
  modals: dynamic(() => import('./sections/components/Modals'), { loading: SectionLoading }),
  progress: dynamic(() => import('./sections/components/ProgressDemo'), { loading: SectionLoading }),
  quotes: dynamic(() => import('./sections/components/Quotes'), { loading: SectionLoading }),
  segmented: dynamic(() => import('./sections/components/SegmentedDemo'), { loading: SectionLoading }),
  selects: dynamic(() => import('./sections/components/Selects'), { loading: SectionLoading }),
  skeletons: dynamic(() => import('./sections/components/Skeletons'), { loading: SectionLoading }),
  slider: dynamic(() => import('./sections/components/Sliders'), { loading: SectionLoading }),
  tabs: dynamic(() => import('./sections/components/TabsDemo'), { loading: SectionLoading }),
  text: dynamic(() => import('./sections/components/TextVariants'), { loading: SectionLoading }),
  toggles: dynamic(() => import('./sections/components/Toggles'), { loading: SectionLoading }),
  tooltips: dynamic(() => import('./sections/components/Tooltips'), { loading: SectionLoading }),

  reference: dynamic(() => import('./sections/governance/Reference'), { loading: SectionLoading }),
  conventions: dynamic(() => import('./sections/governance/Conventions'), { loading: SectionLoading }),
  contributing: dynamic(() => import('./sections/governance/Contributing'), { loading: SectionLoading }),
  'lint-rules': dynamic(() => import('./sections/governance/LintRules'), { loading: SectionLoading }),
};

/** A section with what it shows. */
export const findSection = (id: string) => {
  const entry = sections.find((section) => section.id === id);
  return entry && { ...entry, Body: bodies[entry.id as SectionId] };
};
