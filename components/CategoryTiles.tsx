import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { CATEGORY_TILES } from '@/lib/data';

/** The 10 category tiles that sit directly under the hero on the live site. */
export default function CategoryTiles() {
  const tiles = (keyPrefix: string, hidden: boolean) =>
    CATEGORY_TILES.map((tile) => (
      <li key={`${keyPrefix}-${tile.handle}`} className="w-[8.5rem] shrink-0 snap-start sm:w-[10.5rem]">
        <Link
          href={tile.href}
          className="group block"
          tabIndex={hidden ? -1 : undefined}
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-[10px] border border-line bg-surface-soft">
            <Image
              src={tile.image}
              alt=""
              fill
              sizes="(max-width: 640px) 8.5rem, 10.5rem"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none"
            />
          </div>
          <span className="mt-2.5 block text-center text-[13px] font-medium leading-snug text-ink transition-colors duration-200 group-hover:text-brand">
            {tile.label}
          </span>
        </Link>
      </li>
    ));

  return (
    <section aria-label="الأقسام" className="mx-auto max-w-[1440px] px-4 py-8">
      <div className="no-scrollbar -mx-4 snap-x snap-mandatory overflow-x-auto">
        {/* 55s: 10 small square tiles, half the width of the offers rail, so a
            mid-range pass keeps the perceived drift even across rails. */}
        <div
          className="marquee-x flex w-max pb-1"
          style={{ '--marquee-duration': '55s' } as CSSProperties}
        >
          <ul className="flex gap-4 ps-4 sm:gap-5 sm:ps-5">{tiles('a', false)}</ul>
          {/* Duplicate half for the seamless -50%-equivalent loop; invisible
              to assistive tech and out of the tab order. */}
          <ul className="flex gap-4 ps-4 sm:gap-5 sm:ps-5" aria-hidden="true">
            {tiles('b', true)}
          </ul>
        </div>
      </div>
    </section>
  );
}
