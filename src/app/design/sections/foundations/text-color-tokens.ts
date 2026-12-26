/** Every text colour with the background it is meant for. */
export const textColorTokens: {
  token: string;
  label: string;
  tailwind: string;
  description: string;
  bgToken: string;
  bgLabel: string;
  /** The background is see-through and made to lie on a picture. */
  onPicture?: boolean;
  sample: string;
}[] = [
  {
    token: '--foreground',
    label: 'Foreground',
    tailwind: 'text-foreground',
    description: 'Primary body / paragraph text. Theme-resolved main text colour.',
    bgToken: '--background',
    bgLabel: 'page bg',
    sample: 'The quick brown fox jumps over the lazy dog.',
  },
  {
    token: '--muted-foreground',
    label: 'Muted Foreground',
    tailwind: 'text-muted-foreground',
    description: 'Secondary / supplemental text. Labels, captions, helper strings.',
    bgToken: '--background',
    bgLabel: 'page bg',
    sample: 'Secondary text — labels, captions, helper copy.',
  },
  {
    token: '--accent-text',
    label: 'Accent Text',
    tailwind: 'text-accent',
    description: 'Accent/interactive inline text. Resolves to the primary scale.',
    bgToken: '--background',
    bgLabel: 'page bg',
    sample: 'Accent label or interactive text link.',
  },
  {
    token: '--accent-text-2',
    label: 'Accent Text 2',
    tailwind: 'text-accent-2',
    description: 'Second accent tone — used for secondary interactive labels.',
    bgToken: '--background',
    bgLabel: 'page bg',
    sample: 'Second accent — sub-labels and variant text.',
  },
  {
    token: '--text-subtle',
    label: 'Text Subtle',
    tailwind: 'text-ds-text-subtle',
    description: 'Decorative low-emphasis text. Intentionally below WCAG AA — do NOT use for essential content.',
    bgToken: '--background',
    bgLabel: 'page bg',
    sample: 'Decorative hint · timestamp · overline divider',
  },
  {
    token: '--dropdown-text',
    label: 'Dropdown Text',
    tailwind: 'text-dropdown-text',
    description: 'Text inside overlay panels (dropdowns, menus, popovers).',
    bgToken: '--dropdown-bg',
    bgLabel: 'dropdown bg',
    sample: 'Menu item · Dropdown option · Popover content',
  },
  {
    token: '--text-on-primary',
    label: 'Text on Primary',
    tailwind: 'text-on-primary',
    description: 'Text placed ON a primary-coloured fill (filled buttons, accent badges).',
    bgToken: '--btn-primary-bg',
    bgLabel: 'primary btn bg',
    sample: 'Save changes  ·  Confirm  ·  Get started',
  },
  {
    token: '--text-on-dark',
    label: 'Text on Dark',
    tailwind: 'text-on-dark',
    description: 'Text placed ON a dark or gradient surface (gradient buttons, image overlays, social icons).',
    bgToken: '--gradient-start',
    bgLabel: 'gradient bg',
    sample: 'Subscribe  ·  On image  ·  Glass badge',
  },
  {
    token: '--badge-glass-text',
    label: 'Badge Glass Text',
    tailwind: 'text-[var(--badge-glass-text)]',
    description: 'Text inside frosted-glass badges placed on dark images or overlays. References --text-on-dark.',
    bgToken: '--badge-glass-bg',
    bgLabel: 'glass badge bg',
    onPicture: true,
    sample: 'Design  ·  On Image  ·  Category',
  },
  {
    token: '--badge-accent-text',
    label: 'Badge Accent Text',
    tailwind: 'text-[var(--badge-accent-text)]',
    description: 'Text inside solid accent badges. References --text-on-primary.',
    bgToken: '--badge-accent-bg',
    bgLabel: 'accent badge bg',
    sample: 'Case Study  ·  Featured  ·  New',
  },
  {
    token: '--btn-overlay-text',
    label: 'Button Overlay Text',
    tailwind: 'text-[var(--btn-overlay-text)]',
    description: 'Text inside dark-frosted overlay buttons placed on images. References --text-on-dark.',
    bgToken: '--btn-overlay-bg',
    bgLabel: 'overlay btn bg',
    onPicture: true,
    sample: 'Bookmark  ·  Share  ·  Watch',
  },
];
