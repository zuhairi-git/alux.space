'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { getWorld, supportsAppearance } from '@/worlds/registry';
import {
  applyWorldToDocument,
  getAmbient,
  getServerAmbient,
  getServerWorldSnapshot,
  getWorldSnapshot,
  legacyThemeClass,
  setAmbient,
  setWorldState,
  subscribeAmbient,
  subscribeWorld,
  type AmbientMode,
} from '@/worlds/store';
import {
  cancelWorldTravel,
  getServerTransitionState,
  getTransitionState,
  prefersReducedMotion,
  subscribeTransitions,
  travelToWorld,
  type TransitionState,
} from '@/worlds/transitions';
import type {
  AppearancePreference,
  LegacyThemeClass,
  ResolvedAppearance,
  WorldDefinition,
  WorldId,
} from '@/worlds/types';

interface TravelRequest {
  /** Element (or point) the portal opens from. */
  origin?: HTMLElement | { x: number; y: number } | null;
  /** Offer a way back after landing (for one-tap switches with no confirm step). */
  undoable?: boolean;
}

export interface WorldContextValue {
  world: WorldId;
  definition: WorldDefinition;
  /** The user's preference: system / light / dark. */
  appearance: AppearancePreference;
  /** What is rendered for the current world. */
  resolvedAppearance: ResolvedAppearance;
  /** The legacy `.theme-*` class on <html> (light / dark / colorful). */
  themeClass: LegacyThemeClass;
  transitions: TransitionState;
  travelTo: (world: WorldId, request?: TravelRequest) => Promise<boolean>;
  cancelTravel: () => void;
  /** The last undoable travel, while its Undo message should show. */
  undo: { from: WorldId; to: WorldId } | null;
  dismissUndo: () => void;
  setAppearance: (appearance: AppearancePreference) => void;
  /** Ambient (decorative, looping) motion: on, or paused by the user. */
  ambient: AmbientMode;
  setAmbient: (mode: AmbientMode) => void;
  explorerOpen: boolean;
  openExplorer: (trigger?: HTMLElement | null) => void;
  closeExplorer: () => void;
}

const WorldContext = createContext<WorldContextValue | undefined>(undefined);

function originPoint(origin: TravelRequest['origin']) {
  if (!origin) return undefined;
  if (origin instanceof HTMLElement) {
    const rect = origin.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return origin;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

export function WorldProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribeWorld, getWorldSnapshot, getServerWorldSnapshot);
  const transitions = useSyncExternalStore(subscribeTransitions, getTransitionState, getServerTransitionState);
  const ambient = useSyncExternalStore(subscribeAmbient, getAmbient, getServerAmbient);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [undo, setUndo] = useState<WorldContextValue['undo']>(null);
  const explorerTrigger = useRef<HTMLElement | null>(null);

  // The bootstrap script set <html> before paint. If React re-rendered the
  // root on the client (e.g. after a hydration mismatch elsewhere), those
  // attributes can be dropped; restore them before the browser paints.
  useLayoutEffect(() => {
    applyWorldToDocument(getWorldSnapshot());
  }, []);

  const closeExplorer = useCallback(() => {
    setExplorerOpen(false);
    const trigger = explorerTrigger.current;
    if (trigger) requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
  }, []);

  const openExplorer = useCallback((trigger?: HTMLElement | null) => {
    explorerTrigger.current = trigger ?? (document.activeElement as HTMLElement | null);
    setExplorerOpen(true);
  }, []);

  const travelTo = useCallback(
    (world: WorldId, request: TravelRequest = {}) => {
      const from = getWorldSnapshot().world;
      setUndo(null);
      return travelToWorld(world, {
        origin: originPoint(request.origin),
        // The Explorer closes in the same frame the new world is applied, so
        // the portal reveals the destination, not the dialog.
        onCommit: () => setExplorerOpen(false),
      }).then((landed) => {
        const trigger = explorerTrigger.current;
        if (landed && trigger && document.activeElement === document.body) {
          trigger.focus({ preventScroll: true });
        }
        if (landed && request.undoable && from !== world) setUndo({ from, to: world });
        return landed;
      });
    },
    [],
  );

  const dismissUndo = useCallback(() => setUndo(null), []);

  const setAppearance = useCallback((appearance: AppearancePreference) => {
    const doc = document as DocumentWithViewTransition;
    const apply = () => setWorldState({ appearance });
    // Appearance is synchronous CSS; a short cross-fade is the whole transition.
    if (typeof doc.startViewTransition === 'function' && !prefersReducedMotion()) {
      document.documentElement.dataset.vt = 'appearance';
      doc
        .startViewTransition(apply)
        .finished.catch(() => undefined)
        .finally(() => {
          if (document.documentElement.dataset.vt === 'appearance') delete document.documentElement.dataset.vt;
        });
    } else {
      apply();
    }
  }, []);

  const value = useMemo<WorldContextValue>(
    () => ({
      world: snapshot.world,
      definition: getWorld(snapshot.world),
      appearance: snapshot.appearance,
      resolvedAppearance: snapshot.resolved,
      themeClass: legacyThemeClass(snapshot),
      transitions,
      travelTo,
      cancelTravel: cancelWorldTravel,
      undo,
      dismissUndo,
      setAppearance,
      ambient,
      setAmbient,
      explorerOpen,
      openExplorer,
      closeExplorer,
    }),
    [snapshot, transitions, ambient, travelTo, undo, dismissUndo, setAppearance, explorerOpen, openExplorer, closeExplorer],
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}

const FALLBACK: WorldContextValue = {
  world: 'original',
  definition: getWorld('original'),
  appearance: 'system',
  resolvedAppearance: 'light',
  themeClass: 'light',
  transitions: getServerTransitionState(),
  travelTo: async () => false,
  cancelTravel: () => {},
  undo: null,
  dismissUndo: () => {},
  setAppearance: () => {},
  ambient: 'on',
  setAmbient: () => {},
  explorerOpen: false,
  openExplorer: () => {},
  closeExplorer: () => {},
};

export function useWorld(): WorldContextValue {
  const context = useContext(WorldContext);
  if (context) return context;
  // During static generation there is no provider above some trees.
  if (typeof window === 'undefined') return FALLBACK;
  throw new Error('useWorld must be used within a WorldProvider');
}

/** Map a legacy theme request (light / dark / colorful) onto worlds. */
export function useLegacyThemeSetter() {
  const { world, travelTo, setAppearance } = useWorld();
  return useCallback(
    (theme: LegacyThemeClass) => {
      if (theme === 'colorful') {
        void travelTo('nebula');
        return;
      }
      setAppearance(theme);
      if (!supportsAppearance(world, theme)) void travelTo('original');
    },
    [world, travelTo, setAppearance],
  );
}
