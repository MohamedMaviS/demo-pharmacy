'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { HERO_SLIDES } from '@/lib/data';

const AUTOPLAY_MS = 6000;

/**
 * Ask the CDN for a specific render width. These banners bypass next/image (the
 * desktop and mobile crops are different files, so a <picture> is the only way
 * to avoid downloading both), which also means they bypass the custom loader in
 * lib/imageLoader.js — so the width param has to be applied by hand here.
 */
const sized = (url: string, w: number) => `${url}${url.includes('?') ? '&' : '?'}width=${w}`;

/**
 * Full-bleed hero carousel, matching the live theme: 3.2 aspect on desktop,
 * square on mobile, 60px top corners, 6s autoplay that pauses on interaction.
 *
 * The desktop and mobile crops are genuinely different images, so this uses a
 * <picture> rather than two <Image>s — a hidden <img> still gets fetched, and
 * at 22 slides that would double the banner payload for nothing. next/image
 * buys us nothing here either: the project exports statically with
 * `images.unoptimized`, so it would emit the same bare <img>.
 */
export default function HeroBannerSlider() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = HERO_SLIDES.length;
  const railRef = useRef<HTMLDivElement>(null);

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reduce, total]);

  const slide = HERO_SLIDES[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="عروض الصيدلية"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={railRef}
        tabIndex={0}
        onKeyDown={(e) => {
          // In RTL the visual "next" sits to the left, so the arrows are swapped.
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            next();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            prev();
          }
        }}
        className="relative overflow-hidden bg-surface-soft focus-visible:outline-none"
        style={{ borderRadius: '60px 60px 0 0' }}
      >
        {/* Aspect spacer: 1:1 on mobile, 3.2:1 from md up. */}
        <div className="pb-[100%] md:pb-[31.25%]" aria-hidden="true" />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.desktop}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} من ${total}`}
          >
            <Link href={slide.href} className="block h-full w-full" aria-label={`عرض ${index + 1}`}>
              <picture>
                <source
                  media="(min-width: 768px)"
                  srcSet={`${sized(slide.desktop, 1200)} 1200w, ${sized(slide.desktop, 1600)} 1600w, ${sized(slide.desktop, 2000)} 2000w`}
                  sizes="100vw"
                />
                <img
                  src={sized(slide.mobile, 800)}
                  srcSet={`${sized(slide.mobile, 480)} 480w, ${sized(slide.mobile, 800)} 800w, ${sized(slide.mobile, 1080)} 1080w`}
                  sizes="100vw"
                  alt=""
                  className="h-full w-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </picture>
            </Link>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          aria-label="الشريحة السابقة"
          onClick={prev}
          className="absolute end-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-ink transition-colors duration-200 hover:bg-white sm:h-11 sm:w-11"
        >
          <ChevronRight size={20} aria-hidden="true" className="rtl:rotate-180" />
        </button>
        <button
          type="button"
          aria-label="الشريحة التالية"
          onClick={next}
          className="absolute start-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-ink transition-colors duration-200 hover:bg-white sm:h-11 sm:w-11"
        >
          <ChevronLeft size={20} aria-hidden="true" className="rtl:rotate-180" />
        </button>

        <div
          className="absolute bottom-4 left-1/2 z-20 flex max-w-[80%] -translate-x-1/2 flex-wrap items-center justify-center gap-1.5"
          role="tablist"
          aria-label="اختيار الشريحة"
        >
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.desktop}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`الشريحة ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                i === index ? 'w-7 bg-white' : 'w-2 bg-white/60 hover:bg-white/90'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
