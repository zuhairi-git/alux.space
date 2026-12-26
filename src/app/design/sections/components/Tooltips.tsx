import React from 'react';
import Button, { ButtonIcon } from '@/components/ui/Button';
import Tooltip from '@/components/ui/Tooltip';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function TooltipsSection() {
  return (
    <>
      <Samples>
        <Sample name="On an icon" note="The name of what the button does. It opens under the pointer and on keyboard focus.">
          <Tooltip text="Copy the link">
            <Button variant="icon" aria-label="Copy the link">
              <ButtonIcon name="content_copy" emphasis="icon-only" />
            </Button>
          </Tooltip>
        </Sample>
        <Sample name="On a word" note="A few words more. Nothing that has to be read, because many people never see it.">
          <Tooltip text="The visitor's own system setting">
            <Button variant="secondary">System</Button>
          </Tooltip>
        </Sample>
      </Samples>
      <Usage
        code={`import { Button, ButtonIcon, Tooltip } from '@/design-system';

<Tooltip text="Copy the link">
  <Button variant="icon" aria-label="Copy the link">
    <ButtonIcon name="content_copy" emphasis="icon-only" />
  </Button>
</Tooltip>`}
      />
    </>
  );
}
