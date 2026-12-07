import React from 'react';
import WorkflowPortalApp from '@/components/portfolio/WorkflowPortalApp';
import { i18n } from '@/i18n';

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export default function WorkflowAdminPortalPage() {
  return <WorkflowPortalApp />;
}
