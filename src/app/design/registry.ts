import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import SectionLoading from './shared/SectionLoading';

/**
 * Every entry of the design showcase, in the order it is listed. The sidebar,
 * the overview and the section view all read this file.
 *
 * Body opens at /design?s=<id> and is fetched when it is opened. href is a page
 * of its own; an entry with both keeps its section and links to the page from
 * the sidebar.
 */
export interface DesignEntry {
  id: string;
  /** The name in the sidebar and the overview. */
  label: string;
  /** The page title, when it differs from the label. */
  title?: string;
  icon: string;
  Body?: ComponentType;
  href?: string;
  /** Offers to show the section on a photograph. */
  onPicture?: boolean;
}

export interface DesignGroup {
  title: string;
  entries: DesignEntry[];
}

/* next/dynamic needs its options written out at every call. */

const foundations: DesignEntry[] = [
  { id: 'backgrounds', label: 'Backgrounds', icon: 'wallpaper', Body: dynamic(() => import('./sections/foundations/Backgrounds'), { loading: SectionLoading }) },
  { id: 'colors', label: 'Colors', title: 'Color Tokens', icon: 'palette', onPicture: true, Body: dynamic(() => import('./sections/foundations/Colors'), { loading: SectionLoading }) },
  { id: 'text-colors', label: 'Text Colors', icon: 'format_color_text', Body: dynamic(() => import('./sections/foundations/TextColors'), { loading: SectionLoading }) },
  { id: 'tonal-palettes', label: 'Tonal Palettes', title: 'Tonal Palettes (Figma)', icon: 'color_lens', Body: dynamic(() => import('./sections/foundations/TonalPalettes'), { loading: SectionLoading }) },
  { id: 'gradients', label: 'Gradients', icon: 'gradient', onPicture: true, Body: dynamic(() => import('./sections/foundations/Gradients'), { loading: SectionLoading }) },
  { id: 'motion', label: 'Motion', title: 'Motion & Easing', icon: 'animation', Body: dynamic(() => import('./sections/foundations/Motion'), { loading: SectionLoading }) },
  { id: 'radius', label: 'Radius', title: 'Border Radius', icon: 'rounded_corner', Body: dynamic(() => import('./sections/foundations/Radius'), { loading: SectionLoading }) },
  { id: 'shadows', label: 'Shadows', title: 'Shadows & Elevation', icon: 'layers', Body: dynamic(() => import('./sections/foundations/Shadows'), { loading: SectionLoading }) },
  { id: 'spacing', label: 'Spacing', title: 'Spacing Scale', icon: 'space_bar', Body: dynamic(() => import('./sections/foundations/Spacing'), { loading: SectionLoading }) },
  { id: 'typography', label: 'Typography', title: 'Typography Scale', icon: 'text_fields', href: '/design/typography', Body: dynamic(() => import('./sections/foundations/Typography'), { loading: SectionLoading }) },
];

const components: DesignEntry[] = [
  { id: 'alerts', label: 'Alerts', icon: 'notification_important', Body: dynamic(() => import('./sections/components/Alerts'), { loading: SectionLoading }) },
  { id: 'animations', label: 'Animations', title: 'AnimatedSection', icon: 'motion_photos_auto', Body: dynamic(() => import('./sections/components/Animations'), { loading: SectionLoading }) },
  { id: 'avatars', label: 'Avatars', icon: 'account_circle', onPicture: true, Body: dynamic(() => import('./sections/components/Avatars'), { loading: SectionLoading }) },
  { id: 'badges', label: 'Badges', icon: 'label', onPicture: true, Body: dynamic(() => import('./sections/components/Badges'), { loading: SectionLoading }) },
  { id: 'breadcrumbs', label: 'Breadcrumbs', icon: 'more_horiz', Body: dynamic(() => import('./sections/components/Breadcrumbs'), { loading: SectionLoading }) },
  { id: 'buttons', label: 'Buttons', icon: 'smart_button', onPicture: true, Body: dynamic(() => import('./sections/components/Buttons'), { loading: SectionLoading }) },
  { id: 'case-study-kit', label: 'Case-Study Kit', icon: 'menu_book', href: '/design/case-study-kit' },
  { id: 'chapter-divider', label: 'Chapter Divider', icon: 'format_list_numbered', Body: dynamic(() => import('./sections/components/ChapterDividers'), { loading: SectionLoading }) },
  { id: 'code-snippet', label: 'Code Snippet', icon: 'code', Body: dynamic(() => import('./sections/components/CodeSnippets'), { loading: SectionLoading }) },
  { id: 'double-diamond', label: 'Double Diamond', icon: 'diamond', Body: dynamic(() => import('./sections/components/DoubleDiamond'), { loading: SectionLoading }) },
  { id: 'dividers', label: 'Dividers', icon: 'horizontal_rule', Body: dynamic(() => import('./sections/components/Dividers'), { loading: SectionLoading }) },
  { id: 'icons', label: 'Icons', title: 'Icons (Font Awesome)', icon: 'emoji_symbols', onPicture: true, Body: dynamic(() => import('./sections/components/Icons'), { loading: SectionLoading }) },
  { id: 'inputs', label: 'Inputs', icon: 'text_fields', Body: dynamic(() => import('./sections/components/Inputs'), { loading: SectionLoading }) },
  { id: 'logo', label: 'Logo', icon: 'branding_watermark', Body: dynamic(() => import('./sections/components/Logo'), { loading: SectionLoading }) },
  { id: 'modals', label: 'Modals', icon: 'open_in_new', Body: dynamic(() => import('./sections/components/Modals'), { loading: SectionLoading }) },
  { id: 'progress', label: 'Progress', icon: 'donut_large', Body: dynamic(() => import('./sections/components/ProgressDemo'), { loading: SectionLoading }) },
  { id: 'quotes', label: 'Quotes', title: 'QuoteBlock Variants', icon: 'format_quote', Body: dynamic(() => import('./sections/components/Quotes'), { loading: SectionLoading }) },
  { id: 'testimonials', label: 'Testimonials', title: 'Testimonial Carousel', icon: 'chat_bubble', Body: dynamic(() => import('./sections/components/Testimonials'), { loading: SectionLoading }) },
  { id: 'segmented', label: 'Segmented', icon: 'swap_horiz', Body: dynamic(() => import('./sections/components/SegmentedDemo'), { loading: SectionLoading }) },
  { id: 'selects', label: 'Selects', icon: 'arrow_drop_down_circle', Body: dynamic(() => import('./sections/components/Selects'), { loading: SectionLoading }) },
  { id: 'skeletons', label: 'Skeletons', icon: 'hourglass_empty', Body: dynamic(() => import('./sections/components/Skeletons'), { loading: SectionLoading }) },
  { id: 'slider', label: 'Slider', icon: 'tune', Body: dynamic(() => import('./sections/components/Sliders'), { loading: SectionLoading }) },
  { id: 'tabs', label: 'Tabs', icon: 'tab', Body: dynamic(() => import('./sections/components/TabsDemo'), { loading: SectionLoading }) },
  { id: 'text', label: 'Text', title: 'Text Component', icon: 'title', Body: dynamic(() => import('./sections/components/TextVariants'), { loading: SectionLoading }) },
  { id: 'toggles', label: 'Toggles', icon: 'toggle_on', Body: dynamic(() => import('./sections/components/Toggles'), { loading: SectionLoading }) },
  { id: 'tooltips', label: 'Tooltips', icon: 'info', Body: dynamic(() => import('./sections/components/Tooltips'), { loading: SectionLoading }) },
];

