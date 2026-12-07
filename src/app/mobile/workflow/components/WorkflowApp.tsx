'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Icon,
  type TabType,
  getTabDirection,
  getTabTransitionVariants,
  headerSubVariants,
  headerTitleVariants,
  MobileIntroScreen,
  PlatformBottomNav,
  type MobileIntroConfig,
} from '../../shared';
import type { MobileTheme } from '../../shared';
import { REPLAY_MOBILE_INTRO_EVENT } from '../../AluxDeviceStudio';
import { DashboardView } from './DashboardView';
import { WorkspacesView } from './WorkspacesView';
import { CopilotView } from './CopilotView';
import { NotificationsView } from './NotificationsView';
import { ProfileView } from './ProfileView';

const WORKFLOW_PLATFORM_INTRO: MobileIntroConfig = {
  appName: 'Workflow Platform',
  tagline:
    'Your AI-powered team collaboration hub — manage workspaces, projects, and insights all in one place.',
  appIcon: 'blur_on',
  accentGradient: 'from-gradient-start to-gradient-mid',
  aiTips: [
    {
      icon: 'query_stats',
      title: 'Ask about your team',
      body: 'Ask Copilot "Which workspaces are most active?" or "Who needs a review reminder?" and get instant, context-aware answers.',
    },
    {
      icon: 'edit_document',
      title: 'Surface key decisions fast',
      body: 'Copilot reads your workspace docs and highlights open items, blockers, and decisions — no more digging through threads.',
    },
    {
      icon: 'schedule',
      title: 'Stay ahead of deadlines',
      body: 'Ask "What is due this sprint?" and Copilot cross-references all workspaces to give you a prioritised rundown.',
    },
  ],
  features: [
    {
      icon: 'space_dashboard',
      label: 'Dashboard',
      desc: 'Team activity feed, AI morning briefing, and your most urgent workspaces at a glance.',
    },
    {
      icon: 'workspaces',
      label: 'Workspaces',
      desc: 'Browse and manage all project workspaces, docs, timelines, and team members.',
    },
    {
      icon: 'auto_awesome',
      label: 'Copilot',
      desc: 'Conversational AI with full workspace context for smart recommendations and summaries.',
    },
    {
      icon: 'notifications',
      label: 'Notifications',
      desc: 'Critical alerts, sprint reminders, and team activity — automatically prioritised by AI.',
    },
    {
      icon: 'person',
      label: 'My Profile',
      desc: 'Your contributions, engagement stats, and app appearance settings.',
    },
  ],
};

interface WorkflowAppProps {
  theme: MobileTheme;
}

const TAB_ORDER: readonly TabType[] = [
  'dashboard',
  'workspaces',
  'copilot',
  'notifications',
  'profile',
] as const;

