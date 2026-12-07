'use client';

import React, { useEffect, useId, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls, type PanInfo } from 'framer-motion';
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
 *
 * It can also be pulled down by its top edge (the grabber and title) and let
 * go: past a third of a screen-thumb's travel, or flicked, it dismisses;
 * otherwise it springs back. The body keeps its own scrolling.
 */
export function PlatformSheet({ open, onClose, title, children }: PlatformSheetProps) {
  const { sheetHost, registerSheet } = useDevice();

  // What had focus when the sheet was asked for. Read in a layout effect: the
  // panel takes focus in an ordinary effect, and a child's effects run before
  // its parent's, so by then the answer would be the panel itself.
  const opener = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (open) opener.current = document.activeElement as HTMLElement | null;
  }, [open]);

  // While open, the app behind is inert. On closing, focus goes back to
  // whatever opened the sheet, one frame later so that element is live again.
  useEffect(() => {
    if (!open) return;
    const release = registerSheet();
    return () => {
      release();
      const target = opener.current;
      if (!target || target === document.body) return;
      // The app behind stops being inert a render later, and an inert element
      // refuses focus without saying so; keep asking for a few frames. Give up
      // at once if the visitor has put focus somewhere else in the meantime.
      let tries = 0;
      const attempt = () => {
        if (!target.isConnected) return;
        const active = document.activeElement;
        if (active && active !== document.body && active !== target && !active.closest('.dk-sheet')) return;
        target.focus();
        if (document.activeElement !== target && tries++ < 30) requestAnimationFrame(attempt);
      };
      requestAnimationFrame(attempt);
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
  const drag = useDragControls();

  const startDrag = (event: React.PointerEvent) => {
    // The close button keeps its click. Android's handle is a button too, but
    // it is the thing to pull: a pull drags, a tap still closes.
    if ((event.target as HTMLElement).closest('.dk-sheet-close')) return;
    drag.start(event);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 96 || info.velocity.y > 600) onClose();
  };

  // Take focus on opening.
  useEffect(() => {
    panel.current?.focus();
  }, []);

  // Keep focus inside while open. When the control that had focus is removed
  // (a form inside the sheet is submitted and replaced), focus would fall to
  // the page and the keyboard would lose the sheet; bring it back to the panel.
  // Escape is listened for on the document for the same reason.
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const node = panel.current;
    if (!node) return;
    const onFocusOut = () => {
      requestAnimationFrame(() => {
        if (!node.isConnected) return;
        const active = document.activeElement;
        if (!active || active === document.body) node.focus();
      });
    };
    const onDocumentKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (node.contains(document.activeElement)) return; // handled on the panel
      close.current();
    };
    node.addEventListener('focusout', onFocusOut);
    document.addEventListener('keydown', onDocumentKey);
    return () => {
      node.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('keydown', onDocumentKey);
    };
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
        drag="y"
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={onDragEnd}
      >
        <div className="dk-sheet-top" onPointerDown={startDrag}>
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
        </div>
        <div className="dk-sheet-body">{children}</div>
      </motion.div>
    </>
  );
}
