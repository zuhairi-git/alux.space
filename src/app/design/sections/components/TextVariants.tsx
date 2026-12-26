import React from 'react';
import Link from 'next/link';
import Heading from '@/components/ui/Heading';
import Text from '@/components/ui/Text';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function TextSection() {
  return (
    <>
      <Samples>
        <Sample name="Heading" note="level is the outline of the page, size is how large it looks. They are set apart, so that no level is skipped.">
          <Heading level={3} size="h1">
            An h3 that looks like a chapter
          </Heading>
          <Heading level={3} size="h4" className="mt-4">
            An h3 that looks like a small heading
          </Heading>
        </Sample>
        <Sample name="Text" note="variant is a role from the type scale. It sets size, line height, tracking and weight together.">
          <Text variant="lead" measure="lead">
            A lead says in one or two sentences what the page is about.
          </Text>
          <Text variant="body" className="mt-4">
            Body text follows it.
          </Text>
          <Text variant="body-sm" tone="muted" className="mt-1">
            Quiet facts come last.
          </Text>
        </Sample>
        <Sample name="measure" note="Ends a line where it is still easy to find the next one.">
          <Text variant="reading" measure="reading">
            Long lines make the eye lose its place on the way back. A line of sixty to seventy characters is comfortable, so
            articles and case studies stop there, however wide the window is.
          </Text>
        </Sample>
        <Sample name="tabular" note="Digits of one width, so columns line up and a counter does not jump.">
          <div className="inline-grid text-end">
            <Text variant="h3" as="span" tabular>
              1,111
            </Text>
            <Text variant="h3" as="span" tabular>
              8,088
            </Text>
          </div>
        </Sample>
      </Samples>
      <p className="type-body pb-10">
        Every role is shown under{' '}
        <Link href="/design?s=typography" className="link">
          Type scale
        </Link>
        .
      </p>
      <Usage
        code={`import { Heading, Text } from '@/design-system';

<Heading level={2}>Selected work</Heading>
<Heading level={3} size="h4">Who decides</Heading>
<Text variant="lead" measure="lead">…</Text>
<Text variant="body-sm" tone="muted">Helsinki, 2024</Text>`}
      />
    </>
  );
}
