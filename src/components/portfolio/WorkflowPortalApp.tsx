'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Shell } from './workflow-portal/Shell';
import { PortalProvider } from './workflow-portal/store';

/**
 * Lanes on the web — the Workflow Platform's admin portal.
 *
 * This file is only the entry the route imports. The app lives in
 * ./workflow-portal:
 *
 *   data.ts            sample data and types (fictional, shared with the mobile app's cast)
 *   usePortalRoute.ts  tab, open detail and search query, kept in the URL
 *   store.tsx          app state and actions; useCopilot.ts, hooks.ts
 *   Shell.tsx          header, search, layout; Navigation.tsx, AccountMenu.tsx
 *   *Tab.tsx           one file per view
 *   DataTable.tsx      table / card list with sort, selection and bulk actions
 *   Drawer.tsx         the modal drawer / sheet; details.tsx, CopilotPanel.tsx
 *   parts.tsx          display pieces; controls.tsx; Toaster.tsx; styles.ts
 */
export default function WorkflowPortalApp() {
  return (
    <MotionConfig reducedMotion="user">
      <PortalProvider>
        <Shell />
      </PortalProvider>
    </MotionConfig>
  );
}
