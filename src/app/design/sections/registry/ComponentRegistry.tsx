import React from 'react';
import { getByCategory, type ComponentEntry } from '@/design-system/components';
import ComponentRow from '../../shared/ComponentRow';

function RegistryList({ category }: { category: ComponentEntry['category'] }) {
  return (
    <ul className="ruled-list">
      {getByCategory(category).map((entry) => (
        <ComponentRow key={entry.name} entry={entry} />
      ))}
    </ul>
  );
}

export const Primitives = () => <RegistryList category="primitive" />;
export const Composite = () => <RegistryList category="composite" />;
export const SectionLevel = () => <RegistryList category="section" />;
export const Accessibility = () => <RegistryList category="a11y" />;
export const LayoutProviders = () => <RegistryList category="layout" />;
