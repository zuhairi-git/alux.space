import React from 'react';
import Icon from '@/components/ui/Icon';

const STEPS = [
  {
    title: 'Adding a Token',
    icon: 'add_circle',
    items: [
      'Define the CSS custom property in tokens.css under the correct category',
      'Add theme overrides in .theme-light, .theme-dark, .theme-colorful if needed',
      'Mirror in tokens.ts for programmatic access',
      'Extend tailwind.config.js if it needs utility classes',
      'Add a swatch to the design system showcase page',
    ],
  },
  {
    title: 'Adding a Component',
    icon: 'widgets',
    items: [
      'Create the file under src/components/ (use tokens, not hardcoded values)',
      'Register in components.ts with props, tokens, a11y, and variants',
      'Add a live demo in src/app/design/sections/components/',
      'Add a section for it in src/app/design/registry.ts — the sidebar and the overview both read that list',
    ],
  },
  {
    title: 'Adding a Demo Page',
    icon: 'web',
    items: [
      'Create src/app/design/<slug>/page.tsx',
      'Add an entry with its address to src/app/design/registry.ts',
      'The page inherits the sidebar layout automatically',
    ],
  },
];

export default function ContributingSection() {
  return (
    <div className="space-y-4">
      {STEPS.map((step) => (
        <div key={step.title} className="theme-card-flex p-5 rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <Icon name={step.icon} size="md" className="text-primary" />
            <h2 className="type-ui-body font-semibold">{step.title}</h2>
          </div>
          <ol className="list-decimal list-inside space-y-1 type-ui-body text-muted-foreground">
            {step.items.map((item, i) => <li key={i}>{item}</li>)}
          </ol>
        </div>
      ))}
    </div>
  );
}
