'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Icon from '@/components/ui/Icon';
import { BrandLoader, Button, Select } from '@/design-system';
import { isLocale } from '@/i18n';
import { DevicePresentationContext, type DevicePresentation } from './kit/DeviceApp';
import { replayTour } from './kit/DeviceTour';
import {
  currentDeviceQuery,
  DEVICE_GLASS_EFFECTS,
  navbarOpacity,
  NAVBAR_TRANSPARENCIES,
  useDeviceGlassEffect,
  useDeviceScheme,
  useNavbarTransparency,
  type DeviceGlassEffect,
  type NavbarTransparency,
} from './kit/state';

interface AppStudioMeta {
  slug: 'workflow' | 'market-intelligence' | 'jobseeking';
  name: string;
  /** The product's own name inside the frame (§5.4). */
  product: string;
  /** Without the locale; the studio adds the visitor's. */
  caseStudyPath: string;
  desktopAppPath?: string;
  uxNotes: { title: string; detail: string }[];
}

const APP_STUDIO_CATALOG: Record<string, AppStudioMeta> = {
  workflow: {
    slug: 'workflow',
    name: 'Workflow Platform',
    product: 'Lanes',
    caseStudyPath: '/portfolio/workflow',
    desktopAppPath: '/portfolio/workflow/admin',
    uxNotes: [
      {
        title: 'Actionable Morning Briefing',
        detail: 'Surfaces overdue sprint reviews at the top of the viewport so leaders triage blockers in one tap.',
      },
      {
        title: 'Two platforms, one set of views',
        detail: 'Header, tab bar, sheets, lists and controls each have an iOS and an Android build. iOS sets body text at 17 on glass chrome; Android at 16 on tonal surfaces.',
      },
      {
        title: 'Context-Grounded Copilot',
        detail: 'Every Copilot response cites active workspace docs so teams verify AI summaries without switching tabs.',
      },
    ],
  },
  'market-intelligence': {
    slug: 'market-intelligence',
    name: 'AI Market Intelligence',
    product: 'Meridian',
    caseStudyPath: '/portfolio/market-intelligence',
    uxNotes: [
      {
        title: 'Answers that show their working',
        detail: 'Every Copilot reply carries a confidence figure, the number of documents read and the filings it cites. A reply can be stopped while it is still arriving.',
      },
      {
        title: 'Charts read point by point',
        detail: 'Drag, hover or use the arrow keys: the value under the cursor appears in a line above the plot, never on top of it. Vertical drags still scroll.',
      },
      {
        title: 'Direction never rests on colour',
        detail: 'Every move carries a sign, an arrow and a colour. Figures are set in tabular monospace so columns of prices line up.',
      },
    ],
  },
  jobseeking: {
    slug: 'jobseeking',
    name: 'Career Coach & Job Seeker',
    product: 'Stride',
    caseStudyPath: '/portfolio/jobseeking',
    uxNotes: [
      {
        title: 'Explainable match scoring',
        detail: 'A match figure is never shown alone: it breaks down into skills, commute and shift fit, so an applicant can see why a job was suggested.',
      },
      {
        title: 'Smart apply, still yours to edit',
        detail: 'A cover note is drafted from the CV and stays fully editable. Nothing is sent until the applicant says so, and a sent application can be undone.',
      },
      {
        title: 'A coach in the conversation',
        detail: 'Role-specific interview rehearsal and CV gap analysis, announced to assistive technology once per reply rather than letter by letter.',
      },
    ],
  },
};

const DEVICE_NAMES = {
  ios: 'iPhone 17 Pro · iOS 26 Liquid Glass',
  android: 'Pixel 10 Pro · Android 16 M3 Expressive',
} as const;
const DEVICE_LABEL = 'font-mono-tabular type-ui-meta font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-white';

// Studio controls: one height, one shape, a visible focus ring, and a target
// of at least 36px for the pointer the studio is used with.
const CONTROL =
  'inline-flex items-center gap-1.5 min-h-9 px-3 rounded-xl border type-ui-meta font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300';
