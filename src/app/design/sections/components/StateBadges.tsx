import React from 'react';
import Badge from '@/components/ui/Badge';
import { CAPTION } from '../../shared/caption';

const STATES = [
  { key: 'success', label: 'Success', dotLabel: 'Active' },
  { key: 'warning', label: 'Warning', dotLabel: 'Pending' },
  { key: 'error', label: 'Error', dotLabel: 'Critical' },
  { key: 'info', label: 'Info', dotLabel: 'New' },
] as const;

const HEAD_CELL = 'type-ui-meta font-mono text-muted-foreground py-3 px-4';

/** Every status in the three styles a badge can take. */
export default function StateBadges() {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--card-border)]">
      <table className="w-full type-ui-meta border-collapse">
        <thead>
          <tr className="border-b border-[var(--card-border)] bg-[var(--card-from-bg)]">
            <td className="py-3 px-4 w-20" />
            <th className={`${HEAD_CELL} text-center`}>Filled</th>
            <th className={`${HEAD_CELL} text-center`}>Outline</th>
            <th className={`${HEAD_CELL} text-center`}>With dot</th>
            <th className={`${HEAD_CELL} text-start`}>Token stem</th>
          </tr>
        </thead>
        <tbody>
          {STATES.map((state) => (
            <tr key={state.key} className="border-t border-[var(--card-border)]">
              <th scope="row" className={`py-3 px-4 text-start font-medium ${CAPTION}`}>
                {state.label}
              </th>
              <td className="py-3 px-4 text-center">
                <Badge variant={state.key}>{state.label}</Badge>
              </td>
              <td className="py-3 px-4 text-center">
                <Badge variant={state.key} className="bg-transparent!">
                  {state.label}
                </Badge>
              </td>
              <td className="py-3 px-4 text-center">
                <Badge variant={state.key} dot>
                  {state.dotLabel}
                </Badge>
              </td>
              <td className={`py-3 px-4 font-mono ${CAPTION}`}>--color-{state.key}-*</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
