'use client';

import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const SIZES = [
  { size: 'sm', name: 'Small', note: 'A question with two answers.' },
  { size: 'md', name: 'Medium', note: 'A short form or a few paragraphs.' },
  { size: 'lg', name: 'Large', note: 'A table or a preview.' },
] as const;

export default function ModalSection() {
  const [open, setOpen] = useState<(typeof SIZES)[number] | null>(null);
  return (
    <>
      <Samples>
        {SIZES.map((entry) => (
          <Sample key={entry.size} name={entry.name} note={entry.note}>
            <Button variant="secondary" onClick={() => setOpen(entry)}>
              Open it
            </Button>
          </Sample>
        ))}
      </Samples>
      <Modal open={open !== null} onClose={() => setOpen(null)} title={`${open?.name ?? ''} window`} size={open?.size}>
        <p className="type-body">
          The Tab key stays inside the window. The Escape key, the cross and a click beside the window close it, and the
          focus goes back to the button that opened it.
        </p>
      </Modal>
      <Usage
        code={`import { Modal } from '@/design-system';

<Modal open={open} onClose={() => setOpen(false)} title="Remove the list?" size="sm">
  <p className="type-body">…</p>
</Modal>`}
      />
    </>
  );
}
