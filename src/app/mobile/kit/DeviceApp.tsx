'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { resolveFontAwesomeName } from '@/components/ui/Icon';
import {
  DEVICE_TEXT_SCALE,
  navbarOpacity,
  useDeviceGlassEffect,
  useDeviceScheme,
  useDeviceTextSize,
  useNavbarTransparency,
  type DeviceScheme,
  type DeviceTextSize,
} from './state';

export type DeviceOS = 'ios' | 'android';

/**
 * Where the app is being shown, which decides where its safe areas come from:
 * `frame` inside the studio's drawn hardware, `embed` inside a case-study
 * stage, `phone` full-screen on the visitor's own device.
 */
export type DevicePresentation = 'frame' | 'embed' | 'phone';

/** Set by the Device Studio around whatever app it is showing. */
export const DevicePresentationContext = createContext<DevicePresentation>('frame');

/** One accent, with the fill it becomes on a button and the text that sits on that fill. */
export interface DeviceAccent {
  accent: string;
  fill: string;
  onFill: string;
}

/** An app's own palette: one accent per platform and scheme (§5.4). */
export type DevicePalette = Record<DeviceOS, Record<DeviceScheme, DeviceAccent>>;

interface DeviceContextValue {
  os: DeviceOS;
  scheme: DeviceScheme;
  setScheme: (scheme: DeviceScheme) => void;
  /** Dynamic Type on iOS, Font size on Android. */
  textSize: DeviceTextSize;
  setTextSize: (size: DeviceTextSize) => void;
  presentation: DevicePresentation;
  /** Whether the current screen has scrolled under the header. */
  scrolled: boolean;
  setScrolled: (scrolled: boolean) => void;
  /** Where sheets are mounted: above the app's content, inside the frame. */
  sheetHost: HTMLElement | null;
  /** Sheets report themselves so the content behind them can be made inert. */
  registerSheet: () => () => void;
  /** A short confirmation: a banner on iOS, a snackbar on Android. */
  toast: (message: string, options?: ToastOptions) => void;
}

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastOptions {
  tone?: ToastTone;
  /** One thing the visitor can do about it, such as Undo. */
  action?: { label: string; onPress: () => void };
}

interface ToastState extends ToastOptions {
  id: number;
  message: string;
}

const TOAST_ICON: Record<ToastTone, string> = { success: 'check_circle', error: 'error', info: 'info' };

const DeviceContext = createContext<DeviceContextValue | null>(null);

export function useDevice(): DeviceContextValue {
  const value = useContext(DeviceContext);
  if (!value) throw new Error('useDevice must be used inside <DeviceApp>');
  return value;
}

interface DeviceAppProps {
  app: string;
  os: DeviceOS;
  palette: DevicePalette;
  children: React.ReactNode;
}

/**
 * The root of a prototype app. Sets the platform, the scheme and the app's
 * accent, and gives sheets a place to mount inside the frame.
 */
