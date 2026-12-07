'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState, useCallback, Suspense, useMemo, useRef } from 'react';
import ThemeSwitch from '@/components/ThemeSwitch';
import Icon from '@/components/ui/Icon';

/* ── Sidebar nav structure ──────────────────────────────── */

interface NavItem {
  label: string;
  /** For hash sections on /design: just the key, e.g. 'colors'. For pages: full path. */
  section?: string;
  href?: string;
  icon: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const sidebarNav: NavGroup[] = [
  {
    title: 'Foundations',
    items: [
      { label: 'Backgrounds', section: 'backgrounds', icon: 'wallpaper' },
      { label: 'Colors',      section: 'colors',      icon: 'palette' },
      { label: 'Text Colors', section: 'text-colors', icon: 'format_color_text' },
      { label: 'Gradients',   section: 'gradients',   icon: 'gradient' },
      { label: 'Motion',      section: 'motion',      icon: 'animation' },
      { label: 'Radius',      section: 'radius',      icon: 'rounded_corner' },
      { label: 'Shadows',     section: 'shadows',     icon: 'layers' },
      { label: 'Spacing',     section: 'spacing',     icon: 'space_bar' },
      { label: 'Typography',  href: '/design/typography', icon: 'text_fields' },
    ],
  },
  {
    title: 'Components',
    items: [
      { label: 'Alerts',          section: 'alerts',          icon: 'notification_important' },
      { label: 'Animations',      section: 'animations',      icon: 'motion_photos_auto' },
      { label: 'Avatars',         section: 'avatars',         icon: 'account_circle' },
      { label: 'Badges',          section: 'badges',          icon: 'label' },
      { label: 'Breadcrumbs',     section: 'breadcrumbs',     icon: 'more_horiz' },
      { label: 'Buttons',         section: 'buttons',         icon: 'smart_button' },
      { label: 'Chapter Divider', section: 'chapter-divider', icon: 'format_list_numbered' },
      { label: 'Code Snippet',    section: 'code-snippet',    icon: 'code' },
      { label: 'Dividers',        section: 'dividers',        icon: 'horizontal_rule' },
      { label: 'Icons',           section: 'icons',           icon: 'emoji_symbols' },
      { label: 'Inputs',          section: 'inputs',          icon: 'text_fields' },
      { label: 'Logo',            section: 'logo',            icon: 'branding_watermark' },
      { label: 'Modals',          section: 'modals',          icon: 'open_in_new' },
      { label: 'Podcast Player',  section: 'podcast-player',  icon: 'podcasts' },
      { label: 'Progress',        section: 'progress',        icon: 'donut_large' },
      { label: 'Quotes',          section: 'quotes',          icon: 'format_quote' },
      { label: 'Testimonials',     section: 'testimonials',    icon: 'chat_bubble' },
      { label: 'Selects',         section: 'selects',         icon: 'arrow_drop_down_circle' },
      { label: 'Skeletons',       section: 'skeletons',       icon: 'hourglass_empty' },
      { label: 'Tabs',            section: 'tabs',            icon: 'tab' },
      { label: 'Text',            section: 'text',            icon: 'title' },
      { label: 'Toggles',         section: 'toggles',         icon: 'toggle_on' },
      { label: 'Tooltips',        section: 'tooltips',        icon: 'info' },
    ],
  },
  {
    title: 'Cards',
    items: [
      { label: 'Content',  section: 'cards-content',   icon: 'apps' },
      { label: 'Media',    section: 'cards-media',     icon: 'perm_media' },
      { label: 'Surface',  section: 'cards-surface',   icon: 'dashboard' },
      { label: 'Timeline', section: 'cards-timeline',  icon: 'view_timeline' },
    ],
  },
  {
    title: 'Registry',
    items: [
      { label: 'Accessibility', section: 'a11y',       icon: 'accessibility_new' },
      { label: 'Composite',     section: 'composite',  icon: 'view_module' },
      { label: 'Layout',        section: 'layout',     icon: 'grid_view' },
      { label: 'Primitives',    section: 'primitives', icon: 'widgets' },
      { label: 'Section-Level', section: 'section',    icon: 'view_agenda' },
    ],
  },
  {
    title: 'Governance',
    items: [
      { label: 'Contributing',  section: 'contributing',  icon: 'handshake' },
      { label: 'Conventions',   section: 'conventions',   icon: 'gavel' },
      { label: 'Lint Rules',    section: 'lint-rules',    icon: 'rule' },
    ],
  },
];

/* ── Inner layout (needs Suspense for useSearchParams) ── */

function DesignLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeSection = searchParams.get('s') ?? '';
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewDir, setPreviewDir] = useState<'ltr' | 'rtl'>('ltr');
  const searchRef = useRef<HTMLInputElement>(null);

  // Filtered groups when searching
  const filteredGroups = useMemo(() => {
    if (!searchQuery.trim()) return sidebarNav;
    const q = searchQuery.toLowerCase();
    return sidebarNav
      .map(group => ({
        ...group,
        items: group.items.filter(item => item.label.toLowerCase().includes(q)),
      }))
      .filter(group => group.items.length > 0);
  }, [searchQuery]);

  const totalMatches = filteredGroups.reduce((n, g) => n + g.items.length, 0);

  const normalizedPathname = pathname.replace(/\/$/, '');

  const isActiveLink = useCallback(
    (item: NavItem) => {
      if (item.href) return normalizedPathname.endsWith(item.href.replace(/\/$/, ''));
      if (item.section) return normalizedPathname.endsWith('/design') && activeSection === item.section;
      return false;
    },
    [normalizedPathname, activeSection],
  );

  const handleNavClick = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return (
    <div className="h-screen flex flex-col">

      {/* Mobile header */}
      <div className="lg:hidden shrink-0 flex items-center gap-3 px-4 py-3 border-b border-[var(--card-border)] bg-[var(--background)]">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-lg hover:bg-foreground/8 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Icon name={sidebarOpen ? 'close' : 'menu'} className="text-xl" />
        </button>
        {/* A label, not a heading: each design page has its own h1. */}
        <p className="font-heading text-lg font-bold flex-1" style={{ textShadow: 'none' }}>
          Design System
        </p>
        <Link href="/" className="p-1.5 rounded-lg hover:bg-foreground/8 transition-colors opacity-60 hover:opacity-100" aria-label="Back to site">
          <Icon name="home" className="text-xl" />
        </Link>
        <ThemeSwitch />
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar — fixed height, independent scroll */}
        <aside
          className={`
            fixed inset-y-0 start-0 z-30 w-64 transform transition-transform duration-200 ease-out
            lg:relative lg:translate-x-0 lg:z-auto lg:shrink-0
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            flex flex-col border-e border-[var(--card-border)]
            bg-[var(--background)]
          `}
        >
          {/* Desktop header */}
          <div className="hidden lg:block shrink-0 px-5 pt-6 pb-3">
            <Link href="/design" className="block" onClick={handleNavClick}>
              <span className="editorial-kicker">ALUX FOUNDATIONS 2.0</span>
              <p className="font-heading text-xl font-bold mt-0.5" style={{ textShadow: 'none' }}>
                Design System Studio
              </p>
              <p className="text-xs opacity-60 mt-1">Paper · Obsidian · Cosmic · RTL</p>
            </Link>
            <div className="mt-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPreviewDir((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}
                className="font-mono-tabular type-ui-meta px-2.5 py-1 rounded-lg bg-foreground/[0.06] border border-[var(--card-border)] hover:border-primary/50 transition-colors cursor-pointer"
              >
                Dir: {previewDir.toUpperCase()}
              </button>
              <Link
                href="/en/portfolio/axiom"
                className="type-ui-meta px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-colors"
              >
                Axiom Study →
              </Link>
            </div>
          </div>

          {/* Search input */}
          <div className="shrink-0 px-3 pb-3">
            <div className="relative">
              <Icon name="search" className="absolute start-2.5 top-1/2 -translate-y-1/2 text-[length:var(--icon-size-sm)] opacity-40 pointer-events-none" />
              <input
                ref={searchRef}
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search components…"
                className="w-full ps-8 pe-8 py-1.5 text-sm rounded-lg bg-foreground/[0.06] border border-[var(--card-border)] placeholder:opacity-40 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-colors"
                aria-label="Search design system sections"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute end-2 top-1/2 -translate-y-1/2 type-ui-body opacity-40 hover:opacity-80 transition-opacity"
                  aria-label="Clear search"
                >
                  <Icon name="close" className="text-[length:var(--icon-size-sm)]" />
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="type-ui-meta opacity-40 mt-1 px-1">
                {totalMatches} result{totalMatches !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          {/* Nav groups — scrollable independently */}
          <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-1 space-y-5">
            {filteredGroups.map((group) => (
              <div key={group.title}>
                <span className="px-2 type-ui-meta font-semibold uppercase tracking-wider opacity-40">
                  {group.title}
                </span>
                <ul className="mt-1.5 space-y-0.5">
                  {group.items.map((item) => {
                    const active = isActiveLink(item);
                    const resolvedHref = item.href ?? `/design?s=${item.section}`;
                    return (
                      <li key={item.label}>
                        <Link
                          href={resolvedHref}
                          onClick={handleNavClick}
                          className={`
                            flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm transition-colors
                            ${active
                              ? 'bg-primary/10 text-primary font-medium'
                              : 'hover:bg-foreground/8 opacity-70 hover:opacity-100'
                            }
                          `}
                        >
                          <Icon name={item.icon} className="text-[length:var(--icon-size-md)]" />
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {/* Footer */}
            <div className="shrink-0 px-4 py-4 border-t border-[var(--card-border)]">
            <div className="flex items-center justify-between px-2.5">
              <Link
                href="/"
                className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-foreground/8 transition-colors"
                aria-label="Back to site"
              >
                <Icon name="home" className="text-[length:var(--icon-size-md)]" />
              </Link>
              <ThemeSwitch />
            </div>
            <p className="type-ui-meta opacity-30 px-2.5 mt-3">
              Tokens in <code>design-system/tokens.css</code>
            </p>
          </div>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content — scrollable independently */}
        <main dir={previewDir} className="flex-1 min-h-0 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ── Layout wrapper (Suspense boundary for searchParams) ── */

export default function DesignShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense>
      <DesignLayoutInner>{children}</DesignLayoutInner>
    </Suspense>
  );
}
