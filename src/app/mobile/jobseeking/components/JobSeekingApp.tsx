'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  DeviceApp,
  DeviceTour,
  PlatformHeader,
  PlatformTabBar,
  tabId,
  tabPanelId,
  useDevice,
  type DeviceOS,
  type HeaderAction,
} from '../../kit';
import { APP_ID, COACH_NAME, palette, tabs, titles, tour, user } from '../app';
import { CopilotView } from './CopilotView';
import { DashboardView } from './DashboardView';
import { JobSheet } from './JobSheet';
import { JobsView } from './JobsView';
import { NotificationsView } from './NotificationsView';
import { ProfileView } from './ProfileView';
import { ToolSheets } from './ToolSheets';
import { StrideProvider, useNav, useStride } from './store';
import '../app.css';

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

function StrideScreens() {
  const { os } = useDevice();
  // The tab lives in the address: a link opens on it, and switching between
  // iOS and Android in the studio keeps it.
  const { tab, go } = useNav();
  const { notices, messages, resetChat } = useStride();
  const unread = notices.filter((notice) => notice.unread).length;

  // In the conversation the bar offers a fresh start; everywhere else, the Coach.
  const actions: HeaderAction[] =
    tab === 'copilot'
      ? messages.length > 0
        ? [{ icon: 'add_comment', label: 'New conversation', onPress: resetChat }]
        : []
      : [{ icon: 'auto_awesome', label: `Open ${COACH_NAME}`, onPress: () => go('copilot'), dot: tab === 'dashboard' }];

  return (
    <>
      <PlatformHeader
        title={titles[os][tab]}
        leading={
          <button
            type="button"
            onClick={() => go('profile')}
            aria-label={`${user.name}, profile`}
            // 36 drawn on both platforms: with the kit's 6px reach that is 48 to touch.
            className={`d-avatar dt-footnote h-9 w-9 border-0 p-0 ${os === 'android' ? 'mx-1.5' : ''}`}
          >
            {user.initials}
          </button>
        }
        actions={actions}
      />

      <main id={tabPanelId(APP_ID)} role="tabpanel" aria-labelledby={tabId(APP_ID, tab)} className="absolute inset-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} className="absolute inset-0" {...TAB_MOTION[os]}>
            {tab === 'dashboard' && <DashboardView />}
            {tab === 'jobs' && <JobsView />}
            {tab === 'copilot' && <CopilotView />}
            {tab === 'notifications' && <NotificationsView />}
            {tab === 'profile' && <ProfileView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <PlatformTabBar
        tabs={tabs.map((item) => (item.key === 'notifications' ? { ...item, badge: unread } : item))}
        active={tab}
        onSelect={go}
        label="Sections"
        idBase={APP_ID}
      />

      {/* The sheets sit above the tabs, so one opened from Home or Alerts stays
          open, and slides away properly, whichever tab is behind it. */}
      <JobSheet />
      <ToolSheets />
      <DeviceTour app={APP_ID} content={tour} />
    </>
  );
}

export function JobSeekingApp({ os }: { os: DeviceOS }) {
  return (
    <DeviceApp app={APP_ID} os={os} palette={palette}>
      <StrideProvider>
        <StrideScreens />
      </StrideProvider>
    </DeviceApp>
  );
}
