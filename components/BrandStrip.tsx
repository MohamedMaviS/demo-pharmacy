import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { BRAND_CHIPS } from '@/lib/data';

/**
 * "Shop by brands" — the logo strip from the live homepage. The logos are
 * background-removed PNGs at wildly different aspect ratios, so every tile is a
 * fixed square with object-contain padding; anything else crops a wordmark.
 */
export default function BrandStrip() {
  const brands = (keyPrefix: string, hidden: boolean) =>
    BRAND_CHIPS.map((brand) => (
      <li key={`${keyPrefix}-${brand.handle}`} className="w-[7.5rem] shrink-0 snap-start sm:w-[9rem]">
        <Link
          href={brand.href}
          className="group block"
          title={brand.label}
          tabIndex={hidden ? -1 : undefined}
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-full border border-line bg-surface-soft transition-colors duration-200 group-hover:border-brand">
            <Image
              src={brand.logo}
              alt={brand.label}
              fill
              sizes="(max-width: 640px) 7.5rem, 9rem"
              className="object-contain p-5"
            />
          </div>
          <span className="mt-2.5 block truncate text-center text-[13px] font-medium text-ink-mute transition-colors duration-200 group-hover:text-brand">
            {brand.label}
          </span>
        </Link>
      </li>
    ));

  return (
    <section aria-labelledby="shop-by-brands" className="mx-auto max-w-[1440px] px-4 py-10">
      <h2
        id="shop-by-brands"
        className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
      >
        تسوّق حسب الماركة
      </h2>

      <div className="no-scrollbar -mx-4 snap-x snap-mandatory overflow-x-auto">
        {/* 45s: the smallest items of the four rails (logo circles), so the
            quickest pass — a slow pass here would look stalled next to the
            wider cards drifting at the same px/s. */}
        <div
          className="marquee-x flex w-max pb-1"
          style={{ '--marquee-duration': '45s' } as CSSProperties}
        >
          <ul className="flex gap-4 ps-4">{brands('a', false)}</ul>
          {/* Duplicate half for the seamless loop; aria-hidden + tabIndex -1. */}
          <ul className="flex gap-4 ps-4" aria-hidden="true">
            {brands('b', true)}
          </ul>
        </div>
      </div>
    </section>
  );
}
