import React from 'react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function BreadcrumbSection() {
  return (
    <>
      <Samples>
        <Sample name="A path" note="Every step but the last is a link. The last is the page you are on.">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Design system', href: '/design' },
              { label: 'Breadcrumbs' },
            ]}
          />
        </Sample>
      </Samples>
      <Usage
        code={`import { Breadcrumb } from '@/design-system';

<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Design system', href: '/design' },
    { label: 'Breadcrumbs' },
  ]}
/>`}
      />
    </>
  );
}
