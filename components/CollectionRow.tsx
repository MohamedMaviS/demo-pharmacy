'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

import type { Product } from '@/lib/data';
import ProductCard from './ProductCard';

type Props = {
  /** Omit for the headingless "picked for you" row the live site opens with. */
  title?: string;
  href?: string;
  hrefLabel?: string;
  products: Product[];
  className?: string;
  /**
   * Seconds for one full loop of the marquee. Default 70s: at ~15 products ×
   * 14rem cards this is the widest of the four rails, so it gets the slow end
   * of the 40–70s budget to keep the perceived drift close to the others.
   */
  duration?: number;
};

/**
 * The product carousel behind most of the live homepage's shelves: a heading
 * with a "shop now" link, then a self-drifting marquee rail. The list is
 * rendered twice inside the animated track (the clone is aria-hidden and out
 * of the tab order); native drag/swipe and the desktop arrows still scroll
 * the wrapper and hold the drift while the user is interacting.
 */
export default function CollectionRow({
  title,
  href,
  hrefLabel = 'تسوّق الآن',
  products,
  className = '',
  duration = 70,
}: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const clone = useRef<HTMLUListElement>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [paused, setPaused] = useState(false);

  const sync = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    // scrollLeft is negative in RTL, so compare on magnitude.
    const pos = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(pos <= 4);
    setAtEnd(pos >= max - 4);
  }, []);

  /**
   * Hold the drift while the user scrolls/drags or clicks an arrow, then let
   * it resume once they've been idle for a few seconds. Hover and keyboard
   * focus pause via CSS (`:hover` / `:focus-within`), independent of this.
   */
  const holdMarquee = useCallback(() => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 6000);
  }, []);

  useEffect(() => {
    sync();
    const el = rail.current;
    if (!el) return;
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('resize', sync);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, [sync]);

  useEffect(() => {
    // ProductCard owns its links and add-to-cart button, so pull the clone's
    // focusables out of the tab order imperatively — aria-hidden alone does
    // not remove them from keyboard navigation.
    clone.current
      ?.querySelectorAll('a, button')
      .forEach((el) => el.setAttribute('tabindex', '-1'));
  }, [products]);

  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    holdMarquee();
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.85), behavior: 'smooth' });
  };

  if (!products.length) return null;

  const headingId = title ? `row-${title.replace(/\s+/g, '-')}` : undefined;

  const items = (keyPrefix: string) =>
    products.map((p) => (
      <li
        key={`${keyPrefix}-${p.handle}`}
        className="w-[9.5rem] shrink-0 snap-start sm:w-[12rem] lg:w-[14rem]"
      >
        <ProductCard product={p} />
      </li>
    ));

  return (
    <section
      className={`mx-auto max-w-[1440px] px-4 py-8 ${className}`}
      aria-labelledby={headingId}
      aria-label={title ? undefined : 'منتجات مختارة'}
    >
      {(title || href) && (
        <div className="mb-5 flex items-center justify-between gap-4">
          {title && (
            <h2 id={headingId} className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {title}
            </h2>
          )}
          {href && (
            <Link
              href={href}
              className="shrink-0 text-sm font-medium text-ink-mute underline-offset-4 transition-colors duration-200 hover:text-brand hover:underline"
            >
              {hrefLabel}
            </Link>
          )}
        </div>
      )}

      <div className="relative">
        <div
          ref={rail}
          onScroll={() => {
            sync();
            holdMarquee();
          }}
          className="no-scrollbar -mx-4 snap-x snap-mandatory overflow-x-auto"
        >
          {/* Two identical halves, each `ps-4` so the seam spacing equals the
              gap; translating the track by exactly half its width is a
              pixel-perfect wrap. */}
          <div
            className={`marquee-x flex w-max${paused ? ' marquee-paused' : ''}`}
            style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
          >
            <ul className="flex gap-4 ps-4 pb-1">{items('a')}</ul>
            <ul ref={clone} className="flex gap-4 ps-4 pb-1" aria-hidden="true">
              {items('b')}
            </ul>
          </div>
        </div>

        {/* Desktop-only arrows; on touch the rail is swiped directly. They
            stay: the drift is deliberately slow, so arrows remain the fast way
            to jump the rail — and they hold the drift while in use. */}
        <button
          type="button"
          aria-label="السابق"
          onClick={() => scrollBy(1)}
          disabled={atStart}
          className="absolute -end-2 top-[38%] hidden h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink transition-opacity duration-200 hover:border-ink disabled:pointer-events-none disabled:opacity-0 lg:grid"
        >
          <ChevronRight size={18} aria-hidden="true" className="rtl:rotate-180" />
        </button>
        <button
          type="button"
          aria-label="التالي"
          onClick={() => scrollBy(-1)}
          disabled={atEnd}
          className="absolute -start-2 top-[38%] hidden h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink transition-opacity duration-200 hover:border-ink disabled:pointer-events-none disabled:opacity-0 lg:grid"
        >
          <ChevronLeft size={18} aria-hidden="true" className="rtl:rotate-180" />
        </button>
      </div>
    </section>
  );
}
