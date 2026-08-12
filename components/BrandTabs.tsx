'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useRef, useState } from 'react';

import { LRP_TABS, getProductsByCollection } from '@/lib/data';
import ProductCard from './ProductCard';

/**
 * The La Roche-Posay block from the live homepage: a brand heading, three
 * collection tabs, and a lifestyle shot beside that tab's products.
 */
export default function BrandTabs() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tab = LRP_TABS[active];
  const products = getProductsByCollection(tab.handle);
  // The cleansers tab ships without lifestyle art; its first product stands in
  // rather than leaving an empty panel.
  const art = tab.image ?? products[0]?.image ?? null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const nextIndex = (active + dir + LRP_TABS.length) % LRP_TABS.length;
    setActive(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section aria-labelledby={`${uid}-heading`} className="bg-[#F0F2FF] py-12">
      <div className="mx-auto max-w-[1440px] px-4">
        <h2
          id={`${uid}-heading`}
          className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          مجموعات لاروش بوزيه
        </h2>
        <p className="mt-2 max-w-xl text-sm text-ink-mute">
          خط عناية فرنسي مصمَّم للبشرة الحساسة — واقيات شمس ومرطبات وغسولات بتركيبات
          مختبرة إكلينيكيًا.
        </p>

        <div
          role="tablist"
          aria-label="مجموعات لاروش بوزيه"
          onKeyDown={onKeyDown}
          className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1"
        >
          {LRP_TABS.map((t, i) => (
            <button
              key={t.handle}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-[40px] shrink-0 cursor-pointer rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                i === active
                  ? 'border-black bg-black text-white'
                  : 'border-line bg-white text-ink hover:border-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`${uid}-panel-${active}`}
          aria-labelledby={`${uid}-tab-${active}`}
          className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
        >
          {art && (
            <div className="relative hidden aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-line bg-white lg:block">
              <Image
                src={art}
                alt=""
                fill
                sizes="22rem"
                className={tab.image ? 'object-cover' : 'object-contain p-8'}
              />
              <Link
                href={tab.href}
                className="absolute inset-x-4 bottom-4 flex min-h-[44px] items-center justify-center rounded-full bg-black px-5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90"
              >
                تسوّق المجموعة
              </Link>
            </div>
          )}

          <div>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {products.slice(0, 8).map((p) => (
                <li key={p.handle}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
            <Link
              href={tab.href}
              className="mt-6 flex min-h-[44px] w-full items-center justify-center rounded-full bg-black px-5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 lg:hidden"
            >
              تسوّق المجموعة
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
