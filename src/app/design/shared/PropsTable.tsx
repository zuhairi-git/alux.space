import React from 'react';
import type { ComponentEntry } from '@/design-system/components';

export default function PropsTable({ entry }: { entry: ComponentEntry }) {
  if (!entry.props.length) return <p className="type-ui-body text-muted-foreground">No configurable props.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full type-ui-body text-start">
        <thead>
          <tr className="border-b border-[var(--card-border)]">
            <th className="py-1.5 pe-4 text-start font-medium">Prop</th>
            <th className="py-1.5 pe-4 text-start font-medium">Type</th>
            <th className="py-1.5 pe-4 text-start font-medium">Default</th>
            <th className="py-1.5 text-start font-medium">Description</th>
          </tr>
        </thead>
        <tbody>
          {entry.props.map((prop) => (
            <tr key={prop.name} className="border-b border-[var(--card-border)]/60 align-top">
              <td className="py-1.5 pe-4 type-ui-meta font-mono text-primary">{prop.name}</td>
              <td className="py-1.5 pe-4 type-ui-meta font-mono text-muted-foreground">{prop.type}</td>
              <td className="py-1.5 pe-4 type-ui-meta text-muted-foreground">{prop.default}</td>
              <td className="py-1.5 type-ui-meta">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
