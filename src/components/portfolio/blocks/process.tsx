import React from 'react';
import Icon from '@/components/ui/Icon';
import type { CompareSide, StudyBlock } from '@/content/schema';
import { Points, rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

/** An ordered sequence on one line, each step hung from its number. */
export function StepsBlock({ block }: { block: Of<'steps'> }) {
  return (
    <ol className="space-y-0">
      {block.items.map((step, index) => (
        <li key={step.title} className="relative flex gap-4 sm:gap-6 pb-8 last:pb-0">
          {index < block.items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute start-[1.1875rem] top-10 bottom-0 w-px bg-[var(--project-rule)]"
            />
          )}
          <span
            aria-hidden="true"
            className="relative h-10 w-10 shrink-0 rounded-full border border-[var(--project-rule)] bg-[var(--surface-1)] flex items-center justify-center type-ui-data text-[var(--project-accent)]"
          >
            {index + 1}
          </span>
          <div className="min-w-0 flex-1 pt-2 space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h4 className="type-h4">{step.title}</h4>
              {step.meta && (
                <span className="type-caption nums-tabular text-[var(--muted-foreground)]">{step.meta}</span>
              )}
            </div>
            {step.text && (
              <p className="type-body measure-reading text-[var(--muted-foreground)]">{rich(step.text)}</p>
            )}
            {step.points && step.points.length > 0 && (
              <div className="measure-reading">
                <Points items={step.points} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Side({ side, after }: { side: CompareSide; after?: boolean }) {
  return (
    <div
      className={`surface-panel rounded-2xl p-6 space-y-3 ${after ? 'border-[var(--project-rule)]' : ''}`}
    >
      <p
        className={`inline-flex type-micro px-2.5 py-1 rounded-full ${
          after
            ? 'bg-[var(--project-tint)] text-[var(--project-accent)]'
            : 'bg-[var(--surface-2)] text-[var(--muted-foreground)]'
        }`}
      >
        {side.label}
      </p>
      {side.title && <h4 className="type-h4">{side.title}</h4>}
      {side.text && <p className="type-body-sm text-[var(--muted-foreground)]">{rich(side.text)}</p>}
      {side.points && side.points.length > 0 && (
        <Points
          items={side.points}
          icon={
            after ? (
              <Icon name="check" size="xs" className="mt-1 shrink-0 text-[var(--project-accent)]" />
            ) : (
              <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-[var(--muted-foreground)]" />
            )
          }
        />
      )}
    </div>
  );
}

export function CompareBlock({ block }: { block: Of<'compare'> }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Side side={block.before} />
      <Side side={block.after} after />
    </div>
  );
}

export function DecisionsBlock({ block }: { block: Of<'decisions'> }) {
  const { labels } = block;
  return (
    <ol className="space-y-4">
      {block.items.map((item) => (
        <li key={item.title} className="surface-panel rounded-2xl p-6 md:p-8 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h4 className="type-h4">{item.title}</h4>
            {item.status && (
              <span className="type-micro px-2.5 py-1 rounded-full border border-[var(--project-rule)] text-[var(--project-accent)]">
                {item.status}
              </span>
            )}
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
            <div className="space-y-1.5">
              <dt className="type-micro text-[var(--muted-foreground)]">{labels.context}</dt>
              <dd className="type-body-sm">{rich(item.context)}</dd>
            </div>
            {labels.options && item.options && item.options.length > 0 && (
              <div className="space-y-1.5">
                <dt className="type-micro text-[var(--muted-foreground)]">{labels.options}</dt>
                <dd>
                  <Points items={item.options} />
                </dd>
              </div>
            )}
            <div className="md:col-span-2 border-s-2 border-[var(--project-accent)] ps-4 space-y-1.5">
              <dt className="type-micro text-[var(--project-accent)]">{labels.decision}</dt>
              <dd className="type-body measure-reading">{rich(item.decision)}</dd>
            </div>
            {labels.consequence && item.consequence && (
              <div className="md:col-span-2 space-y-1.5">
                <dt className="type-micro text-[var(--muted-foreground)]">{labels.consequence}</dt>
                <dd className="type-body-sm measure-reading">{rich(item.consequence)}</dd>
              </div>
            )}
          </dl>
        </li>
      ))}
    </ol>
  );
}

/** A system from the outside in: one band per layer, its parts as chips. */
export function LayersBlock({ block }: { block: Of<'layers'> }) {
  return (
    <ol className="space-y-0">
      {block.items.map((layer, index) => (
        <li key={layer.title}>
          {index > 0 && (
            <span aria-hidden="true" className="mx-auto block h-5 w-px bg-[var(--project-rule)]" />
          )}
          <div className="surface-panel rounded-2xl p-5 grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 md:items-center">
            <div className="space-y-1">
              <h4 className="type-h4">{layer.title}</h4>
              {layer.text && (
                <p className="type-body-sm text-[var(--muted-foreground)]">{rich(layer.text)}</p>
              )}
            </div>
            <ul className="flex flex-wrap gap-2">
              {layer.nodes.map((node) => (
                <li
                  key={node}
                  className="type-ui-label px-3 py-1.5 rounded-lg bg-[var(--project-tint)] text-[var(--foreground)]"
                >
                  {node}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
