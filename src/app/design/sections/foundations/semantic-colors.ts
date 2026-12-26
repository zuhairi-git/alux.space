export interface ColorGroup {
  group: string;
  tokens: { name: string; label: string; description?: string }[];
}

/** Tokens that change with the theme. Use these first. */
export const semanticColorGroups: ColorGroup[] = [
  {
    group: 'Surface & Text',
    tokens: [
      { name: '--background',        label: 'Background' },
      { name: '--foreground',        label: 'Foreground' },
      { name: '--surface-1',         label: 'Surface 1 (Panel)', description: 'Tier-1 quiet card & panel container across Paper, Obsidian, and Cosmic.' },
      { name: '--surface-2',         label: 'Surface 2 (Elevated)', description: 'Tier-2 nested chip, KPI, and control surface.' },
      { name: '--surface-floating',  label: 'Surface Floating', description: 'Tier-3 translucent glass capsule & omnibar elevation.' },
      { name: '--muted-foreground',  label: 'Muted Text' },
      { name: '--accent-text',       label: 'Accent Text' },
      { name: '--accent-text-2',     label: 'Accent Text 2' },
      { name: '--text-on-cosmic',    label: 'Text On Cosmic', description: 'Accessible foreground for the cosmic gradient button and surface.' },
      { name: '--card-from-bg',      label: 'Card From' },
      { name: '--card-to-bg',        label: 'Card To' },
      { name: '--section-alt',      label: 'Section Alt' },
      { name: '--section-alt-2',    label: 'Section Alt 2' },
    ],
  },
  {
    group: 'Primary Scale  (--primary-50 — --primary-950)  light=indigo · dark=emerald · colorful=violet',
    tokens: [
      { name: '--primary-50',  label: '50',  description: 'palest tint' },
      { name: '--primary-100', label: '100' },
      { name: '--primary-200', label: '200' },
      { name: '--primary-300', label: '300' },
      { name: '--primary-400', label: '400', description: 'dark/colorful interactive' },
      { name: '--primary-500', label: '500' },
      { name: '--primary-600', label: '600', description: 'light interactive' },
      { name: '--primary-700', label: '700', description: 'light hover' },
      { name: '--primary-800', label: '800' },
      { name: '--primary-900', label: '900' },
      { name: '--primary-950', label: '950', description: 'deepest' },
    ],
  },
  {
    group: 'Gradient',
    tokens: [
      { name: '--gradient-start', label: 'Start' },
      { name: '--gradient-mid',   label: 'Mid' },
      { name: '--gradient-end',   label: 'End' },
      { name: '--gradient-cosmic', label: 'Cosmic', description: 'Theme-aware premium gradient — indigo/violet (light), emerald depths (dark), aurora sweep (colorful).' },
    ],
  },
  {
    group: 'Borders & Shadows',
    tokens: [
      { name: '--card-border',         label: 'Card Border' },
      { name: '--card-border-hover',   label: 'Card Border Hover' },
      { name: '--card-shadow-color',   label: 'Card Shadow' },
    ],
  },
  {
    group: 'Navigation',
    tokens: [
      { name: '--nav-bg',     label: 'Nav Bg' },
      { name: '--nav-border', label: 'Nav Border' },
    ],
  },
  {
    group: 'Buttons',
    tokens: [
      { name: '--btn-primary-bg',    label: 'Primary Bg' },
      { name: '--btn-primary-hover', label: 'Primary Hover' },
    ],
  },
  {
    group: 'Overlay & Badge',
    tokens: [
      { name: '--dropdown-bg',       label: 'Dropdown Bg' },
      { name: '--dropdown-border',   label: 'Dropdown Border' },
      { name: '--badge-overlay-bg',  label: 'Badge Overlay' },
      { name: '--badge-accent-bg',   label: 'Badge Accent' },
      { name: '--badge-glass-bg',    label: 'Badge Glass' },
    ],
  },
];
