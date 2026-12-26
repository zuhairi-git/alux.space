/** The steps of every tonal palette in tokens.css, section 1b. */
export const TONES = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100] as const;

export const tonalRoles: { name: string; label: string; description: string }[] = [
  { name: 'primary', label: 'Primary', description: 'Follows the theme — indigo in light, emerald in dark, violet in colorful' },
  { name: 'secondary', label: 'Secondary', description: 'Muted violet-grey — supporting / secondary actions' },
  { name: 'tertiary', label: 'Tertiary', description: 'Rose-pink — complementary accent role' },
  { name: 'error', label: 'Error', description: 'Red spectrum — danger, destructive, error states' },
  { name: 'neutral', label: 'Neutral', description: 'Warm-grey — backgrounds, borders, surfaces' },
];
