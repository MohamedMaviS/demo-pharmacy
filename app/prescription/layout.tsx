import type { Metadata } from 'next';

import { SITE } from '@/lib/data';

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: `ارفع روشتتك | ${SITE.nameAr}`,
  description: 'ارفع صورة الروشتة وفريق الصيادلة هيراجعها ويجهّز طلبك.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
