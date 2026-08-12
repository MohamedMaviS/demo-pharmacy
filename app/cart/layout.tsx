import type { Metadata } from 'next';

import { SITE } from '@/lib/data';

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: `سلة التسوّق | ${SITE.nameAr}`,
  description: 'راجع منتجات سلتك وأكمل طلبك من صيدلية ديمو.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
