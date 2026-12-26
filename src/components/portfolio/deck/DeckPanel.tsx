'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Button from '@/components/ui/Button';

interface DeckPanelProps {
  label: string;
  children: (close: () => void) => React.ReactNode;
}

/**
 * A button in the control bar that opens a panel. It is a plain disclosure:
 * the panel follows its button in the page, so Tab goes straight into it.
 */
export default function DeckPanel({ label, children }: DeckPanelProps) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div
      ref={wrapper}
      className="static sm:relative"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        event.preventDefault();
        close();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !wrapper.current?.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Button
        ref={button}
        variant="tertiary"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {open && (
        <div
          id={id}
          data-deck-panel
          className="deck-panel absolute z-10 w-[min(28rem,100%)] overflow-y-auto overscroll-contain sm:w-[28rem]"
        >
          {children(close)}
        </div>
      )}
    </div>
  );
}
