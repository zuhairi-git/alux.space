'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { OPEN_COMMAND_MENU_EVENT } from './command-menu-event';

const CommandMenuDialog = dynamic(() => import('./CommandMenuDialog'), { ssr: false });

/**
 * Listens for Cmd/Ctrl + K and for `triggerCommandMenu()`, and loads the menu
 * the first time it is asked for.
 */
export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      setRequested(true);
      setOpen((previous) => !previous);
    };
    const onOpen = () => {
      setRequested(true);
      setOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_MENU_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_MENU_EVENT, onOpen);
    };
  }, []);

  return requested ? <CommandMenuDialog open={open} onClose={close} /> : null;
}