export function DeviceApp({ app, os, palette, children }: DeviceAppProps) {
  const presentation = useContext(DevicePresentationContext);
  const [scheme, setScheme] = useDeviceScheme();
  const [glassEffect] = useDeviceGlassEffect();
  const [navTransparency] = useNavbarTransparency();
  const [scrolled, setScrolled] = useState(false);
  const [sheetHost, setSheetHost] = useState<HTMLElement | null>(null);
  const [openSheets, setOpenSheets] = useState(0);
  const [textSize, setTextSize] = useDeviceTextSize();
  const [toastState, setToastState] = useState<ToastState | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissToast = useCallback(() => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastState(null);
  }, []);

  const toast = useCallback((message: string, options: ToastOptions = {}) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastState({ id: Date.now(), message, ...options });
    // Long enough to read twice; longer when there is something to press.
    toastTimer.current = setTimeout(() => setToastState(null), options.action ? 6000 : 3200);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  const registerSheet = useCallback(() => {
    setOpenSheets((n) => n + 1);
    return () => setOpenSheets((n) => Math.max(0, n - 1));
  }, []);

  const value = useMemo<DeviceContextValue>(
    () => ({
      os,
      scheme,
      setScheme,
      textSize,
      setTextSize,
      presentation,
      scrolled,
      setScrolled,
      sheetHost,
      registerSheet,
      toast,
    }),
    [os, scheme, setScheme, textSize, setTextSize, presentation, scrolled, sheetHost, registerSheet, toast]
  );

  const accent = palette[os][scheme];
  const style = {
    '--d-accent': accent.accent,
    '--d-accent-fill': accent.fill,
    '--d-on-accent': accent.onFill,
    '--d-type-scale': DEVICE_TEXT_SCALE[textSize],
    '--user-navbar-opacity': os === 'ios' ? navbarOpacity(navTransparency) : undefined,
  } as React.CSSProperties;

  return (
    <DeviceContext.Provider value={value}>
      {/* Honours the visitor's reduced-motion setting for every animation in the app. */}
      <MotionConfig reducedMotion="user">
        <div
          className="device"
          data-prototype=""
          data-app={app}
          data-os={os}
          data-scheme={scheme}
          data-glass={os === 'ios' ? glassEffect : undefined}
          data-navbar-transparency={os === 'ios' && navTransparency !== 'auto' ? navTransparency : undefined}
          data-presentation={presentation}
          data-text={textSize}
          style={style}
        >
          <div className="dk-content" inert={openSheets > 0}>
            {children}
          </div>
          <div className="dk-sheet-host" ref={setSheetHost} />
          {/* Always in the tree, so assistive technology hears what is put into it. */}
          <div className="dk-toast-host" role="status" aria-live="polite">
            <AnimatePresence>
              {toastState && (
                <motion.div
                  key={toastState.id}
                  className="dk-toast"
                  data-tone={toastState.tone ?? 'info'}
                  initial={{ opacity: 0, y: os === 'ios' ? -16 : 16, scale: os === 'ios' ? 0.94 : 1 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: os === 'ios' ? -12 : 12 }}
                  transition={
                    os === 'ios'
                      ? { type: 'spring', stiffness: 420, damping: 30 }
                      : { duration: 0.25, ease: [0.05, 0.7, 0.1, 1] }
                  }
                >
                  <span className="dk-toast-icon">
                    <Glyph name={TOAST_ICON[toastState.tone ?? 'info']} size={os === 'ios' ? 18 : 20} />
                  </span>
                  <span className="dk-toast-text dt-callout">{toastState.message}</span>
                  {toastState.action && (
                    <button
                      type="button"
                      className="dk-toast-action dt-label-sm"
                      onClick={() => {
                        toastState.action?.onPress();
                        dismissToast();
                      }}
                    >
                      {toastState.action.label}
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </MotionConfig>
    </DeviceContext.Provider>
  );
}

/**
 * The scrolling body of one screen. It clears the header and the tab bar, and
 * tells the header when content has scrolled under it.
 */
export function DeviceScreen({
  children,
  fixed = false,
  className = '',
}: {
  children: React.ReactNode;
  /** The screen arranges its own scrolling (a chat with a composer). */
  fixed?: boolean;
  className?: string;
}) {
  const { setScrolled } = useDevice();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setScrolled(false);
    const node = ref.current;
    if (!node || fixed) return;
    const onScroll = () => setScrolled(node.scrollTop > 6);
    node.addEventListener('scroll', onScroll, { passive: true });
    return () => node.removeEventListener('scroll', onScroll);
  }, [fixed, setScrolled]);

  return (
    <div ref={ref} className={`dk-screen ${className}`.trim()} data-fixed={fixed || undefined}>
      {children}
    </div>
  );
}

/**
 * An icon inside a device. The size is the glyph's box in px and follows the
 * text it sits beside: 16 with footnotes, 20 with body, 24 standalone.
 * Always decorative; the control that holds it carries the label.
 */
export function Glyph({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  return (
    <span
      className={`icon-glyph fa-duotone fa-thin fa-${resolveFontAwesomeName(name)} ${className}`.trim()}
      style={{ fontSize: size, inlineSize: size, blockSize: size }}
      aria-hidden="true"
    />
  );
}

/** A small trend line. Takes its colour from the text colour around it. */
export function Spark({
  data,
  width = 80,
  height = 28,
  className = '',
}: {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
}) {
  const min = Math.min(...data);
  const range = Math.max(...data) - min || 1;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * width},${height - 2 - ((v - min) / range) * (height - 4)}`)
    .join(' ');
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={className} aria-hidden="true">
      <polygon points={`0,${height} ${points} ${width},${height}`} fill="currentColor" opacity="0.12" />
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
