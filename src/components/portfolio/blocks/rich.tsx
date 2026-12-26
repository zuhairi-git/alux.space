import React from 'react';

/**
 * Text from a study with its two marks applied: **strong** and `code`.
 * Anything else is shown as written.
 */
export function rich(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-[var(--foreground)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={index} dir="ltr" className="rounded bg-[var(--surface-2)] px-1 py-0.5 type-ui-data">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

/** A short list inside a card, in the card's own size. */
export function Points({ items, icon }: { items: string[]; icon?: React.ReactNode }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 type-body-sm text-[var(--muted-foreground)]">
          {icon ?? (
            <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-[var(--project-accent)]" />
          )}
          <span className="min-w-0 wrap-anywhere">{rich(item)}</span>
        </li>
      ))}
    </ul>
  );
}
