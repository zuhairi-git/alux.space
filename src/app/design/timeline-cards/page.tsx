'use client';

import React from 'react';
import CodeSnippet from '@/components/CodeSnippet';
import Badge from '@/components/ui/Badge';
import Heading from '@/components/ui/Heading';
import Icon from '@/components/ui/Icon';
import TimelineCard from '@/components/ui/cards/TimelineCard';
import { useTheme } from '@/context/ThemeContext';

const SAMPLE = {
  iconName: 'rocket_launch',
  title: 'Product Designer | Product Owner',
  date: '2023 – Present',
  location: 'Webropol, Helsinki, Finland',
  description: 'Product vision, specifying features, prototyping, and handing off design system to developers.',
};

const CODE = `<TimelineCard
  theme="light" // Options: 'light', 'dark', 'colorful'
  iconName="${SAMPLE.iconName}" // Material Symbol name
  title="${SAMPLE.title}"
  date="${SAMPLE.date}"
  location="${SAMPLE.location}"
  description="${SAMPLE.description}"
/>`;

export default function TimelineCardsPage() {
  const { theme } = useTheme();
  return (
    <div className="space-y-10">
      <div>
        <Badge variant="default" className="mb-4">
          <Icon name="rocket_launch" size="xs" /> Timeline Cards
        </Badge>
        <Heading level={1} size="h3" className="font-bold mb-2">
          Timeline Cards
        </Heading>
        <p className="type-ui-body text-muted-foreground max-w-3xl">
          Cards designed for showing professional experience, career timelines, or event histories. The card adapts to the
          active theme.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TimelineCard theme={theme} {...SAMPLE} />
      </div>

      <div>
        <h2 className="type-ui-heading mb-4">Code Example</h2>
        <CodeSnippet code={CODE} language="jsx" />
      </div>
    </div>
  );
}