const CONTROL_IDLE = 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200 hover:text-white';
const GROUP = 'flex items-center p-1 rounded-xl bg-white/5 border border-white/10';
const SEGMENT =
  'inline-flex items-center gap-1.5 min-h-7 px-3 rounded-lg type-ui-meta font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300';
const SEGMENT_IDLE = 'text-slate-300 hover:text-white hover:bg-white/5';
const GLASS_OPTIONS = DEVICE_GLASS_EFFECTS.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }));
const NAVBAR_TRANSPARENCY_OPTIONS = NAVBAR_TRANSPARENCIES.map((value) => ({
  value,
  label: value === 'auto' ? 'Auto' : `${value}%`,
}));

function GlassAppearanceControls({ glassEffect, onGlassChange, transparency, onTransparencyChange }: {
  glassEffect: DeviceGlassEffect;
  onGlassChange: (value: DeviceGlassEffect) => void;
  transparency: NavbarTransparency;
  onTransparencyChange: (value: NavbarTransparency) => void;
}) {
  const descriptionId = useId();
  const isSolid = glassEffect === 'solid';
  return (
    <Popover className="theme-dark relative">
      <PopoverButton
        as={Button}
        variant="overlay"
        size="sm"
        rightIcon={<Icon name="expand_more" size="xs" />}
      >
        Glass
      </PopoverButton>
      <PopoverPanel
        focus
        role="group"
        aria-label="Glass settings"
        className="surface-menu absolute end-0 top-full z-[var(--z-dropdown)] mt-2 grid w-64 gap-4 rounded-[var(--radius-xl)] p-4"
      >
        <Select
          label="Glass effect"
          options={GLASS_OPTIONS}
          value={glassEffect}
          onChange={(next) => {
            const effect = DEVICE_GLASS_EFFECTS.find((option) => option === next);
            if (effect) onGlassChange(effect);
          }}
        />
        <Select
          label="Navbar transparency"
          aria-describedby={descriptionId}
          options={NAVBAR_TRANSPARENCY_OPTIONS}
          value={isSolid ? '0' : transparency}
          disabled={isSolid}
          onChange={(next) => {
            const option = NAVBAR_TRANSPARENCIES.find((value) => value === next);
            if (option) onTransparencyChange(option);
          }}
        />
        <span id={descriptionId} className="sr-only">
          Auto adjusts navigation as content scrolls. Solid glass and system accessibility settings use opaque navigation.
        </span>
        <p className="studio-glass-system-note hidden type-ui-meta text-[var(--muted-foreground)]">
          Your browser or system settings make the glass opaque.
        </p>
      </PopoverPanel>
    </Popover>
  );
}

