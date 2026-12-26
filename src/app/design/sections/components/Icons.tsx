'use client';

import React from 'react';
import Badge from '@/components/ui/Badge';
import Icon, { IconSurface } from '@/components/ui/Icon';
import Tooltip from '@/components/ui/Tooltip';
import { useTheme } from '@/context/ThemeContext';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';
import {
  ICON_GROUPS,
  ICON_RULES,
  ICON_SIZES,
  ICON_TONES,
  SURFACE_SIZES,
  SURFACE_TONES,
  THEME_ICONS,
} from './icon-samples';
import { IconPanel, IconSample } from './IconPanel';

const TILE_HOVER =
  'transition-colors hover:[background-color:color-mix(in_srgb,var(--primary)_14%,transparent)] hover:[border-color:color-mix(in_srgb,var(--primary)_22%,transparent)]';

function ThemeIcons({ theme }: { theme: string }) {
  return (
    <div className="space-y-3">
      {THEME_ICONS.map((item) => {
        const isActive = item.themeKey === theme;
        return (
          <div
            key={item.themeKey}
            className={`flex items-center justify-between rounded-xl border p-4 transition-colors ${
              isActive ? 'border-primary bg-primary/10' : 'border-[var(--card-border)] bg-[var(--background)]'
            }`}
          >
            <div className="flex items-center gap-3">
              <IconSurface
                name={item.icon}
                surfaceSize="sm"
                surfaceTone={isActive ? 'primary' : 'neutral'}
                shape="circle"
                tone={isActive ? 'inverse' : 'default'}
              />
              <div>
                <div className="type-ui-body font-medium">{item.label}</div>
                <div className="type-ui-meta text-muted-foreground">
                  {isActive ? 'Current theme token family' : 'Available theme mode icon'}
                </div>
              </div>
            </div>
            {isActive && <Badge variant="accent">Active</Badge>}
          </div>
        );
      })}
    </div>
  );
}

export default function IconsSection() {
  const { theme } = useTheme();

  return (
    <DemoSection
      code={`import { Icon, IconSurface } from '@/design-system';

<Icon name="home" size="md" tone="primary" />
<Icon name="light_mode" size="lg" tone="accent" variant="filled" />
<IconSurface name="palette" surfaceSize="md" surfaceTone="primary" />
<IconSurface name="dark_mode" surfaceSize="sm" surfaceTone="inverse" shape="circle" />`}
    >
      <div className="space-y-8">
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-from-bg)] p-5 max-sm:p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <h2 className="type-ui-body font-semibold">Shared Icon Standard</h2>
              <p className="max-w-2xl type-ui-body text-muted-foreground">
                Font Awesome glyphs now scale through semantic size tokens, and boxed icons can inherit theme-resolved
                tones through the shared IconSurface primitive.
              </p>
            </div>
            <Badge variant="outline">Current theme: {theme}</Badge>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {ICON_RULES.map((rule) => (
              <div key={rule.title} className="rounded-xl border border-[var(--card-border)] bg-[var(--background)] p-4">
                <h3 className="mb-2 type-ui-meta font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {rule.title}
                </h3>
                <p className="type-ui-body text-muted-foreground">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <IconPanel
            title="Semantic Size Scale"
            text="Use tokens instead of raw text classes for consistent glyph proportions."
            icon="photo_size_select_large"
          >
            <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))]">
              {ICON_SIZES.map((size) => (
                <IconSample key={size} title={size} caption={`size="${size}"`}>
                  <Icon name="stack_star" size={size} tone="primary" />
                </IconSample>
              ))}
            </div>
          </IconPanel>

          <IconPanel
            title="Icon Surface Scale"
            text="Use tokenized boxes when the icon needs balanced padding inside a background."
            icon="crop_square"
          >
            <div className="flex flex-wrap gap-3">
              {SURFACE_SIZES.map((size) => (
                <IconSample key={size} caption={`surfaceSize="${size}"`}>
                  <IconSurface name="token" surfaceSize={size} surfaceTone="primary" />
                </IconSample>
              ))}
            </div>
          </IconPanel>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <IconPanel
            title="Theme-Resolved Tones"
            text="These tones follow the active theme through semantic tokens."
            icon="colors"
            accent
          >
            <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))]">
              {ICON_TONES.map((tone) => (
                <IconSample key={tone} caption={`tone="${tone}"`} inverse={tone === 'inverse'}>
                  <Icon name="contrast" tone={tone} size="lg" />
                  <Icon name="contrast" tone={tone} variant="filled" size="lg" />
                </IconSample>
              ))}
            </div>
          </IconPanel>

          <IconPanel
            title="Theme Icons"
            text="Use system icons that match the active theme state without hard-coding color values."
            icon="routine"
          >
            <ThemeIcons theme={theme} />
          </IconPanel>
        </div>

        <IconPanel
          title="Boxed Icon Tones"
          text="Use surface tones when icons need a background, not ad hoc width, height, and text-size utilities."
          icon="deployed_code"
        >
          <div className="flex flex-wrap gap-3">
            {SURFACE_TONES.map((tone) => (
              <IconSample key={tone} caption={`surfaceTone="${tone}"`}>
                <IconSurface name="apps" surfaceSize="md" surfaceTone={tone} />
              </IconSample>
            ))}
          </div>
        </IconPanel>

        <div className="space-y-6">
          {ICON_GROUPS.map((group) => (
            <div key={group.label}>
              <DemoLabel>{group.label}</DemoLabel>
              <div className="flex flex-wrap gap-3">
                {group.icons.map((name) => (
                  <Tooltip key={name} text={name}>
                    <div className="cursor-default">
                      <IconSurface name={name} surfaceSize="sm" surfaceTone="neutral" className={TILE_HOVER} />
                    </div>
                  </Tooltip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DemoSection>
  );
}
