import React from 'react';
import Pane from '@/components/blog/Pane';
import Picture from '@/design-system/space/Picture';

/** A low, wide window between two chapters, with the calm view of the visitor's world. Once in a study. */
export default function CaseStudyWindow() {
  return (
    <div className="case-window" data-wide="" aria-hidden="true">
      <Pane>
        <Picture name="rest" className="case-window-view" />
      </Pane>
    </div>
  );
}
