import React from 'react';
import { getByCategory, type ComponentEntry } from '@/design-system/components';
import ComponentCard from '../../shared/ComponentCard';

function RegistryList({ category }: { category: ComponentEntry['category'] }) {
  return (
    <div className="space-y-3">
      {getByCategory(category).map((entry) => (
        <ComponentCard key={entry.name} entry={entry} />
      ))}
    </div>
  );
}

export const Primitives = () => <RegistryList category="primitive" />;
export const Composite = () => <RegistryList category="composite" />;
export const SectionLevel = () => <RegistryList category="section" />;
export const Accessibility = () => <RegistryList category="a11y" />;
export const LayoutProviders = () => <RegistryList category="layout" />;
