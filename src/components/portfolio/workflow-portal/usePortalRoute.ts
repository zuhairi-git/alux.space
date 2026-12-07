'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { isPortalTab, type PortalTab } from './data';

/**
 * The portal's navigation state lives in the URL:
 *
 *   ?tab=workspaces            the active view
 *   &detail=ws-ds              the row whose detail drawer is open
 *   &q=design                  the search query for the view
 *   &embed=1                   set by the case-study stage (iframe)
 *
 * The query string is read on the client through useSyncExternalStore, so the
 * page stays a static export (no useSearchParams, no Suspense bailout) and
 * Back / Forward work through `popstate`. The server snapshot is the empty
 * string; React re-renders with the real one before the first paint.
 */

const ROUTE_EVENT = 'lanes:route';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(ROUTE_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(ROUTE_EVENT, onChange);
  };
}

const getSearch = () => window.location.search;
const getServerSearch = () => '';

export interface PortalRoute {
  tab: PortalTab;
  detail: string | null;
  query: string;
  embedded: boolean;
}

export function parseRoute(search: string): PortalRoute {
  const params = new URLSearchParams(search);
  const tab = params.get('tab');
  return {
    tab: isPortalTab(tab) ? tab : 'overview',
    detail: params.get('detail') || null,
    query: params.get('q') ?? '',
    embedded: params.get('embed') === '1',
  };
}

type RoutePatch = Partial<Pick<PortalRoute, 'tab' | 'detail' | 'query'>>;

function buildSearch(route: PortalRoute): string {
  const params = new URLSearchParams();
  if (route.tab !== 'overview') params.set('tab', route.tab);
  if (route.detail) params.set('detail', route.detail);
  if (route.query) params.set('q', route.query);
  if (route.embedded) params.set('embed', '1');
  const text = params.toString();
  return text ? `?${text}` : '';
}

// True while the entry on top of the history stack is one this app pushed to
// open a detail drawer, so closing the drawer can go Back instead of leaving a
// duplicate entry behind.
let detailEntryPushed = false;
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    detailEntryPushed = false;
  });
}

export function usePortalRoute() {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const route = useMemo(() => parseRoute(search), [search]);

  const navigate = useCallback((patch: RoutePatch, mode: 'push' | 'replace' = 'push') => {
    const current = parseRoute(window.location.search);
    const next: PortalRoute = { ...current, ...patch };
    // A different view starts clean: no drawer and no query carried over.
    if (patch.tab && patch.tab !== current.tab) {
      next.detail = patch.detail ?? null;
      next.query = patch.query ?? '';
    }
    const nextSearch = buildSearch(next);
    if (nextSearch === buildSearch(current)) return;
    const url = `${window.location.pathname}${nextSearch}${window.location.hash}`;
    // Inside the case-study iframe nothing is pushed: the frame's entries
    // would join the parent page's history and hijack its Back button.
    const push = mode === 'push' && !current.embedded;
    if (push) window.history.pushState(null, '', url);
    else window.history.replaceState(window.history.state, '', url);
    detailEntryPushed = push && Boolean(next.detail) && !current.detail;
    window.dispatchEvent(new Event(ROUTE_EVENT));
  }, []);

  const openDetail = useCallback((id: string) => navigate({ detail: id }), [navigate]);

  const closeDetail = useCallback(() => {
    if (detailEntryPushed) {
      detailEntryPushed = false;
      window.history.back();
    } else {
      navigate({ detail: null }, 'replace');
    }
  }, [navigate]);

  /** A real href for each view, so links can be copied or opened in a new tab. */
  const hrefFor = useCallback(
    (tab: PortalTab) => buildSearch({ tab, detail: null, query: '', embedded: route.embedded }) || '?tab=overview',
    [route.embedded]
  );

  return { route, navigate, openDetail, closeDetail, hrefFor };
}
