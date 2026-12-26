'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Button, { ButtonIcon } from '@/components/ui/Button';

interface DeckPanelProps {
  label: string;
  icon: string;
  children: (close: () => void) => React.ReactNode;
}

/**
 * A button in the control bar that opens a panel. It is a plain disclosure:
 * the panel follows its button in the page, so Tab goes straight into it.
 */
export default function DeckPanel({ label, icon, children }: DeckPanelProps) {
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
        aria-label={label}
        onClick={() => setOpen(!open)}
        className="max-sm:min-w-11 max-sm:px-3"
        leftIcon={<ButtonIcon name={icon} />}
      >
        <span className="hidden sm:inline">{label}</span>
      </Button>
      {open && (
        <div
          id={id}
          data-deck-panel
          className="deck-panel surface-menu absolute z-10 w-[min(24rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain p-2"
        >
          {children(close)}
        </div>
      )}
    </div>
  );
}
