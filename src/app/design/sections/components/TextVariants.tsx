import React from 'react';
import Text, { type TextVariant } from '@/components/ui/Text';
import UsageCode from '../../shared/UsageCode';

const VARIANTS: { variant: TextVariant; sample: string }[] = [
  { variant: 'hero', sample: 'Hero Display Heading' },
  { variant: 'h1', sample: 'Heading 1 — Page Title' },
  { variant: 'h2', sample: 'Heading 2 — Section Title' },
  { variant: 'h3', sample: 'Heading 3 — Sub-section' },
  { variant: 'h4', sample: 'Heading 4 — Card Title' },
  { variant: 'body', sample: 'Body text — the main reading size used for paragraphs and content.' },
  { variant: 'body-sm', sample: 'Body small — slightly reduced for dense layouts and captions.' },
  { variant: 'caption', sample: 'Caption text — muted supplemental information.' },
  { variant: 'label', sample: 'Label / Form Field' },
  { variant: 'overline', sample: 'Overline Category Tag' },
];

/** These two would each be a second page title, so the samples are shown as paragraphs. */
const PAGE_TITLES: TextVariant[] = ['hero', 'h1'];

export default function TextSection() {
  return (
    <div className="space-y-6">
      <p className="type-ui-body text-muted-foreground">
        The original ten variants of the <code className="type-ui-meta font-mono">Text</code> component. Each renders the
        semantic HTML tag for its scale by default; hero and h1 are shown here as paragraphs, because this page already
        has its title.
      </p>
      <div className="space-y-4">
        {VARIANTS.map(({ variant, sample }) => (
          <div key={variant} className="flex items-baseline gap-4">
            <span className="w-20 shrink-0 text-end type-ui-meta font-mono text-muted-foreground">{variant}</span>
            <div className="flex-1 min-w-0">
              <Text variant={variant} as={PAGE_TITLES.includes(variant) ? 'p' : undefined}>
                {sample}
              </Text>
            </div>
          </div>
        ))}
      </div>

      <UsageCode
        title="Usage"
        code={`import { Text } from '@/design-system';

<Text variant="h2">Section Title</Text>
<Text variant="body">Paragraph content here.</Text>
<Text variant="overline">Category</Text>
<Text variant="label" as="span">A label that is not tied to a field</Text>`}
      />
    </div>
  );
}
