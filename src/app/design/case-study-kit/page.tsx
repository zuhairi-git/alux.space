import React from 'react';
import type { Metadata } from 'next';
import Block from '@/components/portfolio/blocks';
import ProjectScope from '@/components/portfolio/ProjectScope';
import Heading from '@/components/ui/Heading';
import { getProject } from '@/content/portfolio';
import { DEMO_IDS } from '@/content/schema';
import DemoSection from '../shared/DemoSection';
import { sampleGroups, samples } from './samples';
import { toSource } from './to-source';

export const metadata: Metadata = { title: 'Case-Study Kit' };

const PROJECT = 'market-intelligence';

function Code({ children }: { children: React.ReactNode }) {
  return <code className="type-ui-meta font-mono px-1.5 py-0.5 rounded bg-foreground/8">{children}</code>;
}

function Contents() {
  return (
    <nav aria-label="Blocks on this page" className="rounded-xl border border-[var(--card-border)] p-4">
      <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-[auto_1fr]">
        {sampleGroups.map((group) => (
          <li key={group.id} className="sm:contents">
            <span className="type-ui-label flex items-center sm:min-h-9">{group.title}</span>
            <ul className="flex flex-wrap gap-x-1">
              {group.types.map((type) => (
                <li key={type}>
                  <a
                    href={`#${type}`}
                    className="inline-flex items-center min-h-11 sm:min-h-9 min-w-11 px-2 type-ui-body font-mono text-primary rounded-md hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-[var(--primary)]"
                  >
                    {type}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Every block a case study can be made of, rendered by the kit itself from sample content. */
export default function CaseStudyKitPage() {
  const project = getProject(PROJECT)!;

  return (
    <ProjectScope project={PROJECT}>
      <Heading level={1} size="h3" className="font-bold mb-2">
        Case-Study Kit
      </Heading>
      <div className="type-ui-body text-muted-foreground max-w-2xl mb-8 space-y-3">
        <p>
          Every block a case study can be made of. A study is written as content in{' '}
          <Code>src/content/portfolio/&lt;slug&gt;/&lt;locale&gt;.ts</Code>: a list of chapters, each a list of blocks.
          The kit lays it out.
        </p>
        <p>
          The text and figures below are samples, not results. The accent is the one of the Market Intelligence study; in
          a study the blocks take that project&apos;s own.
        </p>
      </div>

      <Contents />

      {sampleGroups.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`} className="mt-12">
          <h2 id={`group-${group.id}`} className="type-h4 mb-6">
            {group.title}
          </h2>
          <div className="space-y-10">
            {group.types.map((type) => (
              <section key={type} id={type} aria-labelledby={`type-${type}`} className="scroll-mt-6">
                <h3 id={`type-${type}`} className="type-ui-heading font-mono">
                  {type}
                </h3>
                <p className="type-ui-body text-muted-foreground mt-1 mb-3">{samples[type].purpose}</p>
                {type === 'demo' && (
                  <p className="type-ui-body text-muted-foreground mb-3 flex flex-wrap items-center gap-1.5">
                    Ids:{' '}
                    {DEMO_IDS.map((id) => (
                      <Code key={id}>{id}</Code>
                    ))}
                  </p>
                )}
                <div className="space-y-4">
                  {samples[type].blocks.map((block, index) => (
                    <DemoSection key={index} code={toSource(block)} language="typescript">
                      <Block block={block} project={project} locale="en" />
                    </DemoSection>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      ))}
    </ProjectScope>
  );
}
