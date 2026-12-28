'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import ArrowLink from '@/components/ui/ArrowLink';
import { useWorld } from '@/context/WorldContext';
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
    setValues(`${round(size, 1)}px / ${round(parseFloat(style.lineHeight) / size, 2)} · ${style.fontWeight}`);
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
    <li>
      <p ref={ref} className={`${role.cls} wrap-anywhere`}>
        {marked(role.sample)}
      </p>
      <div className="guide-role__words">
        <CopyName name={role.cls} />
        <span className="type-ui-body">{role.use}</span>
        <span className="type-ui-body nums-tabular text-quiet" dir="ltr">
          {values}
        </span>
      </div>
    </li>
  );
}

function Roles({ roles }: { roles: TypeRole[] }) {
  return (
    <ul className="guide-type-roles">
      {roles.map((role) => (
        <RoleRow key={role.role} role={role} />
      ))}
    </ul>
  );
}

export default function TypeScaleSection() {
  const { resolvedAppearance } = useWorld();
  return (
    <>
      <div className="guide-faces" data-world="original" data-appearance={resolvedAppearance}>
        <figure>
          <p className="guide-faces__serif">Keep the idea</p>
          <figcaption>
            <span className="type-h4">Hedvig Letters Serif</span>
            <span className="type-body text-quiet">Titles, large sentences and figures. One weight, never bold.</span>
          </figcaption>
        </figure>
        <figure>
          <p className="guide-faces__sans">
            Everything that is read in lines or pressed is set in this one. It is plain, a little wide, and clear at 14 pixels.
          </p>
          <figcaption>
            <span className="type-h4">Schibsted Grotesk</span>
            <span className="type-body text-quiet">Text, labels and controls. 400, 500 and 600.</span>
          </figcaption>
        </figure>
        <figure>
          <p lang="ar" dir="rtl" className="guide-faces__serif guide-faces__tajawal">
            أبقِ الفكرة
          </p>
          <figcaption>
            <span className="type-h4">Tajawal</span>
            <span className="type-body text-quiet">Titles in Arabic, in bold.</span>
          </figcaption>
        </figure>
        <figure>
          <p lang="ar" dir="rtl" className="guide-faces__sans">
            للنص العربي المقاسات نفسها، مع مسافة أكبر بين السطور.
          </p>
          <figcaption>
            <span className="type-h4">Tajawal</span>
            <span className="type-body text-quiet">Text in Arabic, in the same face. 400, 500 and 700.</span>
          </figcaption>
        </figure>
        <figure>
          <p lang="fa" dir="rtl" className="guide-faces__serif guide-faces__tajawal">
            ایده را نگه دار
          </p>
          <figcaption>
            <span className="type-h4">Estedad</span>
            <span className="type-body text-quiet">Titles in Persian, in bold. Tajawal lacks five of its letters.</span>
          </figcaption>
        </figure>
        <figure>
          <p lang="fa" dir="rtl" className="guide-faces__sans">
            متن فارسی همان اندازه‌ها را دارد، با فاصلهٔ بیشتر میان سطرها.
          </p>
          <figcaption>
            <span className="type-h4">Estedad</span>
            <span className="type-body text-quiet">Text in Persian. The letters are joined, so they are never tracked.</span>
          </figcaption>
        </figure>
      </div>
      <Note className="mt-14">
        <p>
          These are the faces of the Original world, all of them open source. Another world may set its titles and its text in
          faces of its own. Code is in IBM Plex Mono.
        </p>
        <p>
          <ArrowLink href="/design/typography">Every role in every world and language</ArrowLink>
        </p>
      </Note>

      <Part title="Pages and articles">
        <Note className="mb-12">
          <p>
            A role sets the family, size, line height, tracking and weight together, so a size never travels alone. These
            grow with the window. The figures are measured here and now.
          </p>
        </Note>
        <Roles roles={EDITORIAL_ROLES} />
      </Part>

      <Part title="Tools and forms">
        <Note className="mb-12">
          <p>Fixed sizes: a tool does not change its type with the window. Nothing on the site is smaller than 14 pixels.</p>
        </Note>
        <Roles roles={INTERFACE_ROLES} />
      </Part>

      <Usage
        code={`import { Heading, Text } from '@/design-system';

<Heading level={1} size="title">Career Coach</Heading>
<Text variant="lead" measure="lead">…</Text>
<p className="type-body-sm text-quiet">Product owner, Helsinki</p>`}
      />
    </>
  );
}
