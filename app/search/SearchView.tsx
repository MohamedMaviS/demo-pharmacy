'use client';

import { Search, TrendingUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

import CollectionView from '@/components/CollectionView';
import SectionHeader from '@/components/SectionHeader';
import CategoryCard from '@/components/CategoryCard';
import { PRODUCTS, BRAND_CHIPS, MENU_TREE, getCollection } from '@/lib/data';

const TRENDING = ['فيتامين', 'سيرافي', 'واقي شمس', 'بانثينول', 'شامبو', 'حفاضات', 'لاروش', 'مكمل'];

export default function SearchView() {
  const searchParams = useSearchParams();
  const [q, setQ] = useState(() => searchParams.get('q') ?? '');

  // Keep the field in sync when the header search (or any link) lands here
  // with a new ?q= param.
  useEffect(() => {
    setQ(searchParams.get('q') ?? '');
  }, [searchParams]);

  const trimmed = q.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed),
      )
    : [];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8">
      <div className="mb-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {trimmed ? 'نتائج البحث' : 'ابحث وتصفّح'}
        </h1>
        <p className="mt-1 text-sm text-ink-mute">
          {trimmed
            ? `${results.length.toLocaleString('ar-EG')} نتيجة لـ "${q}"`
            : `استكشف ${MENU_TREE.length.toLocaleString('ar-EG')} أقسام رئيسية بأكثر من ${PRODUCTS.length.toLocaleString('ar-EG')} منتج`}
        </p>
      </div>

      <label htmlFor="search-q" className="sr-only">ابحث في المتجر</label>
      <div className="mx-auto mt-5 flex max-w-xl items-center gap-2 rounded-full border border-line bg-surface-soft px-5 py-3 transition-colors duration-200 focus-within:border-black">
        <Search size={20} className="text-ink-mute" aria-hidden="true" />
        <input
          id="search-q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoFocus
          placeholder="عن إيه بتدوّر؟"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-mute"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ('')}
            aria-label="مسح"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-ink-mute transition-colors hover:bg-surface-sunken hover:text-ink"
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Trending searches */}
      <div className="mx-auto mt-3 flex max-w-2xl flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-mute">
          <TrendingUp size={13} aria-hidden="true" /> شائع:
        </span>
        {TRENDING.map((t) => (
          <button
            key={t}
            onClick={() => setQ(t)}
            className="min-h-[32px] cursor-pointer rounded-full border border-line bg-white px-3 text-xs font-medium text-ink-soft transition-colors hover:border-black hover:text-ink"
          >
            {t}
          </button>
        ))}
      </div>

      {!trimmed ? (
        <>
          <section className="mt-12" aria-label="كل الأقسام">
            <SectionHeader eyebrow="تصفّح" title="كل الأقسام" />
            <div className="space-y-10">
              {MENU_TREE.map((group) => {
                const collections = group.children
                  .map((c) => getCollection(c.handle))
                  .filter((c): c is NonNullable<typeof c> => Boolean(c));
                if (collections.length === 0) return null;
                return (
                  <div key={group.handle}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h2 className="text-lg font-semibold tracking-tight text-ink">
                        {group.label}
                      </h2>
                      <Link
                        href={group.href}
                        className="flex min-h-[36px] cursor-pointer items-center text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-brand hover:underline"
                      >
                        عرض الكل
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                      {collections.map((c) => (
                        <CategoryCard key={c.handle} collection={c} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-12" aria-label="ماركات شهيرة">
            <SectionHeader eyebrow="ماركات" title="علامات شهيرة" />
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {BRAND_CHIPS.map((b) => (
                <Link
                  key={b.label}
                  href={b.href}
                  className="group flex cursor-pointer flex-col items-center gap-2 text-center"
                >
                  <div className="relative h-20 w-20 overflow-hidden rounded-full border border-line bg-surface-soft transition-colors duration-200 group-hover:border-black">
                    <Image src={b.logo} alt={b.label} fill sizes="80px" className="object-contain p-2" />
                  </div>
                  <span className="text-xs font-medium text-ink-soft transition-colors duration-200 group-hover:text-ink">
                    {b.label}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </>
      ) : results.length === 0 ? (
        <div className="mx-auto mt-10 max-w-md rounded-[10px] border border-line bg-white p-10 text-center">
          <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-surface-soft text-ink-mute">
            <Search size={26} aria-hidden="true" />
          </div>
          <p className="text-base font-semibold text-ink">مفيش نتائج لـ «{q}»</p>
          <p className="mt-1 text-sm text-ink-mute">جرّب كلمة مختلفة، أو من الأكثر بحثًا:</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {TRENDING.slice(0, 5).map((t) => (
              <button
                key={t}
                onClick={() => setQ(t)}
                className="min-h-[36px] cursor-pointer rounded-full border border-line bg-white px-3 text-xs font-medium text-ink-soft transition-colors hover:border-black hover:text-ink"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <CollectionView key={trimmed} products={results} collectionTitle={`نتائج "${q}"`} />
        </div>
      )}
    </div>
  );
}
