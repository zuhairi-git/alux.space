'use client';

import React, { useId, useRef, useState } from 'react';

export interface TabItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  /** Names the tab list for assistive technology. */
  label?: string;
  defaultTab?: string;
  onChange?: (key: string) => void;
  /** `pill` sets the tab names large, for a switch between large panels. */
  variant?: 'line' | 'pill';
  className?: string;
}

/**
 * Tabs — one panel at a time.
 *
 * Every panel is in the page, hidden until its tab is chosen, so the content
 * is there for search engines and for find-in-page, and a panel keeps its
 * state while another is open. Arrow keys follow the reading direction.
 *
 * The tabs are words on a rule; the open one is semibold and highlighted.
 */
export default function Tabs({
  tabs,
  label = 'Tabs',
  defaultTab,
  onChange,
  variant = 'line',
  className = '',
}: TabsProps) {
  const id = useId();
  const [activeKey, setActiveKey] = useState(defaultTab || tabs[0]?.key || '');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (key: string) => {
    setActiveKey(key);
    onChange?.(key);
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const next = (index + 1) % tabs.length;
    const previous = (index - 1 + tabs.length) % tabs.length;
    const moves: Record<string, number> = {
      ArrowRight: rtl ? previous : next,
      ArrowLeft: rtl ? next : previous,
      Home: 0,
      End: tabs.length - 1,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    tabRefs.current[target]?.focus();
    select(tabs[target].key);
  };

  const pill = variant === 'pill';

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className={`flex max-w-full gap-x-7 overflow-x-auto no-scrollbar ${pill ? 'rule-b-strong pb-3' : 'rule-b'}`}
      >
        {tabs.map((tab, index) => {
          const active = tab.key === activeKey;
          return (
            <button
              key={tab.key}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${tab.key}`}
              aria-selected={active}
              aria-controls={`${id}-panel-${tab.key}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(tab.key)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={[
                'ds-tab inline-flex items-center gap-2 shrink-0 min-h-12 cursor-pointer',
                'text-[var(--foreground)]',
                // The scrolling row would cut an outline drawn outside the tab.
                'focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-[var(--focus-ring)]',
                pill ? 'type-lead' : 'type-ui-label',
                active ? 'font-semibold' : '',
              ].join(' ')}
            >
              {tab.icon}
              <span className="mark-sweep">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.key}
          role="tabpanel"
          id={`${id}-panel-${tab.key}`}
          aria-labelledby={`${id}-tab-${tab.key}`}
          tabIndex={0}
          hidden={tab.key !== activeKey}
          className={`${pill ? 'pt-6' : 'pt-4'} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
