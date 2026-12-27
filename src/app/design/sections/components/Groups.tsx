import React from 'react';
import Card from '@/components/ui/Card';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function GroupsSection() {
  return (
    <>
      <Samples>
        <Sample name="Card" note="A hairline, and under it what belongs together. No ground behind it, and nothing at the sides.">
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            <Card contentClassName="pt-5">
              <h3 className="type-h3">What changed</h3>
              <p className="type-body mt-2">Two groups beside each other start at the same line.</p>
            </Card>
            <Card contentClassName="pt-5">
              <h3 className="type-h3">What it cost</h3>
              <p className="type-body mt-2">A group is as wide as its column.</p>
            </Card>
          </div>
        </Sample>
        <Sample name="Room" note="Try this first. More room around a group than inside it says the same without a line.">
          <div className="grid gap-x-14 gap-y-10 sm:grid-cols-2">
            <div>
              <h3 className="type-h3">Before</h3>
              <p className="type-body mt-2">Eight pixels between a title and its text.</p>
            </div>
            <div>
              <h3 className="type-h3">After</h3>
              <p className="type-body mt-2">Fifty-six between two groups.</p>
            </div>
          </div>
        </Sample>
        <Sample name="A list" note="Rows with a hairline between them, for things you compare.">
          <ul className="ruled-list type-body">
            {['Portfolio', 'Articles', 'Podcast'].map((name) => (
              <li key={name} className="py-3">
                {name}
              </li>
            ))}
          </ul>
        </Sample>
      </Samples>
      <Usage
        code={`import { Card } from '@/design-system';

<Card contentClassName="pt-5">
  <h3 className="type-h3">What changed</h3>
  <p className="type-body mt-2">…</p>
</Card>

<ul className="ruled-list">…</ul>`}
      />
    </>
  );
}
