import React from 'react';
import { Card, CardContent, SurfaceCard } from '@/components/ui/cards';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function RuledBlockSection() {
  return (
    <>
      <Samples>
        <Sample name="SurfaceCard" note="A line, then what belongs together. No background, and nothing at the sides.">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            <SurfaceCard>
              <h3 className="type-h3">What changed</h3>
              <p className="type-body mt-2">Two blocks beside each other start at the same line.</p>
            </SurfaceCard>
            <SurfaceCard>
              <h3 className="type-h3">What it cost</h3>
              <p className="type-body mt-2">The width is the width of the column.</p>
            </SurfaceCard>
          </div>
        </Sample>
        <Sample name="Card" note="The same block without space inside, for something that brings its own.">
          <Card>
            <p className="type-body pt-4">A chart, a table or a list.</p>
          </Card>
        </Sample>
        <Sample name="CardContent" note="A title with its date on the same line, what or where it was, then the text.">
          <CardContent title="A role" subtitle="At a company, in a city" date="2022 to 2024">
            <p>What it was about, in one or two sentences.</p>
          </CardContent>
        </Sample>
      </Samples>
      <Usage
        code={`import { SurfaceCard } from '@/design-system';

<SurfaceCard>
  <h3 className="type-h3">What changed</h3>
  <p className="type-body mt-2">…</p>
</SurfaceCard>

// The same without the component. Prefer this on a new page.
<section className="rule-t-strong pt-5">…</section>`}
      />
    </>
  );
}
