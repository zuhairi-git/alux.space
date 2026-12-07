'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';

/** A media query as state. `false` on the server and until hydration. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/**
 * Stages a short loading state the first time each key is shown, so the
 * skeletons the real product would show while fetching are part of the
 * prototype. The data is static, so it is skipped under reduced motion and
 * on return visits to a view.
 */
const seenKeys = new Set<string>();

export function useStagedLoading(key: string, ms = 420): boolean {
  const reduced = usePrefersReducedMotion();
  const [doneKey, setDoneKey] = useState<string | null>(null);

  useEffect(() => {
    if (seenKeys.has(key)) return;
    const timer = window.setTimeout(
      () => {
        seenKeys.add(key);
        setDoneKey(key);
      },
      reduced ? 0 : ms
    );
    return () => window.clearTimeout(timer);
  }, [key, ms, reduced]);

  return !reduced && doneKey !== key && !seenKeys.has(key);
}

/* ── Sorting ────────────────────────────────────────────────── */

export type SortDir = 'asc' | 'desc';
export interface SortState {
  key: string;
  dir: SortDir;
}

export function useSort(initial: SortState) {
  const [sort, setSort] = useState<SortState>(initial);
  const toggleSort = useCallback((key: string) => {
    setSort((current) =>
      current.key === key ? { key, dir: current.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }
    );
  }, []);
  return { sort, setSort, toggleSort };
}

export function sortRows<T>(rows: T[], sort: SortState, accessors: Record<string, (row: T) => string | number>): T[] {
  const read = accessors[sort.key];
  if (!read) return rows;
  const factor = sort.dir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = read(a);
    const y = read(b);
    if (typeof x === 'number' && typeof y === 'number') return (x - y) * factor;
    return String(x).localeCompare(String(y), 'en', { numeric: true }) * factor;
  });
}

/** True when every word of the query appears in one of the fields. */
export function matchesQuery(query: string, fields: (string | number)[]): boolean {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = fields.join(' ').toLowerCase();
  return words.every((word) => haystack.includes(word));
}

/* ── Row selection ──────────────────────────────────────────── */

export interface Selection {
  ids: string[];
  count: number;
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  toggleAll: () => void;
  clear: () => void;
  /** 'all' | 'some' | 'none' of the visible rows. */
  state: 'all' | 'some' | 'none';
}

/** Selection is always a subset of the rows currently visible. */
export function useSelection(visibleIds: string[]): Selection {
  const [picked, setPicked] = useState<Set<string>>(() => new Set());
  const visibleKey = visibleIds.join('|');
  const visibleRef = useRef(visibleIds);
  visibleRef.current = visibleIds;

  const ids = useMemo(
    () => visibleRef.current.filter((id) => picked.has(id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- visibleKey stands in for the id list
    [picked, visibleKey]
  );

  const toggle = useCallback((id: string) => {
    setPicked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clear = useCallback(() => setPicked(new Set()), []);

  const toggleAll = useCallback(() => {
    setPicked((current) => {
      const visible = visibleRef.current;
      const allPicked = visible.length > 0 && visible.every((id) => current.has(id));
      return allPicked ? new Set() : new Set(visible);
    });
  }, []);

  const count = ids.length;
  const state: Selection['state'] = count === 0 ? 'none' : count === visibleIds.length ? 'all' : 'some';

  return { ids, count, has: (id) => picked.has(id) && visibleIds.includes(id), toggle, toggleAll, clear, state };
}
