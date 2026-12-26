import React from 'react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import DemoSection from '../../shared/DemoSection';

export default function BreadcrumbSection() {
  return (
    <DemoSection code={`import { Breadcrumb } from '@/design-system';

<Breadcrumb items={[
  { label: 'Home', href: '/' },
  { label: 'Design', href: '/design' },
  { label: 'Components' },
]} />`}>
      <div className="space-y-4">
        <Breadcrumb items={[
          { label: 'Home', href: '/' },
          { label: 'Design', href: '/design' },
          { label: 'Components' },
        ]} />
        <Breadcrumb items={[
          { label: 'Dashboard', href: '/' },
          { label: 'Projects', href: '/' },
          { label: 'alux.space', href: '/' },
          { label: 'Settings' },
        ]} />
      </div>
    </DemoSection>
  );
}
