export const ICON_GROUPS = [
  {
    label: 'Navigation',
    icons: ['home', 'menu', 'close', 'arrow_back', 'arrow_forward', 'arrow_upward', 'expand_more', 'expand_less', 'chevron_right'],
  },
  {
    label: 'Actions',
    icons: ['search', 'settings', 'edit', 'delete_sweep', 'download', 'upload', 'share', 'link', 'add_circle'],
  },
  {
    label: 'Content',
    icons: ['article', 'description', 'folder', 'code', 'language', 'lightbulb', 'format_quote', 'bookmark'],
  },
  {
    label: 'Status',
    icons: ['check_circle', 'error', 'info', 'visibility', 'schedule', 'star', 'verified'],
  },
  {
    label: 'People & Social',
    icons: ['person', 'groups', 'account_circle', 'forum', 'chat', 'notifications_active', 'handshake'],
  },
  {
    label: 'Design & Dev',
    icons: ['palette', 'design_services', 'animation', 'dark_mode', 'light_mode', 'devices', 'smart_toy', 'rocket_launch'],
  },
];

export const ICON_RULES = [
  { title: 'Sizing', text: 'Use size tokens so Font Awesome glyphs keep the correct optical size at each scale.' },
  { title: 'Surface Ratio', text: 'Use IconSurface when the icon sits inside a chip, card badge, CTA bubble, or stat tile.' },
  { title: 'Theme Tones', text: 'Primary and accent tones resolve through the active theme, not hard-coded colors.' },
  { title: 'Accessibility', text: 'Decorative icons stay aria-hidden by default; standalone icons can expose a label.' },
];

export const ICON_SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'display'] as const;
export const SURFACE_SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
export const ICON_TONES = ['default', 'muted', 'primary', 'accent', 'inverse'] as const;
export const SURFACE_TONES = ['neutral', 'primary', 'accent', 'inverse'] as const;

export const THEME_ICONS = [
  { themeKey: 'light', label: 'Light', icon: 'light_mode' },
  { themeKey: 'dark', label: 'Dark', icon: 'dark_mode' },
  { themeKey: 'colorful', label: 'Colorful', icon: 'palette' },
] as const;
