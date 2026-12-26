import React from 'react';
import Mark from '@/components/ui/Mark';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { marked } from '@/utils/marked';

/** What the work is against, then the roles as ruled rows, the current one marked. */
export default function Career({ copy }: { copy: HomeLocaleCopy }) {
  return (
    <section id="digital-dreams" className="index pt-section">
      <p className="max-w-[24em] px-page pb-8 type-h2 font-normal text-pretty">{marked(copy.complexity)}</p>
      <h2 className="sr-only">{copy.careerHeading}</h2>
      <ol id="work-experience" className="ruled-list rule-b">
        {copy.career.map((entry, index) => (
          <li key={entry.period} className="index-grid index-role px-page py-4">
            <div>
              <h3 className="type-h2">{entry.role}</h3>
              <ul className="mt-2 max-w-[40em] space-y-1 type-body-sm">
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <p className="index-role__place type-body-sm">
              {entry.company.split(' · ').map((part) => (
                <span key={part} className="block">
                  {part}
                </span>
              ))}
            </p>
            <p className="type-lead">{index === 0 ? <Mark>{entry.period}</Mark> : entry.period.split(' · ')[0]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
