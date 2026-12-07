'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  DeviceApp,
  DeviceTour,
  PlatformHeader,
  PlatformTabBar,
  tabId,
  tabPanelId,
  useDevice,
  useDeviceParam,
  type DeviceOS,
} from '../../kit';
import { APP_ID, palette, tabs, titles, tour, user } from '../app';
import { TAB_KEYS, alerts, type TabKey } from '../data';
import { CopilotView } from './CopilotView';
import { DashboardView } from './DashboardView';
import { NotificationsView } from './NotificationsView';
import { ProfileView } from './ProfileView';
import { WorkspacesView } from './WorkspacesView';

// How one tab gives way to the next. iOS cross-fades; Android uses Material's
// fade-through, where the incoming screen also settles from slightly smaller.
const TAB_MOTION = {
  ios: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.16 } },
    exit: { opacity: 0, transition: { duration: 0.1 } },
  },
  android: {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.21, ease: [0, 0, 0.2, 1] as [number, number, number, number] } },
    exit: { opacity: 0, transition: { duration: 0.09 } },
  },
};

function WorkflowScreens() {
  const { os } = useDevice();
  // The tab lives in the address: a link opens on it, and switching between
  // iOS and Android in the studio keeps it.
  const [tab, setTab] = useDeviceParam<TabKey>('tab', TAB_KEYS, 'dashboard');
  // Cleared notifications are held here, so the badge on the tab follows them.
  const [cleared, setCleared] = useState<number[]>([]);
  const urgent = alerts.filter((alert) => alert.priority === 'critical' && !cleared.includes(alert.id)).length;

  return (
    <>
      <PlatformHeader
        title={titles[os][tab]}
        leading={
          <button
            type="button"
            onClick={() => setTab('profile')}
            aria-label={`${user.name}, profile`}
            className={`d-avatar dt-footnote border-0 p-0 ${os === 'ios' ? 'h-9 w-9' : 'mx-2 h-8 w-8'}`}
          >
            {user.initials}
          </button>
        }
        actions={
          tab === 'copilot'
            ? []
            : [{ icon: 'auto_awesome', label: 'Open Copilot', onPress: () => setTab('copilot'), dot: tab === 'dashboard' }]
        }
      />

      <main id={tabPanelId(APP_ID)} role="tabpanel" aria-labelledby={tabId(APP_ID, tab)} className="absolute inset-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} className="absolute inset-0" {...TAB_MOTION[os]}>
            {tab === 'dashboard' && <DashboardView go={setTab} />}
            {tab === 'workspaces' && <WorkspacesView go={setTab} />}
            {tab === 'copilot' && <CopilotView />}
            {tab === 'notifications' && <NotificationsView go={setTab} cleared={cleared} setCleared={setCleared} />}
            {tab === 'profile' && <ProfileView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <PlatformTabBar
        tabs={tabs.map((item) => (item.key === 'notifications' ? { ...item, badge: urgent || undefined } : item))}
        active={tab}
        onSelect={setTab}
        label="Sections"
        idBase={APP_ID}
      />
      <DeviceTour app={APP_ID} content={tour} />
    </>
  );
}

export function WorkflowApp({ os }: { os: DeviceOS }) {
  return (
    <DeviceApp app={APP_ID} os={os} palette={palette}>
      <WorkflowScreens />
    </DeviceApp>
  );
}
