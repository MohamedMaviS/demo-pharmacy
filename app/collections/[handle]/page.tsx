import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

import CollectionView from '@/components/CollectionView';
import {
  COLLECTIONS,
  SITE,
  getCollection,
  getProductsByCollection,
} from '@/lib/data';

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ handle: c.handle }));
}

export function generateMetadata({ params }: { params: { handle: string } }): Metadata {
  const collection = getCollection(params.handle);
  const title = collection?.title ?? 'الأقسام';
  const desc = `تسوّق ${title} من ${SITE.nameAr} بأفضل الأسعار والعروض.`;
  return {
    title: `${title} | ${SITE.nameAr}`,
    description: desc,
    openGraph: { title, description: desc, type: 'website' },
  };
}

export default function CollectionPage({ params }: { params: { handle: string } }) {
  const collection = getCollection(params.handle);
  if (!collection) notFound();

  const products = getProductsByCollection(params.handle);
  const children = COLLECTIONS.filter((c) => c.group === params.handle);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6">
      <nav aria-label="فتات الخبز" className="mb-4 flex items-center gap-1 text-xs text-ink-mute">
        <Link href="/" className="cursor-pointer rounded transition-colors duration-200 hover:text-brand">
          الرئيسية
        </Link>
        <ChevronLeft size={12} aria-hidden="true" />
        <Link href="/search" className="cursor-pointer rounded transition-colors duration-200 hover:text-brand">
          كل المنتجات
        </Link>
        <ChevronLeft size={12} aria-hidden="true" />
        <span className="text-ink-soft">{collection.title}</span>
      </nav>

      {/* The product count lives in CollectionView, next to the sort bar, so it
          tracks the active filters instead of restating the unfiltered total. */}
      <h1 className="mb-5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {collection.title}
      </h1>

      {collection.banner && (
        <div className="relative mb-6 aspect-[16/6] overflow-hidden rounded-[10px] border border-line bg-surface-soft sm:aspect-[16/4]">
          <Image
            src={collection.banner}
            alt={collection.title}
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
            priority
          />
        </div>
      )}

      {children.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2" aria-label="الأقسام الفرعية">
          {children.map((c) => (
            <Link
              key={c.handle}
              href={`/collections/${c.handle}`}
              className="flex min-h-[40px] cursor-pointer items-center rounded-full border border-line bg-white px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-black"
            >
              {c.title}
            </Link>
          ))}
        </div>
      )}

      <CollectionView products={products} collectionTitle={collection.title} />
    </div>
  );
}