function DeviceHardwareShell({
  platform,
  children,
}: {
  platform: 'ios' | 'android';
  children: React.ReactNode;
}) {
  if (platform === 'ios') {
    return (
      <div className="mobile-frame relative w-[392px] h-[844px] rounded-[54px] p-[10px] bg-gradient-to-b from-[#3A3D45] via-[#1E2026] to-[#2E3138] shadow-[0_30px_80px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.28)] shrink-0">
        {/* Side Hardware Buttons */}
        <div className="absolute -left-[3px] top-[132px] w-[3px] h-8 rounded-l bg-[#4A4E58]" aria-hidden="true" />
        <div className="absolute -left-[3px] top-[184px] w-[3px] h-14 rounded-l bg-[#4A4E58]" aria-hidden="true" />
        <div className="absolute -left-[3px] top-[252px] w-[3px] h-14 rounded-l bg-[#4A4E58]" aria-hidden="true" />
        <div className="absolute -right-[3px] top-[200px] w-[3px] h-20 rounded-r bg-[#4A4E58]" aria-hidden="true" />

        {/* Screen Viewport */}
        <div className="relative w-full h-full rounded-[45px] overflow-hidden bg-ds-dark-1 ring-1 ring-black">
          {/* iOS Status Bar + Dynamic Island */}
          <div className="pointer-events-none absolute top-0 inset-x-0 h-11 px-7 flex items-center justify-between z-50 type-ui-meta font-semibold text-current mix-blend-difference" aria-hidden="true">
            <span className="font-mono-tabular text-white">9:41</span>
            <span className="font-mono-tabular text-white">5G · 100%</span>
          </div>
          <div
            className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-[116px] h-[31px] rounded-full bg-black z-50 flex items-center justify-end px-3 shadow-md ring-1 ring-white/10"
            aria-hidden="true"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
          </div>

          <div className="h-full w-full overflow-hidden relative">{children}</div>

          {/* iOS Home Indicator */}
          <div
            className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-white/35 z-50"
            aria-hidden="true"
          />
        </div>
      </div>
    );
  }

  // Android 16 Pixel Pro Hardware Shell
  return (
    <div className="mobile-frame relative w-[400px] h-[848px] rounded-[40px] p-[8px] bg-gradient-to-b from-[#2C3036] via-[#171A1F] to-[#262A30] shadow-[0_30px_80px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.2)] shrink-0">
      {/* Right-edge Pixel Power + Volume Rocker */}
      <div className="absolute -right-[3px] top-[168px] w-[3px] h-12 rounded-r bg-[#454A54]" aria-hidden="true" />
      <div className="absolute -right-[3px] top-[236px] w-[3px] h-20 rounded-r bg-[#454A54]" aria-hidden="true" />

      <div className="relative w-full h-full rounded-[33px] overflow-hidden bg-ds-dark-1 ring-1 ring-black">
        {/* Android Status Bar + Centered Pinhole Camera */}
        <div className="pointer-events-none absolute top-0 inset-x-0 h-9 px-5 flex items-center justify-between z-50 type-ui-meta font-medium text-white mix-blend-difference" aria-hidden="true">
          <span className="font-mono-tabular">09:41</span>
          <span className="font-mono-tabular">5G · 98%</span>
        </div>
        <div
          className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-black ring-1 ring-white/15 z-50"
          aria-hidden="true"
        />

        <div className="h-full w-full overflow-hidden relative">{children}</div>

        {/* Android 16 Gesture Handle */}
        <div
          className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full bg-white/30 z-50"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function AluxDeviceStudio({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const router = useRouter();
  const [scheme, setScheme] = useDeviceScheme();
  const [glassEffect, setGlassEffect] = useDeviceGlassEffect();
  const [navTransparency, setNavTransparency] = useNavbarTransparency();
  // The site's language is not in a prototype's address, so the way back to
  // the case study uses the language the visitor last read the site in.
  const [locale, setLocale] = useState('en');
  // The second device's address, fixed when compare opens: after that the two
  // devices follow each other by message, without reloading.
  const [siblingSrc, setSiblingSrc] = useState<string | null>(null);
  // The presentation mode is only knowable in the browser (query string and
  // viewport width). Until it is known the prototype is not rendered at all, so
  // the app mounts exactly once, in the right wrapper, instead of mounting in
  // every wrapper and hiding the spares with CSS.
  const [mode, setMode] = useState<'pending' | 'embed' | 'framed' | 'phone' | 'studio'>('pending');
  const [compareSideBySide, setCompareSideBySide] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  // The drawn phone is 848px tall. On a laptop that is more than the window
  // has, and the app's tab bar would sit below the fold; the device is scaled
  // down to fit instead, never up.
  const bar = useRef<HTMLElement>(null);
  const [fit, setFit] = useState(1);
  const [studioScrolled, setStudioScrolled] = useState(false);

  useEffect(() => {
    if (mode !== 'studio') return;
    const measure = () => {
      const available = window.innerHeight - (bar.current?.offsetHeight ?? 60) - 48 - (compareSideBySide ? 40 : 0);
      setFit(Math.max(0.5, Math.min(1, available / 848)));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [mode, compareSideBySide]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('locale');
      if (isLocale(stored)) setLocale(stored);
    } catch {
      // Storage unavailable: English.
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === '1') {
      // `chrome=frame`: the page around this one already draws the hardware.
      setMode(params.get('chrome') === 'frame' ? 'framed' : 'embed');
      return;
    }
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const sync = () => setMode(desktopQuery.matches ? 'studio' : 'phone');
    sync();
    desktopQuery.addEventListener('change', sync);
    return () => desktopQuery.removeEventListener('change', sync);
  }, []);

  const platform: 'ios' | 'android' = pathname.includes('/android') ? 'android' : 'ios';
  const siblingPlatform: 'ios' | 'android' = platform === 'ios' ? 'android' : 'ios';
  const showsIos = platform === 'ios' || compareSideBySide;

  useEffect(() => {
    if (mode !== 'studio' || !showsIos) return;
    const sync = () => setStudioScrolled(window.scrollY > 6);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, [mode, showsIos]);

  const studioMeta = useMemo<AppStudioMeta>(() => {
    if (pathname.includes('market-intelligence')) return APP_STUDIO_CATALOG['market-intelligence'];
    if (pathname.includes('jobseeking')) return APP_STUDIO_CATALOG.jobseeking;
    return APP_STUDIO_CATALOG.workflow;
  }, [pathname]);

  const siblingHref = `/mobile/${studioMeta.slug}/${siblingPlatform}`;
  const caseStudyHref = `/${locale}${studioMeta.caseStudyPath}`;
  const title = `${studioMeta.product} · ${studioMeta.name}`;
  const appearanceControls = (
    <GlassAppearanceControls
      glassEffect={glassEffect}
      onGlassChange={setGlassEffect}
      transparency={navTransparency}
      onTransparencyChange={setNavTransparency}
    />
  );
  const navStyle = { '--user-navbar-opacity': navbarOpacity(navTransparency) } as React.CSSProperties;

  // Switching platform keeps the visitor's place: the tab, the scheme and
  // anything else the app keeps in the address travel with the link.
  const switchTo = (target: 'ios' | 'android') => (event: React.MouseEvent) => {
    event.preventDefault();
    setCompareSideBySide(false);
    router.push(`/mobile/${studioMeta.slug}/${target}${currentDeviceQuery()}`);
  };

  const toggleCompare = () => {
    setCompareSideBySide((on) => {
      if (!on) {
        const query = currentDeviceQuery();
        setSiblingSrc(`${siblingHref}?embed=1&chrome=frame${query ? `&${query.slice(1)}` : ''}`);
      }
      return !on;
    });
  };

  const present = (presentation: DevicePresentation, node: React.ReactNode) => (
    <DevicePresentationContext.Provider value={presentation}>{node}</DevicePresentationContext.Provider>
  );

  if (mode === 'pending') {
    return (
      <BrandLoader
        size="xl"
        tone="foreground"
        label="Loading Alux Device Studio"
        className="theme-dark min-h-dvh w-full bg-[var(--surface-0)]"
      />
    );
  }

  // The second device in compare mode: the studio around it draws the hardware,
  // so the app takes the same safe areas as the first device and draws nothing.
  if (mode === 'framed') {
    return (
      <div className="mobile-frame w-full h-[100dvh] overflow-hidden relative">
        <style>{`
          footer, #back-to-top, .translation-badge-container { display: none !important; }
          .mobile-frame * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
          .mobile-frame *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
        `}</style>
        {present('frame', children)}
      </div>
    );
  }

  // Embedded inside case study iframe -> render pure edge-to-edge screen with status bar chrome
  if (mode === 'embed') {
    return (
      <div className="mobile-frame w-full h-[100dvh] overflow-hidden relative bg-background text-foreground font-sans">
        <style>{`
          footer, #back-to-top, .translation-badge-container { display: none !important; }
          .mobile-frame * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
          .mobile-frame *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
        `}</style>
        {platform === 'ios' ? (
          <div
            className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[108px] h-[28px] rounded-full bg-black z-50 flex items-center justify-end px-2.5 ring-1 ring-white/10"
            aria-hidden="true"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
          </div>
        ) : (
          <div
            className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-black ring-1 ring-white/15 z-50"
            aria-hidden="true"
          />
        )}
        {present('embed', children)}
      </div>
    );
  }

  return (
    <div
      className="device-studio min-h-screen w-full bg-[#07080F] text-slate-100 flex flex-col font-sans"
      data-glass={showsIos ? glassEffect : undefined}
      style={showsIos ? navStyle : undefined}
    >
      <style>{`
        footer, #back-to-top, .translation-badge-container { display: none !important; }
        .mobile-frame * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
        .mobile-frame *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
      `}</style>

      {/* Studio control bar. Hidden on a phone, where the app is full-screen and
          the floating pill below takes its place. Labels shorten as the window
          narrows, and the bar wraps rather than overflow. */}
      <header
        ref={bar}
        data-scrolled={studioScrolled}
        className="device-studio-bar hidden md:flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 lg:px-6 py-2.5 border-b border-white/10 bg-[#0D101B]/90 backdrop-blur-xl sticky top-0 z-50"
      >
        <div className="flex items-center gap-3 min-w-0">
          <Link href={caseStudyHref} className={`${CONTROL} ${CONTROL_IDLE}`}>
            <Icon name="arrow_back" size="xs" />
            <span>Case study</span>
          </Link>
          <div className="h-4 w-px bg-white/10" aria-hidden="true" />
          <div className="min-w-0">
            <div className="type-kicker text-violet-300">Alux Device Studio</div>
            <h1 className="type-ui-label text-white truncate">{title}</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Platform. A link, so it can be opened in a new tab; it keeps the visitor's place. */}
          <nav aria-label="Platform" className={GROUP}>
            {(['ios', 'android'] as const).map((target) => {
              const current = platform === target && !compareSideBySide;
              return (
                <Link
                  key={target}
                  href={`/mobile/${studioMeta.slug}/${target}`}
                  onClick={switchTo(target)}
                  aria-current={current ? 'page' : undefined}
                  className={`${SEGMENT} ${current ? 'bg-violet-600 text-white shadow' : SEGMENT_IDLE}`}
                >
                  <Icon name={target} size="xs" />
                  <span>{target === 'ios' ? 'iOS' : 'Android'}</span>
                  <span className="hidden 2xl:inline text-white/70">{target === 'ios' ? '26 · Liquid Glass' : '16 · Material 3'}</span>
                </Link>
              );
            })}
          </nav>

          {/* Light and dark for the app in the frame. The studio around it keeps the site's theme. */}
          <div role="radiogroup" aria-label="App appearance" className={GROUP}>
            {(['light', 'dark'] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={scheme === option}
                onClick={() => setScheme(option)}
                className={`${SEGMENT} cursor-pointer ${scheme === option ? 'bg-white/15 text-white shadow' : SEGMENT_IDLE}`}
              >
                <Icon name={option === 'light' ? 'light_mode' : 'dark_mode'} size="xs" />
                <span className="max-lg:sr-only">{option === 'light' ? 'Light' : 'Dark'}</span>
              </button>
            ))}
          </div>

          {mode === 'studio' && showsIos && appearanceControls}

          <button
            type="button"
            onClick={toggleCompare}
            aria-pressed={compareSideBySide}
            className={`hidden xl:inline-flex ${CONTROL} cursor-pointer ${
              compareSideBySide ? 'bg-violet-500/20 border-violet-400 text-violet-100' : CONTROL_IDLE
            }`}
          >
            <Icon name="contrast" size="xs" />
            <span>{compareSideBySide ? 'Single device' : 'Compare'}</span>
          </button>

          {studioMeta.desktopAppPath && (
            <Link href={`/${locale}${studioMeta.desktopAppPath}`} className={`${CONTROL} ${CONTROL_IDLE}`}>
              <Icon name="laptop_windows" size="xs" />
              <span className="max-lg:sr-only">Web portal</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            aria-pressed={showNotes}
            aria-controls="studio-notes"
            className={`${CONTROL} cursor-pointer ${showNotes ? 'bg-amber-500/20 border-amber-400/50 text-amber-100' : CONTROL_IDLE}`}
          >
            <Icon name="lightbulb" size="xs" />
            <span className="max-lg:sr-only">UX notes</span>
          </button>
          <button
            type="button"
            onClick={replayTour}
            className={`${CONTROL} ${CONTROL_IDLE} cursor-pointer`}
          >
            <Icon name="refresh" size="xs" />
            <span className="max-lg:sr-only">Tour</span>
          </button>
        </div>
      </header>

      {/* Real Phone View (< 768px): Pure 100dvh Native Edge-to-Edge Experience */}
      {mode === 'phone' && (
        <div className="mobile-frame w-full h-[100dvh] overflow-hidden relative bg-background text-foreground">
          {present('phone', children)}
          {/* The way out, and the other platform: compare mode's equivalent on a phone (§7). */}
          <nav
            aria-label="Device Studio"
            className="device-studio-bar fixed left-1/2 -translate-x-1/2 z-[70] flex items-center gap-1 p-1 rounded-full bg-black/75 text-white border border-white/15 backdrop-blur-md shadow-lg"
            style={{ top: 'calc(env(safe-area-inset-top, 0px) + 4px)' }}
          >
            <Link
              href={caseStudyHref}
              className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full type-ui-meta font-semibold whitespace-nowrap hover:bg-white/10"
            >
              <Icon name="arrow_back" size="xs" />
              <span className="max-[360px]:sr-only">Case study</span>
            </Link>
            <Link
              href={siblingHref}
              onClick={switchTo(siblingPlatform)}
              className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full type-ui-meta font-semibold bg-white/15 hover:bg-white/25"
            >
              <Icon name={siblingPlatform} size="xs" />
              <span>{siblingPlatform === 'ios' ? 'iOS' : 'Android'}</span>
            </Link>
            {platform === 'ios' && appearanceControls}
          </nav>
        </div>
      )}

      {/* Desktop Studio Stage (>= 768px) */}
      {mode === 'studio' && (
        <main className="isolate flex flex-1 flex-wrap items-center justify-center gap-8 px-6 py-6 overflow-x-auto">
          {/* Primary Active Device */}
          <div className="flex flex-col items-center gap-3">
            {compareSideBySide && <span className={DEVICE_LABEL}>{DEVICE_NAMES[platform]}</span>}
            <div style={{ zoom: fit }}>
              <DeviceHardwareShell platform={platform}>{present('frame', children)}</DeviceHardwareShell>
            </div>
          </div>

          {/* Optional Live Sibling OS Comparison Device */}
          {compareSideBySide && (
            <div className="hidden xl:flex flex-col items-center gap-3">
              <span className={DEVICE_LABEL}>{DEVICE_NAMES[siblingPlatform]}</span>
              <div style={{ zoom: fit }}>
                <DeviceHardwareShell platform={siblingPlatform}>
                  <iframe
                    src={siblingSrc ?? `${siblingHref}?embed=1&chrome=frame`}
                    title={`${title} (${siblingPlatform === 'ios' ? 'iOS' : 'Android'})`}
                    data-device-sync
                    className="w-full h-full border-0"
                  />
                </DeviceHardwareShell>
              </div>
            </div>
          )}

          {/* Design rationale, beside the device where there is room and under it where there is not. */}
          {showNotes && (
            <aside
              id="studio-notes"
              aria-label="UX notes"
              className="w-80 max-w-full shrink-0 rounded-3xl bg-[#111524] border border-white/12 p-6 space-y-4 self-center shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="type-kicker text-violet-300">Design rationale</span>
                <button
                  type="button"
                  onClick={() => setShowNotes(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
                  aria-label="Close UX notes"
                >
                  <Icon name="close" size="xs" />
                </button>
              </div>
              <h2 className="type-ui-title text-white">{title}</h2>
              <ol className="space-y-3">
                {studioMeta.uxNotes.map((note, idx) => (
                  <li key={note.title} className="rounded-2xl bg-white/[0.04] border border-white/8 p-3.5 space-y-1">
                    <h3 className="type-ui-meta font-bold text-violet-200">
                      <span className="font-mono-tabular" aria-hidden="true">
                        0{idx + 1} ·{' '}
                      </span>
                      {note.title}
                    </h3>
                    <p className="type-ui-meta text-slate-200 leading-relaxed">{note.detail}</p>
                  </li>
                ))}
              </ol>
            </aside>
          )}
        </main>
      )}
    </div>
  );
}
