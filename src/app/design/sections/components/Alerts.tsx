import React from 'react';
import Alert from '@/components/ui/Alert';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function AlertsSection() {
  return (
    <>
      <Samples>
        <Sample name="info" note="Something to know before going on.">
          <Alert variant="info" title="This page is in English only">The other languages are not ready yet.</Alert>
        </Sample>
        <Sample name="success" note="Something has worked. The words say what; the colour only helps.">
          <Alert variant="success" title="Saved">Your changes are kept on this device.</Alert>
        </Sample>
        <Sample name="warning" note="Something may go wrong, and there is still time to stop it.">
          <Alert variant="warning" title="This cannot be undone">The list will be empty after this step.</Alert>
        </Sample>
        <Sample name="error" note="Something went wrong. Say what, and what to do next.">
          <Alert variant="error" title="The message was not sent" dismissible>
            Check the connection and send it again.
          </Alert>
        </Sample>
      </Samples>
      <Usage
        code={`import { Alert } from '@/design-system';

<Alert variant="success" title="Saved">Your changes are kept on this device.</Alert>
<Alert variant="error" title="The message was not sent" dismissible>
  Check the connection and send it again.
</Alert>`}
      />
    </>
  );
}
