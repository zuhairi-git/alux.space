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
  /** `line` underlines the active tab; `pill` fills it, for a switch between large panels. */
  variant?: 'line' | 'pill';
  className?: string;
}

/**
 * Tabs — one panel at a time.
 *
 * Every panel is in the page, hidden until its tab is chosen, so the content
 * is there for search engines and for find-in-page, and a panel keeps its
 * state while another is open. Arrow keys follow the reading direction.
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
        className={
          pill
            ? 'inline-flex max-w-full gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-2xl surface-elevated'
            : 'flex gap-1 border-b border-[var(--card-border)] relative'
        }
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
                'ds-tab relative inline-flex items-center gap-2 shrink-0 min-h-11 px-4 type-ui-label font-medium',
                'transition-colors duration-200 cursor-pointer',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]',
                pill ? 'rounded-xl' : 'rounded-t-lg',
                pill
                  ? active
                    ? '[background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] font-semibold'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                  : active
                    ? 'text-[var(--primary)]'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]',
              ].join(' ')}
            >
              {tab.icon}
              {tab.label}
              {active && !pill && (
                <span
                  className="absolute bottom-0 start-0 end-0 h-0.5 bg-[var(--primary)] rounded-full"
                  aria-hidden="true"
                />
              )}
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
          className={`${pill ? 'pt-6 panel-in' : 'pt-4'} rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
