import React from 'react';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';

function Code({ children }: { children: React.ReactNode }) {
  return <code className="type-ui-meta font-mono bg-foreground/8 px-1 rounded">{children}</code>;
}

const RULES: { name: string; flags: React.ReactNode; fix: React.ReactNode; exceptions: React.ReactNode }[] = [
  {
    name: 'design-system/no-hardcoded-colors',
    flags: (
      <>
        Hex color literals (<Code>#xxx</Code>, <Code>#xxxxxx</Code>, <Code>#xxxxxxxx</Code>) in string and template
        literals.
      </>
    ),
    fix: (
      <>
        Replace with <Code>var(--token-name)</Code> or import from <Code>@/design-system</Code>.
      </>
    ),
    exceptions: (
      <>
        For canvas/SVG contexts that can&apos;t read CSS variables, use <Code>palette.*</Code> from tokens.ts and add an
        eslint-disable comment with reason.
      </>
    ),
  },
  {
    name: 'design-system/no-raw-html-elements',
    flags: (
      <>
        <Code>{'<button>'}</Code>, <Code>{'<input>'}</Code> and <Code>{'<select>'}</Code> written by hand.
      </>
    ),
    fix: (
      <>
        Use <Code>Button</Code>, <Code>Input</Code> or <Code>Select</Code> from <Code>@/components/ui</Code>.
      </>
    ),
    exceptions: 'The files in src/components/ui, the mobile prototypes and this showcase are not checked.',
  },
  {
    name: 'design-system/no-arbitrary-type',
    flags: (
      <>
        Type set by hand: sizes such as <Code>text-[10px]</Code>, weights above 700, and font families named directly.
      </>
    ),
    fix: (
      <>
        Use a <Code>type-*</Code> utility, or <Code>Text</Code>, <Code>Heading</Code> or <Code>Prose</Code>.
      </>
    ),
    exceptions: 'The mobile prototypes use the type scales of their platforms.',
  },
];

const CHECKLIST = [
  'No new hardcoded hex colors (npm run lint)',
  'New tokens added to both tokens.css and tokens.ts',
  'Component works in all 3 themes',
  'Component registered in components.ts (if reusable)',
  'Accessibility: keyboard navigable, screen reader tested',
  'Build passes: npm run build',
];

const LABEL = 'type-ui-meta font-medium text-muted-foreground';

export default function LintRulesSection() {
  return (
    <div className="space-y-4">
      {RULES.map((rule) => (
        <div key={rule.name} className="theme-card-flex p-5 rounded-xl space-y-3">
          <div className="flex items-center gap-2">
            <Icon name="rule" className="text-primary" />
            <h2 className="type-ui-body font-semibold wrap-anywhere">{rule.name}</h2>
          </div>
          <dl className="space-y-3 type-ui-body">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className={LABEL}>Severity</dt>
                <dd>
                  <Badge variant="error">error</Badge>
                </dd>
              </div>
              <div>
                <dt className={LABEL}>Scope</dt>
                <dd className="font-mono type-ui-meta">src/components/** &amp; src/app/**</dd>
              </div>
            </div>
            <div>
              <dt className={LABEL}>What it flags</dt>
              <dd className="text-muted-foreground">{rule.flags}</dd>
            </div>
            <div>
              <dt className={LABEL}>How to fix</dt>
              <dd className="text-muted-foreground">{rule.fix}</dd>
            </div>
            <div>
              <dt className={LABEL}>Exceptions</dt>
              <dd className="text-muted-foreground">{rule.exceptions}</dd>
            </div>
          </dl>
        </div>
      ))}

      <div className="theme-card-flex p-5 rounded-xl space-y-3">
        <h2 className="type-ui-body font-semibold">Pre-commit Checklist</h2>
        <ul className="space-y-2 type-ui-body">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Icon name="check_box_outline_blank" size="sm" className="text-primary mt-0.5" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
