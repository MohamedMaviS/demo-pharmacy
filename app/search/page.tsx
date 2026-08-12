import type { Metadata } from 'next';
import { Suspense } from 'react';

import SearchView from './SearchView';
import { SITE } from '@/lib/data';

export const metadata: Metadata = {
  title: `ابحث وتصفّح | ${SITE.nameAr}`,
  description:
    'ابحث في كل أقسام صيدلية ديمو — أدوية، عناية بالبشرة والشعر، فيتامينات، مكياج، ومستلزمات الأم والطفل.',
};

/**
 * Server shell so the page can carry real metadata; the interactive view is a
 * client component and needs the Suspense boundary for `useSearchParams`.
 */
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-8">
          <div className="skeleton mx-auto h-12 max-w-xl rounded-full bg-surface-soft" aria-hidden="true" />
        </div>
      }
    >
      <SearchView />
    </Suspense>
  );
}