export function WorkflowApp({ theme }: WorkflowAppProps) {
  const [showIntro, setShowIntro] = useState(true);
  const [themeMode, setThemeMode] = useState<'dark' | 'light' | 'colorful'>('colorful');
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const prevTabRef = useRef<TabType>('dashboard');
  const directionRef = useRef(1);
  const isLight = themeMode === 'light';
  const isColorful = themeMode === 'colorful';
  const bgClass = theme.bg[themeMode];
  const card = theme.card[themeMode];
  const headerStyle = theme.header[themeMode];

  useEffect(() => {
    const onReplay = () => {
      try {
        sessionStorage.removeItem('alux_intro_seen_workflow_platform');
      } catch {}
      setShowIntro(true);
    };
    window.addEventListener(REPLAY_MOBILE_INTRO_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_MOBILE_INTRO_EVENT, onReplay);
  }, []);

  const handleTabChange = useCallback((newTab: TabType) => {
    directionRef.current = getTabDirection(TAB_ORDER, prevTabRef.current, newTab);
    prevTabRef.current = newTab;
    setActiveTab(newTab);
  }, []);

  const tabVariants = getTabTransitionVariants(directionRef.current);

  return (
    <div
      className={`flex flex-col h-full w-full relative ${bgClass} transition-colors duration-500 font-sans theme-${themeMode}`}
    >
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 z-50"
          >
            <MobileIntroScreen
              config={WORKFLOW_PLATFORM_INTRO}
              theme={theme}
              onComplete={(chosenTheme) => {
                setThemeMode(chosenTheme);
                setShowIntro(false);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Native Platform Header */}
      <header
        className={`absolute top-0 w-full ${theme.headerPaddingTop} pb-3.5 px-5 z-40 transition-all duration-300 ${headerStyle}`}
      >
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3.5">
            <motion.button
              onClick={() => handleTabChange('profile')}
              className="relative"
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <div
                className={`w-10 h-10 ${
                  theme.platform === 'ios' ? 'rounded-[13px]' : 'rounded-full'
                } overflow-hidden border-2 ${theme.accent.avatarBorder(isLight)} ${
                  theme.accent.avatarGradient
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/me/ali.png"
                  className="w-full h-full object-cover scale-110"
                  alt="User"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=Ali&background=${theme.accent.fallbackAvatar}&color=fff`;
                  }}
                />
              </div>
              <div
                className={`absolute -bottom-0.5 -end-0.5 w-3.5 h-3.5 rounded-full border-2 ${theme.accent.statusDot(
                  isLight
                )}`}
              />
            </motion.button>
            <div className="flex flex-col">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeTab + '-s'}
                  variants={headerSubVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className={`text-[10px] font-semibold uppercase tracking-widest mb-0.5 ${
                    isLight ? 'text-ds-gray-500' : 'text-ds-gray-400'
                  }`}
                >
                  {theme.titles[activeTab].sub}
                </motion.span>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.h1
                  key={activeTab + '-t'}
                  variants={headerTitleVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="text-[18px] font-bold tracking-tight leading-none"
                >
                  {theme.titles[activeTab].title}
                </motion.h1>
              </AnimatePresence>
            </div>
          </div>
          <motion.button
            onClick={() => handleTabChange('copilot')}
            className={`relative w-10 h-10 rounded-full flex justify-center items-center ${
              isColorful ? 'bg-primary/20 text-primary' : theme.accent.aiButton(isLight)
            }`}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <Icon name="auto_awesome" className="text-[20px]" />
            <span className="absolute top-[8px] end-[8px] w-[5px] h-[5px] bg-ds-warning rounded-full animate-pulse" />
          </motion.button>
        </div>
      </header>

      {/* Main Views */}
      <main className="flex-1 relative w-full">
        <AnimatePresence mode="wait" custom={directionRef.current}>
          {activeTab === 'dashboard' && (
            <motion.div
              key="d"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0"
            >
              <DashboardView
                card={card}
                isLight={isLight}
                isColorful={isColorful}
                onNav={handleTabChange}
                theme={theme}
              />
            </motion.div>
          )}
          {activeTab === 'workspaces' && (
            <motion.div
              key="w"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0"
            >
              <WorkspacesView
                card={card}
                isLight={isLight}
                isColorful={isColorful}
                theme={theme}
                onNav={(t) => handleTabChange(t as TabType)}
              />
            </motion.div>
          )}
          {activeTab === 'copilot' && (
            <motion.div
              key="c"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0"
            >
              <CopilotView isLight={isLight} isColorful={isColorful} theme={theme} />
            </motion.div>
          )}
          {activeTab === 'notifications' && (
            <motion.div
              key="n"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0"
            >
              <NotificationsView
                card={card}
                isLight={isLight}
                isColorful={isColorful}
                theme={theme}
              />
            </motion.div>
          )}
          {activeTab === 'profile' && (
            <motion.div
              key="p"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0"
            >
              <ProfileView
                card={card}
                isLight={isLight}
                isColorful={isColorful}
                themeMode={themeMode}
                setThemeMode={setThemeMode}
                theme={theme}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Authentic Dual-OS Bottom Navigation */}
      <PlatformBottomNav
        platform={theme.platform}
        themeMode={themeMode}
        tabs={theme.tabs.map(([key, icon, label]) => ({ key, icon, label }))}
        activeTab={activeTab}
        onSelect={handleTabChange}
        layoutNamespace="workflow"
      />
    </div>
  );
}
