'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button, Icon, LiveRegion } from '@/design-system';
import { usePortal } from './store';

/**
 * Confirms an action: what happened, and Undo where the action can be undone.
 * The message is announced through a polite live region. The toast stays for
 * five seconds (eight with an action) and waits while it is hovered or focused.
 */
export function Toaster() {
  const { toast, dismissToast } = usePortal();
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!toast || held) return;
    const timer = window.setTimeout(dismissToast, toast.action ? 8000 : 5000);
    return () => window.clearTimeout(timer);
  }, [toast, held, dismissToast]);

  const spoken = toast ? `${toast.message}${toast.action ? ` ${toast.action.label} is available.` : ''}` : '';

  return (
    <>
      <LiveRegion key={toast?.id ?? 0} message={spoken} clearDelay={8000} />
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex justify-center px-3 sm:bottom-6">
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHeld(true)}
              onMouseLeave={() => setHeld(false)}
              onFocus={() => setHeld(true)}
              onBlur={() => setHeld(false)}
              data-lanes-toast
              className="surface-menu pointer-events-auto flex w-full max-w-md items-center gap-2 rounded-2xl py-1.5 pe-1.5 ps-4"
            >
              <Icon
                name={toast.tone === 'success' ? 'check_circle' : 'info'}
                size="sm"
                className={toast.tone === 'success' ? 'text-[var(--color-success)]' : 'text-[var(--color-info)]'}
              />
              <p className="min-w-0 flex-1 py-1.5 type-ui-body text-[var(--foreground)]">{toast.message}</p>
              {toast.action && (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    toast.action?.run();
                    dismissToast();
                  }}
                >
                  {toast.action.label}
                </Button>
              )}
              <Button type="button" variant="icon" size="sm" aria-label="Dismiss notification" onClick={dismissToast}>
                <Icon name="close" size="sm" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