const cards: DesignEntry[] = [
  { id: 'cards-content', label: 'Content', title: 'Cards — Content', icon: 'apps', Body: dynamic(() => import('./sections/cards/Content'), { loading: SectionLoading }) },
  { id: 'cards-media', label: 'Media', title: 'Cards — Media', icon: 'perm_media', Body: dynamic(() => import('./sections/cards/Media'), { loading: SectionLoading }) },
  { id: 'cards-surface', label: 'Surface', title: 'Cards — Surface', icon: 'dashboard', Body: dynamic(() => import('./sections/cards/Surface'), { loading: SectionLoading }) },
  { id: 'cards-timeline', label: 'Timeline', title: 'Cards — Timeline', icon: 'view_timeline', Body: dynamic(() => import('./sections/cards/Timeline'), { loading: SectionLoading }) },
  { id: 'media-cards', label: 'Media Cards Page', icon: 'image', href: '/design/media-cards' },
  { id: 'timeline-cards', label: 'Timeline Cards Page', icon: 'event', href: '/design/timeline-cards' },
];

const componentRegistry: DesignEntry[] = [
  { id: 'a11y', label: 'Accessibility', icon: 'accessibility_new', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.Accessibility), { loading: SectionLoading }) },
  { id: 'composite', label: 'Composite', title: 'Composite Components', icon: 'view_module', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.Composite), { loading: SectionLoading }) },
  { id: 'layout', label: 'Layout', title: 'Layout & Providers', icon: 'grid_view', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.LayoutProviders), { loading: SectionLoading }) },
  { id: 'primitives', label: 'Primitives', icon: 'widgets', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.Primitives), { loading: SectionLoading }) },
  { id: 'section', label: 'Section-Level', icon: 'view_agenda', Body: dynamic(() => import('./sections/registry/ComponentRegistry').then((m) => m.SectionLevel), { loading: SectionLoading }) },
];

const governance: DesignEntry[] = [
  { id: 'contributing', label: 'Contributing', icon: 'handshake', Body: dynamic(() => import('./sections/governance/Contributing'), { loading: SectionLoading }) },
  { id: 'conventions', label: 'Conventions', icon: 'gavel', Body: dynamic(() => import('./sections/governance/Conventions'), { loading: SectionLoading }) },
  { id: 'lint-rules', label: 'Lint Rules', icon: 'rule', Body: dynamic(() => import('./sections/governance/LintRules'), { loading: SectionLoading }) },
];

export const designGroups: DesignGroup[] = [
  { title: 'Foundations', entries: foundations },
  { title: 'Components', entries: components },
  { title: 'Cards', entries: cards },
  { title: 'Component Registry', entries: componentRegistry },
  { title: 'Governance', entries: governance },
];

const entries = designGroups.flatMap((group) => group.entries);

/** The section with this id. Pages of their own are not sections. */
export const findSection = (id: string | null) => entries.find((entry) => entry.id === id && entry.Body);

export const sectionHref = (id: string) => `/design?s=${id}`;

/** An entry's own page if it has one, otherwise its section. */
export const pageHref = (entry: DesignEntry) => entry.href ?? sectionHref(entry.id);
