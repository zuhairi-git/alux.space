module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/**/*.html",
  ],
  theme: {
    extend: {
      // Custom CSS variables integration
      colors: {
        // The highlighter and the ink that goes on it; the neutral fill; quiet text.
        mark: 'var(--mark)',
        'mark-ink': 'var(--mark-ink)',
        fill: 'var(--fill)',
        quiet: 'var(--muted-foreground)',
        // The accent: ink in the default world, a colour in the others.
        primary: 'var(--primary)',
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },

      // Breakpoint tiers (REDESIGN_STRATEGY.md §4.1):
      //   compact  < 640         base styles
      //   medium   640 – 1023    sm, md
      //   expanded 1024 – 1439   lg, xl
      //   wide     >= 1440       2xl
      // Tailwind's 2xl is 1536 by default; the wide tier starts at 1440.
      screens: {
        '2xl': '1440px',
      },
      
      // Typography
      fontFamily: {
        // Roles. `font-heading` / `font-body` / `font-reading` switch to the
        // Arabic face under :lang(ar); see src/design-system/tokens.css §3.
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        reading: ['var(--font-reading)'],
        // Specific faces, for the rare case a role is wrong.
        display: ['var(--font-display)'],
        text: ['var(--font-text)'],
        arabic: ['var(--font-arabic)'],
      },
      
      // Shape. Tailwind's own steps read the tokens, so a world decides what
      // `rounded-xl` or `shadow-lg` means: in the default world, nothing.
      borderRadius: {
        DEFAULT: 'var(--radius-xs)',
        xs: 'var(--radius-xs)',
        '4xl': 'var(--radius-4xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        DEFAULT: 'var(--shadow-sm)',
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
      },
    },
  },

  plugins: [require('@tailwindcss/typography')],
};
