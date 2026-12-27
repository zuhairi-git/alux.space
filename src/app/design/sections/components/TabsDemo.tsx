import React from 'react';
import Tabs from '@/components/ui/Tabs';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const TABS = [
  { key: 'problem', label: 'Problem', content: <p className="type-body">What was wrong, and for whom.</p> },
  { key: 'decision', label: 'Decision', content: <p className="type-body">What was chosen, and what was left out.</p> },
  { key: 'outcome', label: 'Outcome', content: <p className="type-body">What is different now.</p> },
];

export default function TabsSection() {
  return (
    <>
      <Samples>
        <Sample name="line" note="Words on a thin line. The open one has the accent and the line under it.">
          <Tabs label="Parts of a story" tabs={TABS} />
        </Sample>
        <Sample name="pill" note="An old name for the large tabs, which switch between large panels.">
          <Tabs label="Parts of a story, large" variant="pill" tabs={TABS} defaultTab="decision" />
        </Sample>
      </Samples>
      <Usage
        title="Code and keyboard"
        code={`import { Tabs } from '@/design-system';

// Arrow keys, Home and End move between the tabs, in the reading direction.
// Every panel is in the page, so search engines and find-in-page reach it.
<Tabs
  label="Parts of a story"
  tabs={[
    { key: 'problem', label: 'Problem', content: <p>…</p> },
    { key: 'decision', label: 'Decision', content: <p>…</p> },
  ]}
/>`}
      />
    </>
  );
}
