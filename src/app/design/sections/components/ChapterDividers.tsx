import React from 'react';
import ChapterDivider from '@/components/ui/ChapterDivider';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function ChapterDividerSection() {
  return (
    <>
      <Samples>
        <Sample name="A chapter" note="The title is an h2. Give it an id, so a list of contents can link to it.">
          <ChapterDivider title="What we learned" />
        </Sample>
        <Sample name="With a way back" note="For long articles: a quiet link to the top, at the end of the line.">
          <ChapterDivider title="What we changed" backToTop="Back to top" />
        </Sample>
      </Samples>
      <Usage
        code={`import { ChapterDivider } from '@/design-system';

<ChapterDivider title="What we learned" id="learned" />
<ChapterDivider title="What we changed" backToTop="Back to top" />`}
      />
    </>
  );
}
