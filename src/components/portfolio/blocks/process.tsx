import React from 'react';
import Mark from '@/components/ui/Mark';
import type { CompareSide, StudyBlock } from '@/content/schema';
import { Points, rich, ROW, textSize, type ItemHeading } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

const QUIET = 'text-[var(--muted-foreground)]';

/** An ordered sequence, hung on one line from its first step to its last. */
export function StepsBlock({ block, heading: Name }: { block: Of<'steps'>; heading: ItemHeading }) {
  return (
    <ol className="space-y-10 border-s-[length:var(--rule-width-strong)] border-[var(--border-strong)] ps-6 @3xl:ps-10">
      {block.items.map((step) => (
        <li key={step.title} className="grid gap-x-10 gap-y-2 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="space-y-1">
            <Name className="type-h3">{step.title}</Name>
            {step.meta && <p className={`type-body-sm nums-tabular ${QUIET}`}>{step.meta}</p>}
          </div>
          <div className="space-y-3">
            {step.text && <p className={textSize(step.text, 'type-body measure-reading')}>{rich(step.text)}</p>}
            {step.points && step.points.length > 0 && <Points items={step.points} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Side({ side, heading: Name, after = false }: { side: CompareSide; heading: ItemHeading; after?: boolean }) {
  return (
    <div
      className={
        after
          ? 'border-[var(--border-strong)] pt-6 @max-3xl:border-t-[length:var(--rule-width-strong)] @3xl:border-s-[length:var(--rule-width-strong)] @3xl:ps-8 @3xl:pt-0'
          : 'pb-6 @3xl:pb-0 @3xl:pe-8'
      }
    >
      <p className="type-lead">{after ? <Mark>{side.label}</Mark> : side.label}</p>
      {side.title && <Name className="mt-4 type-h2 wrap-anywhere">{rich(side.title)}</Name>}
      {side.text && (
        <p className={`mt-4 ${side.title ? 'type-body' : 'type-h3 font-normal'}`}>{rich(side.text)}</p>
      )}
      {side.points && side.points.length > 0 && (
        <ul className="mt-5">
          {side.points.map((point) => (
            <li key={point} className="rule-t py-3 type-body">
              {rich(point)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Two states with one line between them. */
export function CompareBlock({ block, heading }: { block: Of<'compare'>; heading: ItemHeading }) {
  return (
    <div className="grid @3xl:grid-cols-2">
      <Side side={block.before} heading={heading} />
      <Side side={block.after} heading={heading} after />
    </div>
  );
}

/** Two sides that face each other over a line. The second stands lower, as an answer. */
export function StandoffBlock({ block, heading: Name }: { block: Of<'standoff'>; heading: ItemHeading }) {
  const place = [
    'pb-8 @2xl:pe-9 @2xl:pb-24 @2xl:text-end',
    'border-[var(--border-strong)] pt-6 @max-2xl:border-t-[length:var(--rule-width-strong)] @2xl:border-s-[length:var(--rule-width-strong)] @2xl:ps-9 @2xl:pt-24',
  ];
  return (
    <figure>
      <figcaption className="pb-6 type-h3 @2xl:pb-8">{block.caption}</figcaption>
      <ul className="grid @2xl:grid-cols-2">
        {block.sides.map((side, index) => (
          <li key={side.name} className={place[index]}>
            <Name className="type-h3">{side.name}</Name>
            <p className="mt-2 case-outcome text-balance">{rich(side.position)}</p>
            <p className="mt-5 type-lead">{rich(side.reason)}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function DecisionsBlock({ block, heading: Name }: { block: Of<'decisions'>; heading: ItemHeading }) {
  const { labels } = block;
  return (
    <ol className="ruled-list rule-b">
      {block.items.map((item) => (
        <li key={item.title} className={ROW}>
          <div className="space-y-1">
            <Name className="type-h3">{item.title}</Name>
            {item.status && <p className="type-body-sm">{item.status}</p>}
          </div>
          <dl className="space-y-5">
            <div>
              <dt className={`type-body-sm ${QUIET}`}>{labels.context}</dt>
              <dd className="type-body">{rich(item.context)}</dd>
            </div>
            {labels.options && item.options && item.options.length > 0 && (
              <div>
                <dt className={`type-body-sm ${QUIET}`}>{labels.options}</dt>
                <dd className="pt-1">
                  <Points items={item.options} />
                </dd>
              </div>
            )}
            <div>
              <dt className={`type-body-sm ${QUIET}`}>{labels.decision}</dt>
              <dd className="type-lead">{rich(item.decision)}</dd>
            </div>
            {labels.consequence && item.consequence && (
              <div>
                <dt className={`type-body-sm ${QUIET}`}>{labels.consequence}</dt>
                <dd className="type-body">{rich(item.consequence)}</dd>
              </div>
            )}
          </dl>
        </li>
      ))}
    </ol>
  );
}

/** A system from the outside in: one row per layer, with its parts at the end. */
export function LayersBlock({ block, heading: Name }: { block: Of<'layers'>; heading: ItemHeading }) {
  return (
    <ol className="ruled-list rule-b">
      {block.items.map((layer) => (
        <li key={layer.title} className={ROW}>
          <div className="space-y-1">
            <Name className="type-h3">{layer.title}</Name>
            {layer.text && <p className={`type-body-sm ${QUIET}`}>{rich(layer.text)}</p>}
          </div>
          <ul className="space-y-1 type-body">
            {layer.nodes.map((node) => (
              <li key={node} className="wrap-anywhere">
                {rich(node)}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
