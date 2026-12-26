'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { marked } from '@/utils/marked';
import CopyName from '../../shared/CopyName';
import { Note, Part } from '../../shared/Samples';
import Usage from '../../shared/Usage';
import { EDITORIAL_ROLES, INTERFACE_ROLES, type TypeRole } from './type-roles';

const round = (value: number, digits: number) => Number(value.toFixed(digits));

/** Size, line height and weight as the browser computes them, kept up to date as the window changes. */
function useComputedType() {
  const [values, setValues] = useState('');
  const ref = useRef<HTMLParagraphElement>(null);
  const read = useCallback(() => {
    if (!ref.current) return;
    const style = getComputedStyle(ref.current);
    const size = parseFloat(style.fontSize);
    setValues(`${round(size, 1)}px, line height ${round(parseFloat(style.lineHeight) / size, 2)}, weight ${style.fontWeight}`);
  }, []);
  useEffect(() => {
    read();
    void document.fonts.ready.then(read);
    window.addEventListener('resize', read);
    // A change of world or language sets other values.
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-world', 'data-appearance', 'lang'] });
    return () => {
      window.removeEventListener('resize', read);
      observer.disconnect();
    };
  }, [read]);
  return { ref, values };
}

function RoleRow({ role }: { role: TypeRole }) {
  const { ref, values } = useComputedType();
  return (
    <li className="pt-3 pb-8">
      <div className="mb-3 flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <CopyName name={role.cls} />
        <span className="type-ui-body">{role.use}</span>
        <span className="type-ui-body text-quiet lg:ms-auto">{values}</span>
      </div>
      <p ref={ref} className={`${role.cls} wrap-anywhere`}>
        {marked(role.sample)}
      </p>
    </li>
  );
}

function Roles({ roles }: { roles: TypeRole[] }) {
  return (
    <ul className="ruled-list">
      {roles.map((role) => (
        <RoleRow key={role.role} role={role} />
      ))}
    </ul>
  );
}

export default function TypeScaleSection() {
  return (
    <>
      <Note className="mb-12">
        <p>
          Pages are set in IBM Plex Sans, Arabic and Persian in IBM Plex Sans Arabic, code in IBM Plex Mono. There are two
          weights, 400 and 600, and nothing is smaller than 14 pixels.
        </p>
        <p>
          A role sets size, line height, tracking and weight together. The sizes below are the ones in this window; the
          editorial ones grow with it.
        </p>
        <p>
          <Link href="/design/typography" className="link">
            See every role in every world and language
          </Link>
        </p>
      </Note>

      <h2 className="type-h2 mb-6">Pages and articles</h2>
      <Roles roles={EDITORIAL_ROLES} />

      <Part title="Tools and forms">
        <Roles roles={INTERFACE_ROLES} />
      </Part>

      <Part title="Arabic and Persian">
        <Note className="mb-8">
          <p>
            The script joins its letters, so it is never tracked, and it has taller strokes, so large type has a line height
            of at least 1.35. The two largest roles are a step smaller than in the Latin languages.
          </p>
        </Note>
        <div className="ruled-list">
          <p lang="ar" dir="rtl" className="type-display pt-4 pb-8">
            دراسات الحالة
          </p>
          <p lang="fa" dir="rtl" className="type-lead measure-lead pt-4 pb-8">
            متن فارسی همان اندازه‌ها را دارد، با فاصلهٔ بیشتر میان سطرها.
          </p>
        </div>
      </Part>

      <Part title="In code">
        <Usage
          title="Headings and text"
          code={`import { Heading, Text } from '@/design-system';

<Heading level={1} size="title">Career Coach</Heading>
<Text variant="lead" measure="lead">…</Text>
<p className="type-body-sm text-quiet">Product owner, Helsinki</p>`}
        />
      </Part>
    </>
  );
}
