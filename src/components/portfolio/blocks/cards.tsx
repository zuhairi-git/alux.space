import React from 'react';
import Image from 'next/image';
import ArrowLink from '@/components/ui/ArrowLink';
import type { Persona, StudyBlock } from '@/content/schema';
import { listText } from '../list-text';
import { Points, rich, sized, type ItemHeading } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;
type Feature = Of<'features'>['items'][number];

function FeatureName({ item, heading: Name }: { item: Feature; heading: ItemHeading }) {
  return (
    <>
      <Name className="case-item-name">{item.title}</Name>
      {item.meta && <p className="case-meta">{item.meta}</p>}
    </>
  );
}

/**
 * Three to a row stand side by side, each under a short plank. Anything else stands below each
 * other: the name at the start of the wall, what it means on the column of the text.
 */
export function FeaturesBlock({ block, heading }: { block: Of<'features'>; heading: ItemHeading }) {
  if (block.columns === 3) {
    return (
      <ul className="case-columns" data-count={block.items.length}>
        {block.items.map((item) => (
          <li key={item.title}>
            <FeatureName item={item} heading={heading} />
            {item.text && <p className="case-body">{rich(item.text)}</p>}
            {item.points && item.points.length > 0 && <Points items={item.points} />}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="case-rows" data-large={block.large || undefined}>
      {block.items.map((item) => (
        <li key={item.title}>
          <div>
            <FeatureName item={item} heading={heading} />
          </div>
          <div>
            {item.text && (
              <p className={block.large ? sized(item.text, 'case-point', 'case-outcome') : sized(item.text, 'case-body')}>
                {rich(item.text)}
              </p>
            )}
            {item.points && item.points.length > 0 && <Points items={item.points} />}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Short names in one line that wraps, a stroke of the accent between them. */
export function ChipsBlock({ block }: { block: Of<'chips'> }) {
  return (
    <ul className="case-names">
      {block.items.map((item) => (
        <li key={item.label}>{item.label}</li>
      ))}
    </ul>
  );
}

export function LinksBlock({ block }: { block: Of<'links'> }) {
  return (
    <ul className="case-rows">
      {block.items.map((item) => (
        <li key={item.href}>
          <div>
            <ArrowLink
              href={item.href}
              className="case-item-name"
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {item.title}
            </ArrowLink>
          </div>
          <div>{item.text && <p className="case-body">{rich(item.text)}</p>}</div>
        </li>
      ))}
    </ul>
  );
}

function PersonaEntry({ persona, labels, heading: Name }: { persona: Persona; labels: Of<'personas'>['labels']; heading: ItemHeading }) {
  const Label = Name === 'h3' ? 'h4' : 'h5';
  const lists = (
    [
      [labels.needs, persona.needs],
      [labels.goals, persona.goals],
      [labels.painPoints, persona.painPoints],
    ] as [string | undefined, string[] | undefined][]
  ).filter((entry): entry is [string, string[]] => Boolean(entry[0] && entry[1]?.length));

  return (
    <article className="case-persona">
      <div className="case-frame case-persona-face">
        <span>
          <Image src={persona.photo} alt="" fill sizes="(max-width: 768px) 80vw, 340px" />
        </span>
      </div>
      <div className="case-persona-words">
        <Name className="case-persona-name">{persona.name}</Name>
        <p className="case-meta">{persona.role}</p>
        {persona.quote && <p className="case-persona-quote">{rich(persona.quote)}</p>}
        {persona.facts && persona.facts.length > 0 && (
          <dl className="case-persona-facts">
            {persona.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {persona.traits && persona.traits.length > 0 && (
          <p className="case-small">
            {labels.traits && <span className="font-semibold">{labels.traits} </span>}
            {listText(persona.traits)}
          </p>
        )}
        {lists.length > 0 && (
          <div className="case-persona-lists" data-count={lists.length}>
            {lists.map(([label, items]) => (
              <div key={label}>
                <Label className="case-item-name">{label}</Label>
                <Points items={items} />
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/** People the study is about: portraits that hang on the wall, now on one side, now on the other. */
export function PersonasBlock({ block, heading }: { block: Of<'personas'>; heading: ItemHeading }) {
  return (
    <div className="case-personas">
      {block.items.map((persona) => (
        <PersonaEntry key={persona.name} persona={persona} labels={block.labels} heading={heading} />
      ))}
    </div>
  );
}
