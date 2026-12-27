import React from 'react';
import './bench.css';

interface BenchProps {
  children: React.ReactNode;
  /** What a demo is and what it is not, in quiet words in front of it. One or two paragraphs. */
  note?: React.ReactNode;
}

/** The place where a demo stands: its board, and the bench it stands on. See bench.css. */
export default function Bench({ children, note }: BenchProps) {
  return (
    <div className="bench">
      <div className="bench-board">{children}</div>
      <div className="bench-top">{note && <div className="bench-note">{note}</div>}</div>
    </div>
  );
}
