import React from 'react';
import type { Metadata } from 'next';
import Block from '@/components/portfolio/blocks';
import ProjectScope from '@/components/portfolio/ProjectScope';
import CodeSnippet from '@/components/CodeSnippet';
import Icon from '@/components/ui/Icon';
import { getProject } from '@/content/portfolio';
import { DEMO_IDS } from '@/content/schema';
import PageTitle from '../shared/PageTitle';
import { Note } from '../shared/Samples';
import { sampleGroups, samples } from './samples';
import { toSource } from './to-source';

export const metadata: Metadata = { title: 'Case-Study Kit' };

const PROJECT = 'market-intelligence';

function Contents() {
  return (
    <nav aria-label="Blocks on this page">
      <ul className="ruled-list">
        {sampleGroups.map((group) => (
          <li key={group.id} className="grid items-baseline gap-x-10 py-2 xl:grid-cols-[17rem_minmax(0,1fr)]">
            <span className="type-h4">{group.title}</span>
            <ul className="flex flex-wrap gap-x-6">
              {group.types.map((type) => (
                <li key={type}>
                  <a href={`#${type}`} className="type-body inline-flex min-h-11 items-center">
                    <span className="mark-sweep">{type}</span>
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
      <PageTitle title="Case-study kit" summary="Every block a case study is built from, with the content that makes it." />
      <Note className="mb-12">
        <p>
          A study is written as content, not as a page: <code className="wrap-anywhere">src/content/portfolio/&lt;slug&gt;/&lt;locale&gt;.ts</code>{' '}
          holds a list of chapters, each a list of blocks, and the kit lays it out.
        </p>
        <p>The text and figures below are samples, not results.</p>
      </Note>

      <Contents />

      {sampleGroups.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`} className="pt-section">
          <h2 id={`group-${group.id}`} className="type-h1 mb-8">
            {group.title}
          </h2>
          {group.types.map((type) => (
            <section key={type} id={type} aria-labelledby={`type-${type}`} className="rule-t-strong scroll-mt-6 pt-4 pb-16">
              <h3 id={`type-${type}`} className="type-h3">
                {type}
              </h3>
              <p className="type-body measure-reading mt-1">{samples[type].purpose}</p>
              {type === 'demo' && (
                <p className="type-body measure-reading mt-3">
                  Ids: <code>{DEMO_IDS.join(', ')}</code>
                </p>
              )}
              {samples[type].blocks.map((block, index) => (
                <div key={index} className="pt-8">
                  <Block block={block} project={project} locale="en" />
                  <details className="group mt-6">
                    <summary className="type-body inline-flex min-h-11 cursor-pointer items-center gap-2">
                      <span className="inline-flex group-open:hidden">
                        <Icon name="add" size="sm" />
                      </span>
                      <span className="hidden group-open:inline-flex">
                        <Icon name="horizontal_rule" size="sm" />
                      </span>
                      <span className="mark-sweep">Its content</span>
                    </summary>
                    <CodeSnippet code={toSource(block)} language="ts" />
                  </details>
                </div>
              ))}
            </section>
          ))}
        </section>
      ))}
    </ProjectScope>
  );
}
