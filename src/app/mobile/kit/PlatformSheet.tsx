'use client';

import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Glyph, useDevice } from './DeviceApp';

interface PlatformSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * A sheet that rises from the bottom of the screen.
 *
 * iOS: a grabber, a centred title and a close button at the trailing edge.
 * Android: a drag handle that is also the close control, and a start-aligned
 * title; the scrim, the handle and Escape dismiss it.
 *
 * On both it is a modal dialog: focus moves into it when it opens, Tab stays
 * inside it, Escape closes it, and focus returns to whatever opened it. The
 * app behind it is inert while it is open.
 */
export function PlatformSheet({ open, onClose, title, children }: PlatformSheetProps) {
  const { sheetHost, registerSheet } = useDevice();

  // While open, the app behind is inert. On closing, focus goes back to
  // whatever opened the sheet, one frame later so that element is live again.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const release = registerSheet();
    return () => {
      release();
      requestAnimationFrame(() => {
        if (opener && opener.isConnected) opener.focus();
      });
    };
  }, [open, registerSheet]);

  if (!sheetHost) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <SheetPanel key="sheet" onClose={onClose} title={title}>
          {children}
        </SheetPanel>
      )}
    </AnimatePresence>,
    sheetHost
  );
}

function SheetPanel({ onClose, title, children }: Omit<PlatformSheetProps, 'open'>) {
  const { os } = useDevice();
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // Take focus on opening.
  useEffect(() => {
    panel.current?.focus();
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== 'Tab' || !panel.current) return;
    const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) {
      event.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const current = document.activeElement;
    if (event.shiftKey && (current === first || current === panel.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const rise =
    os === 'ios'
      ? { type: 'spring' as const, stiffness: 340, damping: 34, mass: 1 }
      : { duration: 0.35, ease: [0.05, 0.7, 0.1, 1] as [number, number, number, number] };

  return (
    <>
      <motion.div
        className="dk-sheet-scrim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panel}
        className="dk-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={rise}
        onKeyDown={onKeyDown}
      >
        {os === 'ios' ? (
          <>
            <div className="dk-sheet-grabber" aria-hidden="true" />
            <div className="dk-sheet-head">
              <h2 id={titleId} className="dt-headline">
                {title}
              </h2>
              <button type="button" className="dk-sheet-close" aria-label="Close" onClick={onClose}>
                <Glyph name="close" size={14} />
              </button>
            </div>
          </>
        ) : (
          <>
            <button type="button" className="dk-sheet-handle" aria-label="Close" onClick={onClose} />
            <div className="dk-sheet-head">
              <h2 id={titleId} className="dt-title">
                {title}
              </h2>
            </div>
          </>
        )}
        <div className="dk-sheet-body">{children}</div>
      </motion.div>
    </>
  );
}
