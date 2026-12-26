import React from 'react';
import type { ComponentEntry } from '@/design-system/components';

export default function PropsTable({ entry }: { entry: ComponentEntry }) {
  if (!entry.props.length) return <p className="type-ui-body">Takes no props.</p>;
  return (
    // Props are code: the table reads left to right in every language.
    <div dir="ltr" className="overflow-x-auto" tabIndex={0} role="region" aria-label={`Props of ${entry.name}`}>
      <table className="guide-measured guide-props type-ui-body">
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {entry.props.map((prop) => (
            <tr key={prop.name}>
              <th scope="row" className="type-ui-data">
                {prop.name}
              </th>
              <td className="type-ui-data">{prop.type}</td>
              <td className="type-ui-data">{prop.default}</td>
              <td>{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
