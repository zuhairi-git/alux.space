'use client';

import { useSyncExternalStore } from 'react';
import { triggerCommandMenu } from './command-menu-event';

const noopSubscribe = () => () => {};

function isApplePlatform() {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform || nav.platform || nav.userAgent;
  return /mac|iphone|ipad|ipod/i.test(platform);
}

/**
 * The word that opens the command menu, with its shortcut where there is a
 * keyboard: Command K on Apple platforms, Ctrl K elsewhere. The server render
 * (and hydration) uses the first, then the client corrects it.
 */
export default function SearchTrigger({ label }: { label: string }) {
  const shortcut = useSyncExternalStore(
    noopSubscribe,
    () => (isApplePlatform() ? '⌘K' : 'Ctrl K'),
    () => '⌘K',
  );

  return (
    <button
      type="button"
      onClick={triggerCommandMenu}
      aria-keyshortcuts="Meta+K Control+K"
      className="inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap"
    >
      {/* One line of text, so the word and its shortcut share a baseline. */}
      <span>
        <span className="mark-sweep">{label}</span>
        {/* The space is on a wrapper: kbd itself always reads left to right. */}
        <span className="ms-2 inline-block [@media(hover:none)]:hidden">
          <kbd aria-hidden="true" className="font-[inherit] type-ui-meta text-[var(--muted-foreground)]">
            {shortcut}
          </kbd>
        </span>
      </span>
    </button>
  );
}
