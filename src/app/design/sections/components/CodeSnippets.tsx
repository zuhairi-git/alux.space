import React from 'react';
import CodeSnippet from '@/components/CodeSnippet';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function CodeSnippetSection() {
  return (
    <>
      <Samples>
        <Sample name="A block of code" note="Code reads left to right on every page. A long line scrolls inside the block.">
          <CodeSnippet
            language="css"
            code={`.row {
  border-block-start: var(--rule-width) solid var(--border-strong);
  padding-block: var(--space-4);
}`}
          />
        </Sample>
      </Samples>
      <Usage
        code={`import CodeSnippet from '@/components/CodeSnippet';

<CodeSnippet code={source} language="css" />`}
      />
    </>
  );
}
