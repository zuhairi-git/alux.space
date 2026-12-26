'use client';

import React, { useState } from 'react';
import Button, { ButtonIcon } from '@/components/ui/Button';
import type { DeckLabels } from '@/content/portfolio/healthcare-prioritization/deck/types';
import { exportDeck, printDeck, type ExportFormat } from './export';
import DeckPanel from './DeckPanel';

interface ExportMenuProps {
  labels: DeckLabels;
  /** Language the slides are written in. */
  language: string;
  root: React.RefObject<HTMLElement | null>;
  announce: (message: string) => void;
}

const ITEMS = [
  { action: 'print', icon: 'print', title: 'print', note: 'printNote' },
  { action: 'pptx', icon: 'file-powerpoint', title: 'powerpoint', note: 'powerpointNote' },
  { action: 'docx', icon: 'file-word', title: 'word', note: 'wordNote' },
] as const;

export default function ExportMenu({ labels, language, root, announce }: ExportMenuProps) {
  const [working, setWorking] = useState<ExportFormat | null>(null);
  const [failed, setFailed] = useState(false);

  const run = async (action: ExportFormat | 'print', close: () => void) => {
    if (working || !root.current) return;
    setFailed(false);
    if (action === 'print') {
      close();
      await printDeck();
      return;
    }
    setWorking(action);
    announce(labels.preparing);
    try {
      await exportDeck(action, language, root.current);
      announce(labels.ready);
      close();
    } catch (error) {
      console.error('The deck could not be exported', error);
      setFailed(true);
      announce(labels.failed);
    } finally {
      setWorking(null);
    }
  };

  return (
    <DeckPanel label={labels.exports} icon="download">
      {(close) => (
        <>
          <ul className="flex flex-col">
            {ITEMS.map((item) => (
              <li key={item.action}>
                <Button
                  variant="tertiary"
                  aria-disabled={working !== null}
                  aria-busy={working === item.action}
                  onClick={() => run(item.action, close)}
                  className="w-full h-auto! py-2.5 justify-start! text-start"
                  leftIcon={<ButtonIcon name={item.icon} />}
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="type-ui-label text-[var(--foreground)]">{labels[item.title]}</span>
                    <span className="type-caption text-[var(--muted-foreground)]">
                      {working === item.action ? `${labels.preparing}…` : labels[item.note]}
                    </span>
                  </span>
                </Button>
              </li>
            ))}
          </ul>
          {failed && <p className="type-caption px-3 py-2 text-[var(--color-error)]">{labels.failed}</p>}
        </>
      )}
    </DeckPanel>
  );
}
