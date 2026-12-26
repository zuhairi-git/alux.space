'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CAPTION } from './caption';

/**
 * Copies a token name. The whole sample is the button, so it can be hit with a
 * finger; the hint appears on hover and on keyboard focus.
 */
export default function CopyButton({
  text,
  className = '',
  children,
}: {
  text: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // Clipboard access was refused; the name stays readable in the tooltip.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      title={`Copy ${text}`}
      className={`group cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] ${className}`}
    >
      {children}
      <span
        className={`type-ui-meta font-mono transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${CAPTION} ${
          copied ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {copied ? 'copied' : 'copy'}
      </span>
    </button>
  );
}
