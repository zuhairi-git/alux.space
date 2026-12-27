'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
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
  { action: 'print', title: 'print', note: 'printNote' },
  { action: 'pptx', title: 'powerpoint', note: 'powerpointNote' },
  { action: 'docx', title: 'word', note: 'wordNote' },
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
    <DeckPanel label={labels.exports}>
      {(close) => (
        <>
          <ul>
            {ITEMS.map((item) => (
              <li key={item.action} className="border-t border-[var(--border-strong)] first:border-t-0">
                <Button
                  variant="tertiary"
                  aria-disabled={working !== null}
                  aria-busy={working === item.action}
                  onClick={() => run(item.action, close)}
                  className="deck-row"
                >
                  <span className="type-h4 mark-sweep">{labels[item.title]}</span>
                  <span className="type-body-sm text-[var(--muted-foreground)]">
                    {working === item.action ? `${labels.preparing}…` : labels[item.note]}
                  </span>
                </Button>
              </li>
            ))}
          </ul>
          {failed && <p className="py-3 type-body-sm font-semibold text-[var(--color-error)]">{labels.failed}</p>}
        </>
      )}
    </DeckPanel>
  );
}
