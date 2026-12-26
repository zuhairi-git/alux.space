import React from 'react';
import type { Metadata } from 'next';
import { Blocks } from '@/components/portfolio/blocks';
import ProjectScope from '@/components/portfolio/ProjectScope';
import CodeSnippet from '@/components/CodeSnippet';
import ArrowLink from '@/components/ui/ArrowLink';
import { getProject } from '@/content/portfolio';
import { DEMO_IDS } from '@/content/schema';
import PageTitle from '../shared/PageTitle';
import { Note } from '../shared/Samples';
import { sampleGroups, samples } from './samples';
import { toSource } from './to-source';

export const metadata: Metadata = { title: 'Case-Study Kit' };

const PROJECT = 'market-intelligence';

/** Every block a case study can be made of, rendered by the kit itself from sample content. */
export default function CaseStudyKitPage() {
  const project = getProject(PROJECT)!;

  return (
    <ProjectScope project={PROJECT}>
      <PageTitle id="case-study-kit" title="Case-study kit" summary="Every block a case study is built from, with the content that makes it." />
      <Note>
        <p>
          A study is written as content, not as a page: <code className="wrap-anywhere">src/content/portfolio/&lt;slug&gt;/&lt;locale&gt;.ts</code>{' '}
          holds a list of chapters, each a list of blocks, and the kit lays it out.
        </p>
        <p>The text and figures below are samples, not results.</p>
        <p>
          <ArrowLink href="/en/portfolio/axiom">A finished study</ArrowLink>
        </p>
      </Note>

      <nav aria-label="Blocks on this page" className="guide-blocks">
        {sampleGroups.map((group) => (
          <div key={group.id}>
            <p className="type-h4">{group.title}</p>
            <ul className="type-body">
              {group.types.map((type) => (
                <li key={type}>
                  <a href={`#${type}`}>
                    <span className="mark-sweep">{type}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {sampleGroups.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`} className="guide-part">
          <h2 id={`group-${group.id}`} className="type-h1">
            {group.title}
          </h2>
          {group.types.map((type) => (
            <section key={type} id={type} aria-labelledby={`type-${type}`} className="guide-block">
              <header>
                <h3 id={`type-${type}`} className="type-h3">
                  {type}
                </h3>
                <p className="type-body text-quiet">{samples[type].purpose}</p>
                {type === 'demo' && (
                  <p className="type-body text-quiet">
                    Ids: <code className="wrap-anywhere">{DEMO_IDS.join(', ')}</code>
                  </p>
                )}
              </header>
              <Blocks blocks={samples[type].blocks} project={project} locale="en" />
              <details>
                <summary className="type-ui-body">
                  <span className="mark-sweep">Its content</span>
                </summary>
                <CodeSnippet code={samples[type].blocks.map((block) => toSource(block)).join(',\n')} language="ts" />
              </details>
            </section>
          ))}
        </section>
      ))}
    </ProjectScope>
  );
}
