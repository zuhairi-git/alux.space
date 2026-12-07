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
import { APP_ID, palette, tabs, titles, tour, user } from '../app';
import '../app.css';
import { AlertsView } from './AlertsView';
import { CopilotView } from './CopilotView';
import { DashboardView } from './DashboardView';
import { MarketsView } from './MarketsView';
import { ProfileView } from './ProfileView';
import { MarketProvider, urgentCount, useMarket } from './store';
import { TickerSheet } from './TickerSheet';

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

function MarketScreens() {
  const { os } = useDevice();
  const { tab, go, dismissed, messages, clearMessages } = useMarket();
  const urgent = urgentCount(dismissed);

  // In Copilot the bar's action starts a new conversation; everywhere else it opens Copilot.
  const actions: HeaderAction[] =
    tab === 'copilot'
      ? messages.length > 0
        ? [{ icon: 'add_comment', label: 'New conversation', onPress: clearMessages }]
        : []
      : [
          {
            icon: 'auto_awesome',
            label: 'Open Copilot',
            onPress: () => go('copilot'),
            dot: tab === 'dashboard' && messages.length === 0,
          },
        ];

  return (
    <>
      <PlatformHeader
        title={titles[os][tab]}
        leading={
          <button
            type="button"
            onClick={() => go('profile')}
            aria-label={`${user.name}, profile`}
            className={`d-avatar dt-footnote border-0 p-0 ${os === 'ios' ? 'h-9 w-9' : 'mx-2 h-8 w-8'}`}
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
            {tab === 'markets' && <MarketsView />}
            {tab === 'copilot' && <CopilotView />}
            {tab === 'alerts' && <AlertsView />}
            {tab === 'profile' && <ProfileView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <PlatformTabBar
        tabs={tabs.map((item) => (item.key === 'alerts' && urgent > 0 ? { ...item, badge: urgent } : item))}
        active={tab}
        onSelect={go}
        label="Sections"
        idBase={APP_ID}
      />
      <TickerSheet />
      <DeviceTour app={APP_ID} content={tour} />
    </>
  );
}

export function MarketIntelligenceApp({ os }: { os: DeviceOS }) {
  return (
    <DeviceApp app={APP_ID} os={os} palette={palette}>
      <MarketProvider>
        <MarketScreens />
      </MarketProvider>
    </DeviceApp>
  );
}
