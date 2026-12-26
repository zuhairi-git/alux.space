/**
 * The design system's public API: the shared components and the motion values
 * for JS. The CSS custom properties come from tokens.css, through globals.css.
 *
 * Look at /design before adding a component here.
 */

export { durationSeconds, easing, transition } from './tokens';

export {
  componentRegistry,
  getByCategory,
} from './components';

export type { ComponentEntry, ComponentProp } from './components';

// ── Actions & Inputs ──────────────────────────────────────────────────────
export { default as Button, ButtonIcon }   from '@/components/ui/Button';
export { getButtonClassName }              from '@/components/ui/button-classes';
export type { ButtonIconProps, ButtonProps, ButtonSize, ButtonVariant } from '@/components/ui/Button';
export { default as Input }    from '@/components/ui/Input';
export { default as Select }   from '@/components/ui/Select';
export { default as Toggle }   from '@/components/ui/Toggle';
export type { SelectOption }   from '@/components/ui/Select';
export { default as Slider }   from '@/components/ui/Slider';
export { default as Segmented } from '@/components/ui/Segmented';
export type { SegmentedOption } from '@/components/ui/Segmented';

// ── Overlays ──────────────────────────────────────────────────────────────
export { default as Modal }    from '@/components/ui/Modal';
export { default as Tooltip }  from '@/components/ui/Tooltip';

// ── Feedback & Status ─────────────────────────────────────────────────────
export { default as Alert }       from '@/components/ui/Alert';
export { default as Badge }       from '@/components/ui/Badge';
export { default as Skeleton }    from '@/components/ui/Skeleton';
export { default as Progress }    from '@/components/ui/Progress';
export { default as TranslationBadge } from '@/components/ui/TranslationBadge';

// ── Navigation ────────────────────────────────────────────────────────────
export { default as Tabs }        from '@/components/ui/Tabs';
export type { TabItem }           from '@/components/ui/Tabs';
export { default as Breadcrumb }  from '@/components/ui/Breadcrumb';
export type { BreadcrumbItem }    from '@/components/ui/Breadcrumb';

// ── Layout & Dividers ─────────────────────────────────────────────────────
export { default as Divider }     from '@/components/ui/Divider';

// ── Media & Identity ──────────────────────────────────────────────────────
export { default as Avatar }         from '@/components/ui/Avatar';
export { default as BrandLoader }    from '@/components/ui/BrandLoader';
export { default as Icon } from '@/components/ui/Icon';
export type {
  IconProps,
  IconPurpose,
  IconSize,
  IconTone,
  IconVariant,
} from '@/components/ui/Icon';

// ── Accessibility ─────────────────────────────────────────────────────────
export { default as FocusTrap }   from '@/components/ui/FocusTrap';
export { LiveRegion } from '@/components/ui/LiveRegion';
export { default as SkipLinks }   from '@/components/ui/SkipLinks';
export { default as BackToTop }   from '@/components/ui/BackToTop';

// ── Typography & Content ──────────────────────────────────────────────────
export { default as Text }           from '@/components/ui/Text';
export type { TextVariant, TextTone, TextMeasure, TextProps } from '@/components/ui/Text';
export { default as Heading }        from '@/components/ui/Heading';
export type { HeadingLevel, HeadingSize, HeadingProps } from '@/components/ui/Heading';
export { default as Prose }          from '@/components/ui/Prose';
export type { ProseProps }           from '@/components/ui/Prose';
export { default as Mark }           from '@/components/ui/Mark';
export { marked, stripMarks }        from '@/utils/marked';
export { default as QuoteBlock }     from '@/components/ui/QuoteBlock';
export { default as ChapterDivider } from '@/components/ui/ChapterDivider';

// ── Ruled blocks ──────────────────────────────────────────────────────────
//   Card         a block under a rule; elevation matters in the other worlds
//   SurfaceCard  a Card with the standard space inside
//   CardContent  title, date and place, then the text
export { default as Card } from '@/components/ui/Card';
export type { CardElevation } from '@/components/ui/Card';
export { SurfaceCard, CardContent } from '@/components/ui/cards';
