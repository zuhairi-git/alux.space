'use client';

import { triggerCommandMenu } from './command-menu-event';

/** Opens the search (CommandMenu.tsx), which also answers to Command K and Ctrl K. An icon in the header, a word elsewhere. */
export default function SearchTrigger({ label, labelled = false, onOpen }: { label: string; labelled?: boolean; onOpen?: () => void }) {
  return (
    <button
      type="button"
      onClick={() => {
        onOpen?.();
        triggerCommandMenu();
      }}
      aria-keyshortcuts="Meta+K Control+K"
      aria-label={labelled ? undefined : label}
      title={labelled ? undefined : label}
      className="site-tool"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="m15 15 5 5" />
      </svg>
      {labelled && <span>{label}</span>}
    </button>
  );
}
