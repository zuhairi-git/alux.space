import React from 'react';
import type { CompareSide, StudyBlock } from '@/content/schema';
import { Points, rich, sized, type ItemHeading } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

/** An ordered sequence along one path, with a lantern at every step. The last one is lit. */
export function StepsBlock({ block, heading: Name }: { block: Of<'steps'>; heading: ItemHeading }) {
  return (
    <ol className="case-steps">
      {block.items.map((step) => (
        <li key={step.title}>
          <div>
            <Name className="case-item-name">{step.title}</Name>
            {step.meta && <p className="case-meta">{step.meta}</p>}
          </div>
          <div>
            {step.text && <p className={sized(step.text, 'case-body')}>{rich(step.text)}</p>}
            {step.points && step.points.length > 0 && <Points items={step.points} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Side({ side, heading: Name, state }: { side: CompareSide; heading: ItemHeading; state: 'before' | 'after' }) {
  return (
    <div className="case-frame case-side" data-state={state}>
      <div>
        <p className="case-side-label">{side.label}</p>
        {side.title && <Name className="case-side-title">{rich(side.title)}</Name>}
        {side.text && <p className={side.title ? 'case-body' : 'case-side-text'}>{rich(side.text)}</p>}
        {side.points && side.points.length > 0 && <Points items={side.points} />}
      </div>
    </div>
  );
}

/** Before and after: two frames side by side. The first hangs in the shade, the second in the light. */
export function CompareBlock({ block, heading }: { block: Of<'compare'>; heading: ItemHeading }) {
  return (
    <div className="case-compare">
      <Side side={block.before} heading={heading} state="before" />
      <Side side={block.after} heading={heading} state="after" />
    </div>
  );
}

/** Two sides that wanted opposite things. The second stands lower and further out, as an answer. */
export function StandoffBlock({ block, heading: Name }: { block: Of<'standoff'>; heading: ItemHeading }) {
  return (
    <figure className="case-standoff">
      <figcaption className="case-meta">{block.caption}</figcaption>
      <ul>
        {block.sides.map((side) => (
          <li key={side.name}>
            <Name className="case-item-name">{side.name}</Name>
            <p className="case-outcome">{rich(side.position)}</p>
            <p className="case-body">{rich(side.reason)}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Decisions: what was chosen is large, and what it was chosen from is there to read. */
export function DecisionsBlock({ block, heading: Name }: { block: Of<'decisions'>; heading: ItemHeading }) {
  const { labels } = block;
  return (
    <ol className="case-rows case-decisions">
      {block.items.map((item) => (
        <li key={item.title}>
          <div>
            <Name className="case-item-name">{item.title}</Name>
            {item.status && <p className="case-meta">{item.status}</p>}
          </div>
          <dl>
            <div className="case-context">
              <dt>{labels.context}</dt>
              <dd className="case-body">{rich(item.context)}</dd>
            </div>
            {labels.options && item.options && item.options.length > 0 && (
              <div>
                <dt>{labels.options}</dt>
                <dd>
                  <Points items={item.options} />
                </dd>
              </div>
            )}
            <div className="case-chosen">
              <dt>{labels.decision}</dt>
              <dd className="case-point">{rich(item.decision)}</dd>
            </div>
            {labels.consequence && item.consequence && (
              <div>
                <dt>{labels.consequence}</dt>
                <dd className="case-body">{rich(item.consequence)}</dd>
              </div>
            )}
          </dl>
        </li>
      ))}
    </ol>
  );
}

/** A system from the outside in: one opening behind the other, and further in it gets lighter. */
export function LayersBlock({ block, heading: Name }: { block: Of<'layers'>; heading: ItemHeading }) {
  return (
    <ol className="case-layers" style={{ '--count': block.items.length } as React.CSSProperties}>
      {block.items.map((layer, index) => (
        <li key={layer.title} style={{ '--in': index } as React.CSSProperties}>
          <div>
            <Name className="case-item-name">{layer.title}</Name>
            {layer.text && <p className="case-small">{rich(layer.text)}</p>}
          </div>
          <ul>
            {layer.nodes.map((node) => (
              <li key={node}>{rich(node)}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
