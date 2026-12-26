import React from 'react';
import Alert from '@/components/ui/Alert';
import DemoSection from '../../shared/DemoSection';

export default function AlertsSection() {
  return (
    <DemoSection code={`import { Alert } from '@/design-system';

<Alert variant="info" title="Info">Informational message.</Alert>
<Alert variant="success" title="Success">Operation completed.</Alert>
<Alert variant="warning" title="Warning">Proceed with caution.</Alert>
<Alert variant="error" title="Error" dismissible>Something went wrong.</Alert>`}>
      <div className="space-y-3 max-w-2xl">
        <Alert variant="info" title="Information">This is an informational alert using semantic state tokens.</Alert>
        <Alert variant="success" title="Success">Operation completed successfully. All changes have been saved.</Alert>
        <Alert variant="warning" title="Warning">Your session will expire in 5 minutes. Please save your work.</Alert>
        <Alert variant="error" title="Error" dismissible>Something went wrong. Please try again or contact support.</Alert>
      </div>
    </DemoSection>
  );
}
