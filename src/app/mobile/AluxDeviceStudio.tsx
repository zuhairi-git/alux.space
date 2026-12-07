'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Icon from '@/components/ui/Icon';
import { isLocale } from '@/i18n';
import { DevicePresentationContext, type DevicePresentation } from './kit/DeviceApp';
import { REPLAY_TOUR_EVENT } from './kit/DeviceTour';
import { currentDeviceQuery, useDeviceScheme } from './kit/state';

export const REPLAY_MOBILE_INTRO_EVENT = REPLAY_TOUR_EVENT;

interface AppStudioMeta {
  slug: 'workflow' | 'market-intelligence' | 'jobseeking';
  name: string;
  /** The product's own name inside the frame, once the app has one (§5.4). */
  product?: string;
  /** Built on the device kit: follows light and dark, keeps its state in the address. */
  kit?: boolean;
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
    kit: true,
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
    caseStudyPath: '/portfolio/market-intelligence',
    uxNotes: [
      {
        title: 'Zero-Hallucination Citation UX',
        detail: 'Earnings & macro answers attach SEC 10-K and transcript badges directly underneath synthesized numbers.',
      },
      {
        title: 'Scrubbable Crosshair Charts',
        detail: 'Touch/cursor scrubbing reveals exact tabular price points without occluding the sparkline curve.',
      },
      {
        title: 'High-Density Mobile Hierarchy',
        detail: 'Balances institutional density with thumb-friendly alert creation and clean visual contrast.',
      },
    ],
  },
  jobseeking: {
    slug: 'jobseeking',
    name: 'Career Coach & Job Seeker',
    caseStudyPath: '/portfolio/jobseeking',
    uxNotes: [
      {
        title: 'Explainable Match Scoring',
        detail: 'Breaks down the "94% Match" badge into skills, commute distance, and shift fit to build applicant trust.',
      },
      {
        title: '1-Tap Editable Smart Apply',
        detail: 'Pre-drafts a tailored cover note from user CV skills while keeping the human fully in control before send.',
      },
      {
        title: 'Conversational Career Coach',
        detail: 'Supports role-specific interview rehearsal and instant CV gap analysis on the go.',
      },
    ],
  },
};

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
          <div className="pointer-events-none absolute top-0 inset-x-0 h-11 px-7 flex items-center justify-between z-50 text-[12px] font-semibold tracking-tight text-current mix-blend-difference">
            <span className="font-mono-tabular text-white">9:41</span>
            <span className="text-[11px] font-mono-tabular text-white">5G · 100%</span>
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
        <div className="pointer-events-none absolute top-0 inset-x-0 h-9 px-5 flex items-center justify-between z-50 text-[11px] font-medium text-white mix-blend-difference">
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
  const [mode, setMode] = useState<'pending' | 'embed' | 'phone' | 'studio'>('pending');
  const [compareSideBySide, setCompareSideBySide] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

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
      setMode('embed');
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

  const studioMeta = useMemo<AppStudioMeta>(() => {
    if (pathname.includes('market-intelligence')) return APP_STUDIO_CATALOG['market-intelligence'];
    if (pathname.includes('jobseeking')) return APP_STUDIO_CATALOG.jobseeking;
    return APP_STUDIO_CATALOG.workflow;
  }, [pathname]);

  const siblingHref = `/mobile/${studioMeta.slug}/${siblingPlatform}`;
  const caseStudyHref = `/${locale}${studioMeta.caseStudyPath}`;
  const title = studioMeta.product ? `${studioMeta.product} · ${studioMeta.name}` : studioMeta.name;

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
        setSiblingSrc(`${siblingHref}?embed=1${query ? `&${query.slice(1)}` : ''}`);
      }
      return !on;
    });
  };

  const present = (presentation: DevicePresentation, node: React.ReactNode) => (
    <DevicePresentationContext.Provider value={presentation}>{node}</DevicePresentationContext.Provider>
  );

  if (mode === 'pending') {
    return <div className="min-h-screen w-full bg-[#07080F]" aria-busy="true" />;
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
    <div className="min-h-screen w-full bg-[#07080F] text-slate-100 flex flex-col font-sans">
      <style>{`
        footer, #back-to-top, .translation-badge-container { display: none !important; }
        .mobile-frame * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
        .mobile-frame *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
      `}</style>

      {/* Desktop Studio Control Bar (Hidden on actual mobile devices for native 100dvh PWA feel) */}
      <header className="hidden md:flex items-center justify-between gap-4 px-6 py-3 border-b border-white/10 bg-[#0D101B]/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Link
            href={caseStudyHref}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
          >
            <Icon name="arrow_back" size="xs" />
            <span>Case Study</span>
          </Link>
          <div className="h-4 w-px bg-white/10" />
          <div>
            <div className="type-kicker text-violet-300">Alux Device Studio</div>
            <div className="type-ui-label text-white">{title}</div>
          </div>
        </div>

        {/* Live Platform Switcher + Side-by-Side Compare */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10">
            <Link
              href={`/mobile/${studioMeta.slug}/ios`}
              onClick={switchTo('ios')}
              aria-current={platform === 'ios' && !compareSideBySide ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                platform === 'ios' && !compareSideBySide
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Icon name="ios" size="xs" />
              <span>iOS 26 Liquid Glass</span>
            </Link>
            <Link
              href={`/mobile/${studioMeta.slug}/android`}
              onClick={switchTo('android')}
              aria-current={platform === 'android' && !compareSideBySide ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                platform === 'android' && !compareSideBySide
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Icon name="android" size="xs" />
              <span>Android 16 M3 Expressive</span>
            </Link>
          </div>

          {/* Light and dark for the app in the frame. The studio around it keeps the site's theme. */}
          {studioMeta.kit && (
            <div
              role="radiogroup"
              aria-label="App appearance"
              className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10"
            >
              {(['light', 'dark'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={scheme === option}
                  onClick={() => setScheme(option)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    scheme === option ? 'bg-white/15 text-white shadow' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon name={option === 'light' ? 'light_mode' : 'dark_mode'} size="xs" />
                  <span>{option === 'light' ? 'Light' : 'Dark'}</span>
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={toggleCompare}
            aria-pressed={compareSideBySide}
            className={`hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              compareSideBySide
                ? 'bg-violet-500/20 border-violet-400 text-violet-200'
                : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
            }`}
          >
            <Icon name="contrast" size="xs" />
            <span>{compareSideBySide ? 'Single Device' : 'Compare iOS + Android'}</span>
          </button>

          {studioMeta.desktopAppPath && (
            <Link
              href={`/${locale}${studioMeta.desktopAppPath}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
            >
              <Icon name="laptop_windows" size="xs" />
              <span>Web Portal</span>
            </Link>
          )}
        </div>

        {/* UX Notes & Intro Tour Replay */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            aria-pressed={showNotes}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              showNotes
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
            }`}
          >
            <Icon name="lightbulb" size="xs" />
            <span>UX Notes</span>
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent(REPLAY_MOBILE_INTRO_EVENT))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <Icon name="refresh" size="xs" />
            <span>Tour</span>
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
            className="fixed left-1/2 -translate-x-1/2 z-[70] flex items-center gap-1 p-1 rounded-full bg-black/75 text-white border border-white/15 backdrop-blur-md shadow-lg"
            style={{ top: 'calc(env(safe-area-inset-top, 0px) + 4px)' }}
          >
            <Link
              href={caseStudyHref}
              className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full type-ui-meta font-semibold whitespace-nowrap hover:bg-white/10"
            >
              <Icon name="arrow_back" size="xs" />
              <span>Case study</span>
            </Link>
            <Link
              href={siblingHref}
              onClick={switchTo(siblingPlatform)}
              className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full type-ui-meta font-semibold bg-white/15 hover:bg-white/25"
            >
              <Icon name={siblingPlatform} size="xs" />
              <span>{siblingPlatform === 'ios' ? 'iOS' : 'Android'}</span>
            </Link>
          </nav>
        </div>
      )}

      {/* Desktop Studio Stage (>= 768px) */}
      {mode === 'studio' && (
      <div className="flex flex-1 items-center justify-center gap-8 px-6 py-8 overflow-x-auto">
        {/* Primary Active Device */}
        <div className="flex flex-col items-center gap-3">
          {compareSideBySide && (
            <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-white">
              {platform === 'ios' ? 'iPhone 17 Pro · iOS 26 Liquid Glass' : 'Pixel 10 Pro · Android 16 M3 Expressive'}
            </span>
          )}
          <DeviceHardwareShell platform={platform}>{present('frame', children)}</DeviceHardwareShell>
        </div>

        {/* Optional Live Sibling OS Comparison Device */}
        {compareSideBySide && (
          <div className="hidden xl:flex flex-col items-center gap-3">
            <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-white">
              {siblingPlatform === 'ios'
                ? 'iPhone 17 Pro · iOS 26 Liquid Glass'
                : 'Pixel 10 Pro · Android 16 M3 Expressive'}
            </span>
            <DeviceHardwareShell platform={siblingPlatform}>
              <iframe
                src={siblingSrc ?? `${siblingHref}?embed=1`}
                title={`${title} (${siblingPlatform})`}
                data-device-sync
                className="w-full h-full border-0"
              />
            </DeviceHardwareShell>
          </div>
        )}

        {/* Collapsible UX Architecture Notes Drawer */}
        {showNotes && (
          <aside className="w-80 shrink-0 rounded-3xl bg-[#111524] border border-white/12 p-6 space-y-4 self-center shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="type-kicker text-violet-300">Design Rationale</span>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
                aria-label="Close UX notes"
              >
                <Icon name="close" size="xs" />
              </button>
            </div>
            <h2 className="type-ui-title text-white">{title}</h2>
            <div className="space-y-3">
              {studioMeta.uxNotes.map((note, idx) => (
                <div
                  key={note.title}
                  className="rounded-2xl bg-white/[0.04] border border-white/8 p-3.5 space-y-1"
                >
                  <div className="text-xs font-bold text-violet-300">
                    0{idx + 1} · {note.title}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{note.detail}</p>
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
      )}
    </div>
  );
}
