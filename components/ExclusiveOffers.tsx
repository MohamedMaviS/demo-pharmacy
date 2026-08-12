import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { EXCLUSIVE_OFFERS } from '@/lib/data';

/** "Exclusive Offers" — the portrait promo gallery from the live homepage. */
export default function ExclusiveOffers() {
  const offers = (keyPrefix: string, hidden: boolean) =>
    EXCLUSIVE_OFFERS.map((offer) => (
      <li
        key={`${keyPrefix}-${offer.handle}`}
        className="w-[13rem] shrink-0 snap-start sm:w-[15rem] lg:w-[17rem]"
      >
        <Link
          href={offer.href}
          className="group block"
          tabIndex={hidden ? -1 : undefined}
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-line bg-surface-soft">
            <Image
              src={offer.image}
              alt={offer.title}
              fill
              sizes="(max-width: 640px) 13rem, (max-width: 1024px) 15rem, 17rem"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
            />
          </div>
        </Link>
      </li>
    ));

  return (
    <section aria-labelledby="exclusive-offers" className="mx-auto max-w-[1440px] px-4 py-10">
      <h2
        id="exclusive-offers"
        className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
      >
        عروض حصرية
      </h2>

      <div className="no-scrollbar -mx-4 snap-x snap-mandatory overflow-x-auto">
        {/* 65s: the widest cards of the static rails (17rem portraits), so the
            slowest pass of the three — big artwork drifting fast reads as
            gimmicky. */}
        <div
          className="marquee-x flex w-max pb-1"
          style={{ '--marquee-duration': '65s' } as CSSProperties}
        >
          <ul className="flex gap-4 ps-4">{offers('a', false)}</ul>
          {/* Duplicate half for the seamless loop; aria-hidden + tabIndex -1. */}
          <ul className="flex gap-4 ps-4" aria-hidden="true">
            {offers('b', true)}
          </ul>
        </div>
      </div>
    </section>
  );
}
