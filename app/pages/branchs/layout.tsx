import type { Metadata } from 'next';

import { SITE } from '@/lib/data';

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: `فروعنا | ${SITE.nameAr}`,
  description: 'عناوين ومواعيد فروع صيدلية ديمو.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
