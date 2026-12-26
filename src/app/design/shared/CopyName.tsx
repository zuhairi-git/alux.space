'use client';

import React, { useEffect, useRef, useState } from 'react';

/** The name of a token or class. Clicking it copies it, and marks it for a moment. */
export default function CopyName({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(name);
    } catch {
      return; // Clipboard access was refused. The name is still there to select.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy"
      className="type-ui-data inline-flex min-h-11 cursor-pointer items-center gap-2 text-start lg:min-h-8"
    >
      <span dir="ltr" className="mark-sweep">
        {name}
      </span>
      <span role="status">{copied && 'copied'}</span>
    </button>
  );
}
