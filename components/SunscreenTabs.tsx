'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';

import { SUNSCREEN_TABS } from '@/lib/data';

/** Same CDN width trick as the hero — a <picture> bypasses next/image's loader. */
const sized = (url: string, w: number) => `${url}${url.includes('?') ? '&' : '?'}width=${w}`;

/**
 * "Sunscreens Best Sellers" — four brand tabs, each swapping a full-width
 * banner. Desktop and mobile crops are separate artwork, hence <picture>.
 */
export default function SunscreenTabs() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tab = SUNSCREEN_TABS[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const nextIndex = (active + dir + SUNSCREEN_TABS.length) % SUNSCREEN_TABS.length;
    setActive(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section aria-labelledby={`${uid}-heading`} className="mx-auto max-w-[1440px] px-4 py-10">
      <h2
        id={`${uid}-heading`}
        className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
      >
        أفضل واقيات الشمس
      </h2>

      <div
        role="tablist"
        aria-label="ماركات واقيات الشمس"
        onKeyDown={onKeyDown}
        className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1"
      >
        {SUNSCREEN_TABS.map((t, i) => (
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
        className="mt-5"
      >
        <Link
          href={tab.href}
          className="block overflow-hidden rounded-[10px] border border-line"
          aria-label={`تسوّق واقيات الشمس من ${tab.label}`}
        >
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={`${sized(tab.desktop, 1000)} 1000w, ${sized(tab.desktop, 1440)} 1440w`}
              sizes="100vw"
            />
            <img
              src={sized(tab.mobile, 800)}
              srcSet={`${sized(tab.mobile, 480)} 480w, ${sized(tab.mobile, 800)} 800w`}
              sizes="100vw"
              alt={`واقيات الشمس من ${tab.label}`}
              className="w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </Link>
      </div>
    </section>
  );
}
