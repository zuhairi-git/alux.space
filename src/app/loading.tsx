'use client';

import WorldLoader from '@/components/worlds/WorldLoader';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslation } from '@/utils/translations';

/**
 * Page-level loading state for route segments that suspend. It fades in
 * only after ~200ms (see .page-loader), so fast navigations show nothing,
 * and it wears the active world's loader.
 */
export default function Loading() {
  const { locale } = useLanguage();
  return (
    <div className="page-loader">
      <WorldLoader size="lg" label={getTranslation(locale, 'loading.page')} />
    </div>
  );
}
