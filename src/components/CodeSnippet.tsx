'use client';

import React, { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';

interface CodeSnippetProps {
  code: string;
  language?: string;
}

/** A block of code on the neutral fill, with a button that copies it. Code reads left to right on every page. */
export default function CodeSnippet({ code, language = 'jsx' }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      return; // Clipboard access was refused. The code is still there to select.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div dir="ltr" className="bg-fill">
      <div className="flex items-center justify-between gap-4 px-4">
        <span className="type-ui-meta">{language}</span>
        <Button variant="tertiary" size="sm" onClick={copy}>
          <span role="status">{copied ? 'Copied' : 'Copy'}</span>
        </Button>
      </div>
      <pre tabIndex={0} className="type-ui-data overflow-x-auto px-4 pt-1 pb-5">
        <code>{code}</code>
      </pre>
    </div>
  );
}
