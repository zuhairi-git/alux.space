import React from 'react';
import type { ComponentEntry } from '@/design-system/components';

const HEAD = 'py-2 pe-6 text-start font-semibold';
const CELL = 'py-2 pe-6';

export default function PropsTable({ entry }: { entry: ComponentEntry }) {
  if (!entry.props.length) return <p className="type-ui-body">Takes no props.</p>;
  return (
    // Props are code: the table reads left to right in every language.
    <div dir="ltr" className="overflow-x-auto">
      <table className="type-ui-body w-full min-w-[40rem] text-start">
        <thead>
          <tr className="rule-b">
            <th className={HEAD}>Prop</th>
            <th className={HEAD}>Type</th>
            <th className={HEAD}>Default</th>
            <th className={HEAD}>What it does</th>
          </tr>
        </thead>
        <tbody className="align-top">
          {entry.props.map((prop) => (
            <tr key={prop.name} className="[&:not(:last-child)]:rule-b">
              <td className={`${CELL} type-ui-data font-semibold`}>{prop.name}</td>
              <td className={`${CELL} type-ui-data`}>{prop.type}</td>
              <td className={`${CELL} type-ui-data`}>{prop.default}</td>
              <td className="py-2">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
