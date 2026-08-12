import type { Metadata } from 'next';

import { SITE } from '@/lib/data';

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: `الوظائف | ${SITE.nameAr}`,
  description: 'الوظائف المتاحة والانضمام لفريق صيدلية ديمو.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
