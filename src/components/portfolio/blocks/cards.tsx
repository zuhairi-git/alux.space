import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import type { Persona, StudyBlock } from '@/content/schema';
import { Points, rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

const COLUMNS = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
} as const;

function IconTile({ name }: { name: string }) {
  return (
    <span className="h-10 w-10 shrink-0 rounded-xl flex items-center justify-center bg-[var(--project-tint)] text-[var(--project-accent)]">
      <Icon name={name} size="sm" />
    </span>
  );
}

export function FeaturesBlock({ block }: { block: Of<'features'> }) {
  // Three to a row leaves no room for the icon beside the text.
  const stacked = block.columns === 3;
  return (
    <ul className={`grid gap-4 ${COLUMNS[block.columns ?? 2]}`}>
      {block.items.map((item) => (
        <li
          key={item.title}
          className={`surface-panel rounded-2xl p-5 flex gap-4 ${stacked ? 'flex-col' : 'items-start'}`}
        >
          <IconTile name={item.icon} />
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className={`flex gap-x-3 gap-y-1 ${stacked ? 'flex-col' : 'flex-wrap items-baseline justify-between'}`}>
              <h4 className="type-h4">{item.title}</h4>
              {item.meta && (
                <span className="type-micro nums-tabular text-[var(--project-accent)]">{item.meta}</span>
              )}
            </div>
            {item.text && (
              <p className="type-body-sm measure-card text-[var(--muted-foreground)]">{rich(item.text)}</p>
            )}
            {item.points && item.points.length > 0 && (
              <div className="pt-1.5">
                <Points items={item.points} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ChipsBlock({ block }: { block: Of<'chips'> }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {block.items.map((item) => (
        <li key={item.label} className="surface-elevated rounded-xl px-3.5 py-2 flex items-center gap-2.5 type-body-sm">
          <Icon name={item.icon} size="sm" className="text-[var(--project-accent)]" />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function LinksBlock({ block }: { block: Of<'links'> }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {block.items.map((item) => {
        const body = (
          <>
            <IconTile name={item.icon} />
            <span className="min-w-0 flex-1 space-y-1">
              <span className="block type-h4 group-hover:text-[var(--project-accent)] transition-colors">
                {item.title}
              </span>
              {item.text && (
                <span className="block type-body-sm text-[var(--muted-foreground)]">{rich(item.text)}</span>
              )}
            </span>
            <Icon
              name={item.external ? 'open_in_new' : 'arrow_forward'}
              size="xs"
              className={`mt-1.5 shrink-0 text-[var(--muted-foreground)] ${item.external ? '' : 'rtl-mirror'}`}
            />
          </>
        );
        const className =
          'group h-full surface-panel rounded-2xl p-5 flex items-start gap-4 hover:border-[var(--project-rule)] transition-colors';
        return (
          <li key={item.href}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                {body}
              </a>
            ) : (
              <Link href={item.href} className={className}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function PersonaCard({ persona, labels }: { persona: Persona; labels: Of<'personas'>['labels'] }) {
  const lists = (
    [
      [labels.needs, persona.needs],
      [labels.goals, persona.goals],
      [labels.painPoints, persona.painPoints],
    ] as [string | undefined, string[] | undefined][]
  ).filter((entry): entry is [string, string[]] => Boolean(entry[0] && entry[1]?.length));

  return (
    <article className="surface-panel rounded-3xl max-sm:rounded-2xl overflow-hidden flex flex-col md:flex-row">
      <div className="relative w-full md:w-56 shrink-0 aspect-[4/3] md:aspect-auto bg-[var(--surface-2)]">
        <Image
          src={persona.photo}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 224px"
          className="object-cover object-[50%_25%]"
        />
      </div>

      <div className="flex-1 min-w-0 p-6 md:p-8 space-y-5">
        <div>
          <h4 className="type-h3">{persona.name}</h4>
          <p className="type-caption text-[var(--muted-foreground)] mt-1">{persona.role}</p>
        </div>

        {persona.quote && (
          <p className="type-body measure-reading text-[var(--foreground)]">{rich(persona.quote)}</p>
        )}

        {persona.facts && persona.facts.length > 0 && (
          <dl className="flex flex-wrap gap-x-6 gap-y-2">
            {persona.facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-1.5 type-body-sm">
                <dt className="text-[var(--muted-foreground)]">{fact.label}</dt>
                <dd className="font-medium text-[var(--foreground)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {persona.traits && persona.traits.length > 0 && (
          <p className="type-body-sm text-[var(--muted-foreground)]">
            {labels.traits && (
              <span className="font-semibold text-[var(--foreground)]">{labels.traits} </span>
            )}
            {persona.traits.join(' · ')}
          </p>
        )}

        {lists.length > 0 && (
          <div
            className={`grid grid-cols-1 gap-6 pt-5 border-t border-[var(--border-subtle)] ${
              lists.length === 3 ? 'sm:grid-cols-3' : lists.length === 2 ? 'sm:grid-cols-2' : ''
            }`}
          >
            {lists.map(([label, items]) => (
              <div key={label} className="border-s-2 border-[var(--project-rule)] ps-4">
                <h5 className="type-micro text-[var(--project-accent)] mb-2">{label}</h5>
                <ul className="space-y-1.5">
                  {items.map((item) => (
                    <li key={item} className="type-body-sm text-[var(--muted-foreground)]">
                      {rich(item)}
                    </li>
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

export function PersonasBlock({ block }: { block: Of<'personas'> }) {
  return (
    <div className="space-y-6">
      {block.items.map((persona) => (
        <PersonaCard key={persona.name} persona={persona} labels={block.labels} />
      ))}
    </div>
  );
}
