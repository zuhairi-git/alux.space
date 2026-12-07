'use client';

import React, { useCallback } from 'react';
import { Button, Icon } from '@/design-system';
import { NAV, type PortalTab } from './data';
import { cx } from './parts';
import { plural, usePortal } from './store';

/**
 * Link props for a view: a real href (copy, open in a new tab) that an
 * ordinary click turns into a history push, so the page never reloads.
 */
export function useViewLink() {
  const { navigate, hrefFor } = usePortal();
  return useCallback(
    (tab: PortalTab) => ({
      href: hrefFor(tab),
      onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        navigate({ tab });
        window.scrollTo({ top: 0 });
      },
    }),
    [navigate, hrefFor]
  );
}

/**
 * The portal's navigation, one element in three arrangements:
 *
 *   compact   a bar fixed to the bottom edge, six destinations
 *   medium    an icon rail with a short label under each icon
 *   expanded  a full rail with labels, which the user can fold back to icons
 *
 * It is a list of links; the current view carries aria-current="page" and is
 * marked by a bar, a filled icon and weight as well as colour.
 */
export function Navigation({ collapsed, onToggleCollapsed }: { collapsed: boolean; onToggleCollapsed: () => void }) {
  const { route, workspaces } = usePortal();
  const viewLink = useViewLink();
  const pending = workspaces.reduce((sum, ws) => sum + ws.openReviews, 0);
  const wide = !collapsed;

  return (
    <nav
      id="navigation"
      aria-label="Lanes"
      className={cx(
        'lanes-nav z-30 flex shrink-0 border-[var(--border-subtle)] bg-[var(--surface-1)]',
        // compact: bottom bar
        'max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:border-t max-sm:pb-[env(safe-area-inset-bottom)]',
        // medium and up: rail
        'sm:sticky sm:top-14 sm:h-[calc(100dvh-3.5rem)] sm:w-[4.75rem] sm:flex-col sm:justify-between sm:overflow-y-auto sm:border-e sm:py-3',
        wide && 'lg:w-60'
      )}
    >
      <ul className={cx('flex w-full sm:flex-col sm:gap-1 sm:px-2', wide && 'lg:px-3')}>
        {NAV.map((item) => {
          const active = route.tab === item.key;
          const badge = item.key === 'workspaces' && pending > 0 ? pending : null;
          return (
            <li key={item.key} className="min-w-0 flex-1 sm:flex-none">
              <a
                {...viewLink(item.key)}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'group relative flex min-h-14 w-full flex-col items-center justify-center gap-1 px-0.5 py-1.5 transition-colors duration-150 sm:rounded-xl',
                  wide && 'lg:min-h-10 lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:py-2',
                  active
                    ? 'font-semibold text-[var(--primary)] sm:bg-[var(--lanes-tint)]'
                    : 'text-[var(--muted-foreground)] hover:bg-[var(--lanes-hover)] hover:text-[var(--foreground)]'
                )}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className={cx(
                      'absolute bg-[var(--project-accent)]',
                      'max-sm:inset-x-3 max-sm:top-0 max-sm:h-0.5 max-sm:rounded-b-full',
                      'sm:inset-y-2 sm:start-0 sm:w-[3px] sm:rounded-e-full'
                    )}
                  />
                )}
                <span className="relative inline-flex">
                  <Icon name={item.icon} size="md" variant={active ? 'filled' : 'outline'} />
                  {badge !== null && (
                    <span
                      aria-hidden="true"
                      className={cx(
                        'absolute -end-2.5 -top-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--project-accent)] px-1 type-ui-meta font-semibold text-[var(--project-accent-contrast)]',
                        wide && 'lg:hidden'
                      )}
                    >
                      {badge}
                    </span>
                  )}
                </span>
                <span className={cx('max-w-full truncate type-ui-meta', wide && 'lg:hidden')}>{item.short}</span>
                {wide && <span className="hidden min-w-0 flex-1 truncate type-ui-body lg:inline">{item.label}</span>}
                {wide && badge !== null && (
                  <span
                    aria-hidden="true"
                    className="hidden min-w-5 items-center justify-center rounded-full bg-[var(--project-accent)] px-1.5 type-ui-meta font-semibold text-[var(--project-accent-contrast)] lg:inline-flex"
                  >
                    {badge}
                  </span>
                )}
                {badge !== null && <span className="sr-only">, {plural(badge, 'review')} waiting for sign-off</span>}
              </a>
            </li>
          );
        })}
      </ul>

      <div className={cx('hidden px-2 lg:block', wide && 'lg:px-3')}>
        <Button
          type="button"
          variant="tertiary"
          size="sm"
          aria-expanded={wide}
          aria-controls="navigation"
          aria-label={wide ? 'Collapse navigation' : 'Expand navigation'}
          onClick={onToggleCollapsed}
          className={cx('w-full gap-3! rounded-xl! text-[var(--muted-foreground)]!', wide ? 'justify-start! px-3!' : 'px-0!')}
        >
          <Icon name="sidebar" size="sm" className="rtl-mirror" />
          {wide && <span>Collapse</span>}
        </Button>
      </div>
    </nav>
  );
}
