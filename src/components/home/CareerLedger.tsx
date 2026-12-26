import React from 'react';
import Icon from '@/components/ui/Icon';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import SectionHead from './SectionHead';

/** Who Ali is, the current role, the path here, and what the work is made with. */
export default function CareerLedger({ copy }: { copy: HomeLocaleCopy }) {
  return (
    <section
      id="digital-dreams"
      className="py-16 md:py-24 border-y border-[var(--border-subtle)] bg-[var(--surface-1)]/60"
    >
      <div className="container mx-auto px-4 max-w-6xl space-y-8">
        <SectionHead kicker={copy.ledgerKicker} title={copy.ledgerTitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 surface-panel rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="type-h3">
              {copy.aboutHeading}
            </h3>
            {copy.aboutParagraphs.map((para) => (
              <p key={para} className="type-body text-[var(--muted-foreground)]">
                {para}
              </p>
            ))}
            <div className="pt-3 flex flex-wrap gap-2">
              {copy.spokenLanguages.map((lang) => (
                <span
                  key={lang.code}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl surface-elevated type-micro"
                >
                  <strong className="font-semibold text-[var(--primary)]">{lang.code}</strong>
                  <span className="font-semibold">{lang.name}</span>
                  <span className="text-[var(--muted-foreground)]">· {lang.level}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-[var(--border-strong)]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 type-micro text-[var(--primary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" />
                <span>{copy.nowBadge}</span>
              </div>
              <h3 className="type-h3">{copy.nowRole}</h3>
              <div className="flex items-center justify-between type-micro nums-tabular text-[var(--muted-foreground)] pb-2 border-b border-[var(--border-subtle)]">
                <span>{copy.nowCompany}</span>
                <span>{copy.nowPeriod}</span>
              </div>
              <ul className="space-y-2.5 pt-1">
                {copy.nowBullets.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 type-body-sm text-[var(--foreground)]/90">
                    <Icon name="check" size="xs" tone="primary" className="mt-1 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div id="work-experience" className="surface-panel rounded-3xl p-6 sm:p-8">
          <h3 className="type-h4 mb-6">{copy.careerHeading}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.careerEntries.map((entry, idx) => (
              <div
                key={entry.role + entry.period}
                className="rounded-2xl surface-elevated p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="type-micro nums-tabular font-bold text-[var(--primary)]">
                      0{idx + 1}
                    </span>
                    <span className="type-micro nums-tabular text-[var(--muted-foreground)]">
                      {entry.period}
                    </span>
                  </div>
                  <h4 className="type-body font-semibold text-[var(--foreground)]">{entry.role}</h4>
                  <div className="type-micro font-semibold text-[var(--primary)] mt-0.5 mb-3">
                    {entry.company}
                  </div>
                  <p className="type-body-sm text-[var(--muted-foreground)]">
                    {entry.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="strengths-skills" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 surface-panel rounded-3xl p-6 sm:p-8">
            <h3 className="type-h4 mb-5">{copy.capabilitiesHeading}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {copy.capabilities.map((cap) => (
                <div key={cap.title} className="rounded-2xl surface-elevated p-4 space-y-2">
                  <div className="h-9 w-9 rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] flex items-center justify-center">
                    <Icon name={cap.icon} size="sm" />
                  </div>
                  <h4 className="type-body-sm font-semibold">{cap.title}</h4>
                  <p className="type-body-sm text-[var(--muted-foreground)]">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="type-h4 mb-5">{copy.stackHeading}</h3>
              <div className="space-y-4">
                {copy.stackGroups.map((group) => (
                  <div key={group.label}>
                    <div className="type-micro text-[var(--muted-foreground)] mb-2">{group.label}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tool) => (
                        <span
                          key={tool}
                          className="type-micro px-2.5 py-1 rounded-lg surface-elevated text-[var(--foreground)]/85"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
