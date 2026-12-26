import React from 'react';
import Heading from '@/components/ui/Heading';
import { distanceTo, shapeOf } from '../sections';
import WayOut from './WayOut';

/** The top of a page: its name and one line on what it covers, beside an opening in the wall. Every page stands a step further along the way. */
export default function PageTitle({ id, title, summary }: { id: string; title: string; summary: React.ReactNode }) {
  return (
    <header className="guide-title">
      <div>
        <Heading level={1} size="display" className="text-balance">
          {title}
        </Heading>
        <p className="type-lead measure-lead mt-5 text-pretty">{summary}</p>
      </div>
      <WayOut shape={shapeOf(id)} along={distanceTo(id)} />
    </header>
  );
}
