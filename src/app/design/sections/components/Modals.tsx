'use client';

import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import DemoSection from '../../shared/DemoSection';

export default function ModalSection() {
  const [openSm, setOpenSm] = useState(false);
  const [openMd, setOpenMd] = useState(false);
  const [openLg, setOpenLg] = useState(false);
  return (
    <DemoSection code={`import { Modal } from '@/design-system';

<Modal open={isOpen} onClose={() => setOpen(false)} title="Dialog Title" size="md">
  <p>Modal content goes here.</p>
</Modal>`}>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" size="sm" onClick={() => setOpenSm(true)}>Open Small</Button>
          <Button variant="secondary" size="sm" onClick={() => setOpenMd(true)}>Open Medium</Button>
          <Button variant="outline" size="sm" onClick={() => setOpenLg(true)}>Open Large</Button>
        </div>
        <Modal open={openSm} onClose={() => setOpenSm(false)} title="Small Dialog" size="sm">
          <p className="type-ui-body text-muted-foreground">This is a small modal. Press Escape or click the backdrop to close.</p>
        </Modal>
        <Modal open={openMd} onClose={() => setOpenMd(false)} title="Medium Dialog" size="md">
          <p className="type-ui-body text-muted-foreground">This is the default medium-sized modal with focus trapping and keyboard dismissal.</p>
        </Modal>
        <Modal open={openLg} onClose={() => setOpenLg(false)} title="Large Dialog" size="lg">
          <p className="type-ui-body text-muted-foreground">A larger modal for content-heavy dialogs. Supports all three themes automatically.</p>
        </Modal>
      </div>
    </DemoSection>
  );
}
