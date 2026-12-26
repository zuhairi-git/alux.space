import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import type { Persona, StudyBlock } from '@/content/schema';
import { listText } from '../list-text';
import { GROUP, Points, rich, ROW, textSize, type ItemHeading } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

const QUIET = 'text-[var(--muted-foreground)]';

/**
 * Three to a row stand as ruled columns. Anything else is a table without a
 * head: the name at the start, what it means beside it.
 */
export function FeaturesBlock({ block, heading: Name }: { block: Of<'features'>; heading: ItemHeading }) {
  if (block.columns === 3) {
    return (
      <ul className="grid gap-x-8 gap-y-10 @xl:grid-cols-2 @4xl:grid-cols-3">
        {block.items.map((item) => (
          <li key={item.title} className={`${GROUP} space-y-2`}>
            <Name className="type-h3">{item.title}</Name>
            {item.meta && <p className={`type-body-sm nums-tabular ${QUIET}`}>{item.meta}</p>}
            {item.text && <p className="type-body">{rich(item.text)}</p>}
            {item.points && item.points.length > 0 && <Points items={item.points} className="pt-1" />}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="ruled-list rule-b">
      {block.items.map((item) => (
        <li key={item.title} className={ROW}>
          <div className="space-y-1">
            <Name className="type-h3">{item.title}</Name>
            {item.meta && <p className={`type-body-sm nums-tabular ${QUIET}`}>{item.meta}</p>}
          </div>
          <div className="space-y-3">
            {item.text && (
              <p
                className={
                  block.large
                    ? textSize(item.text, 'case-statement', 'case-outcome')
                    : textSize(item.text, 'type-body measure-reading')
                }
              >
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

/** Short labels on one line that wraps. */
export function ChipsBlock({ block }: { block: Of<'chips'> }) {
  return (
    <ul className={`${GROUP} flex flex-wrap gap-x-12 gap-y-2 type-lead`}>
      {block.items.map((item) => (
        <li key={item.label}>{item.label}</li>
      ))}
    </ul>
  );
}

export function LinksBlock({ block }: { block: Of<'links'> }) {
  return (
    <ul className="ruled-list rule-b">
      {block.items.map((item) => {
        const body = (
          <>
            <span className="type-h3 underline decoration-2 underline-offset-[0.16em]">
              <span className="mark-sweep">{item.title}</span>
            </span>
            <span className="flex items-start justify-between gap-6">
              <span className="type-body measure-reading">{item.text && rich(item.text)}</span>
              <Icon
                name={item.external ? 'open_in_new' : 'arrow_forward'}
                size="sm"
                className={`mt-1 shrink-0 ${item.external ? '' : 'rtl-mirror'}`}
              />
            </span>
          </>
        );
        return (
          <li key={item.href}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={ROW}>
                {body}
              </a>
            ) : (
              <Link href={item.href} className={ROW}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function PersonaEntry({
  persona,
  labels,
  heading: Name,
}: {
  persona: Persona;
  labels: Of<'personas'>['labels'];
  heading: ItemHeading;
}) {
  const Label = Name === 'h3' ? 'h4' : 'h5';
  const lists = (
    [
      [labels.needs, persona.needs],
      [labels.goals, persona.goals],
      [labels.painPoints, persona.painPoints],
    ] as [string | undefined, string[] | undefined][]
  ).filter((entry): entry is [string, string[]] => Boolean(entry[0] && entry[1]?.length));

  return (
    <article className="rule-t-strong grid gap-x-10 gap-y-6 pt-6 @xl:grid-cols-[12rem_minmax(0,1fr)] @4xl:grid-cols-[16rem_minmax(0,1fr)]">
      <div className="relative aspect-[4/3] bg-[var(--fill)] @xl:aspect-[4/5]">
        <Image
          src={persona.photo}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 256px"
          className="object-cover object-[50%_25%]"
        />
      </div>

      <div className="min-w-0 space-y-6">
        <div>
          <Name className="type-h2">{persona.name}</Name>
          <p className={`mt-2 type-body ${QUIET}`}>{persona.role}</p>
        </div>

        {persona.quote && <p className="type-lead max-w-[46rem]">{rich(persona.quote)}</p>}

        {persona.facts && persona.facts.length > 0 && (
          <dl className="flex flex-wrap gap-x-8 gap-y-2 type-body-sm">
            {persona.facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-2">
                <dt className={QUIET}>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {persona.traits && persona.traits.length > 0 && (
          <p className="type-body-sm">
            {labels.traits && <span className="font-semibold">{labels.traits} </span>}
            {listText(persona.traits)}
          </p>
        )}

        {lists.length > 0 && (
          <div
            className={`grid gap-x-8 gap-y-6 ${
              lists.length === 3 ? '@4xl:grid-cols-3' : lists.length === 2 ? '@3xl:grid-cols-2' : ''
            }`}
          >
            {lists.map(([label, items]) => (
              <div key={label} className="rule-t pt-3">
                <Label className="type-h4">{label}</Label>
                <ul className="mt-2 space-y-2 type-body-sm">
                  {items.map((item) => (
                    <li key={item}>{rich(item)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function PersonasBlock({ block, heading }: { block: Of<'personas'>; heading: ItemHeading }) {
  return (
    <div className="space-y-16">
      {block.items.map((persona) => (
        <PersonaEntry key={persona.name} persona={persona} labels={block.labels} heading={heading} />
      ))}
    </div>
  );
}
