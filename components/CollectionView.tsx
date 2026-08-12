'use client';

import { useMemo, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Check, LayoutGrid, Rows3 } from 'lucide-react';
import type { Product } from '@/lib/data';
import { getProductMeta } from '@/lib/productMeta';
import ProductCard from './ProductCard';
import { cn, formatPrice } from '@/lib/utils';

type SortKey =
  | 'featured'
  | 'relevance'
  | 'best-selling'
  | 'alpha-asc'
  | 'alpha-desc'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'oldest';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'مميّز' },
  { key: 'relevance', label: 'الأكثر صلة' },
  { key: 'best-selling', label: 'الأكثر مبيعًا' },
  { key: 'alpha-asc', label: 'أبجديًا أ–ي' },
  { key: 'alpha-desc', label: 'أبجديًا ي–أ' },
  { key: 'price-asc', label: 'السعر: من الأقل للأعلى' },
  { key: 'price-desc', label: 'السعر: من الأعلى للأقل' },
  { key: 'newest', label: 'الأحدث' },
  { key: 'oldest', label: 'الأقدم' },
];

const PAGE_SIZE = 16;

type Availability = 'in' | 'out';

type Props = {
  products: Product[];
  collectionTitle: string;
};

export default function CollectionView({ products, collectionTitle }: Props) {
  const priceRange = useMemo(() => {
    if (products.length === 0) return { min: 0, max: 0 };
    let min = Infinity;
    let max = 0;
    for (const p of products) {
      if (p.price < min) min = p.price;
      if (p.price > max) max = p.price;
    }
    return { min: Math.floor(min), max: Math.ceil(max) };
  }, [products]);

  const allBrands = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) set.add(p.brand);
    return Array.from(set).sort();
  }, [products]);

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [availability, setAvailability] = useState<Availability[]>([]);
  const [sort, setSort] = useState<SortKey>('featured');
  const [minPrice, setMinPrice] = useState<number>(priceRange.min);
  const [maxPrice, setMaxPrice] = useState<number>(priceRange.max);
  const [density, setDensity] = useState<4 | 5>(4);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Reset paging whenever the filters change.
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [selectedBrands, availability, sort, minPrice, maxPrice]);

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.price < minPrice || p.price > maxPrice) return false;
      // The catalog lists only in-stock items, so "غير متوفر" alone matches nothing.
      if (availability.length === 1 && availability[0] === 'out') return false;
      return true;
    });

    switch (sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'alpha-asc':
        result = [...result].sort((a, b) => a.title.localeCompare(b.title, 'ar'));
        break;
      case 'alpha-desc':
        result = [...result].sort((a, b) => b.title.localeCompare(a.title, 'ar'));
        break;
      case 'best-selling':
        result = [...result].sort(
          (a, b) => getProductMeta(b.handle).sold - getProductMeta(a.handle).sold,
        );
        break;
      case 'newest':
        result = [...result].reverse();
        break;
      default:
        break;
    }
    return result;
  }, [products, selectedBrands, availability, minPrice, maxPrice, sort]);

  const toggleBrand = useCallback((brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  }, []);

  const toggleAvailability = useCallback((a: Availability) => {
    setAvailability((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a],
    );
  }, []);

  const clearAll = useCallback(() => {
    setSelectedBrands([]);
    setAvailability([]);
    setSort('featured');
    setMinPrice(priceRange.min);
    setMaxPrice(priceRange.max);
  }, [priceRange]);

  const hasActiveFilters =
    selectedBrands.length > 0 ||
    availability.length > 0 ||
    minPrice > priceRange.min ||
    maxPrice < priceRange.max;

  const filterPanel = (
    <FilterPanel
      allBrands={allBrands}
      selectedBrands={selectedBrands}
      toggleBrand={toggleBrand}
      availability={availability}
      toggleAvailability={toggleAvailability}
      availableCount={products.length}
      priceRange={priceRange}
      minPrice={minPrice}
      maxPrice={maxPrice}
      setMinPrice={setMinPrice}
      setMaxPrice={setMaxPrice}
      hasActiveFilters={hasActiveFilters}
      clearAll={clearAll}
    />
  );

  return (
    <>
      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-black lg:hidden"
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          التصفية
          {hasActiveFilters && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-black px-1 text-[10px] font-semibold text-white">
              {selectedBrands.length +
                availability.length +
                (minPrice > priceRange.min || maxPrice < priceRange.max ? 1 : 0)}
            </span>
          )}
        </button>

        <span className="hidden text-sm text-ink-mute lg:inline" aria-live="polite">
          {filtered.length.toLocaleString('ar-EG')} منتج
        </span>

        <div className="flex items-center gap-3">
          <label htmlFor="sort-select" className="text-sm text-ink-mute">
            ترتيب حسب:
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-4 text-sm font-medium text-ink outline-none transition-colors duration-200 hover:border-black focus-visible:shadow-focus"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Grid density — desktop only */}
          <div
            className="hidden items-center gap-1 lg:flex"
            role="group"
            aria-label="عرض:"
          >
            <span className="me-1 text-sm text-ink-mute">عرض:</span>
            {([4, 5] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setDensity(n)}
                aria-pressed={density === n}
                aria-label={`${n} منتجات في الصف`}
                className={cn(
                  'grid h-11 w-11 cursor-pointer place-items-center rounded-full border transition-colors duration-200',
                  density === n
                    ? 'border-black bg-black text-white'
                    : 'border-line bg-white text-ink-soft hover:border-black',
                )}
              >
                {n === 4 ? (
                  <LayoutGrid size={16} aria-hidden="true" />
                ) : (
                  <Rows3 size={16} aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        {/* Desktop filter rail — start side in RTL */}
        <aside
          aria-label="فلاتر البحث"
          className="hidden lg:sticky lg:top-44 lg:block lg:self-start"
        >
          {filterPanel}
        </aside>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-black/50 lg:hidden"
                onClick={() => setMobileOpen(false)}
                aria-hidden="true"
              />
              <motion.aside
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.25 }}
                className="fixed bottom-0 right-0 top-0 z-50 flex w-[85%] max-w-sm flex-col bg-white lg:hidden"
                role="dialog"
                aria-modal="true"
                aria-label="فلاتر البحث"
              >
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <h3 className="text-base font-semibold text-ink">التصفية</h3>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="إغلاق الفلاتر"
                    className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-ink-soft hover:bg-surface-soft"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-4 py-4">{filterPanel}</div>
                <div className="border-t border-line p-4">
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[44px] w-full cursor-pointer rounded-full bg-black py-3 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90"
                  >
                    عرض {filtered.length.toLocaleString('ar-EG')} منتج
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Products */}
        <div>
          <h2 className="sr-only">{collectionTitle}</h2>
          {filtered.length === 0 ? (
            <div className="rounded-[10px] border border-line bg-surface-soft p-12 text-center">
              <p className="mb-2 text-base font-semibold text-ink">
                لا توجد منتجات مطابقة للفلاتر
              </p>
              <p className="mb-5 text-sm text-ink-mute">
                جرّب تعديل الفلاتر أو إلغاء بعضها.
              </p>
              <button
                onClick={clearAll}
                className="min-h-[44px] cursor-pointer rounded-full bg-black px-6 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90"
              >
                مسح كل الفلاتر
              </button>
            </div>
          ) : (
            <>
              {hasActiveFilters && (
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {selectedBrands.map((b) => (
                    <FilterChip key={b} onRemove={() => toggleBrand(b)}>
                      {b}
                    </FilterChip>
                  ))}
                  {availability.map((a) => (
                    <FilterChip key={a} onRemove={() => toggleAvailability(a)}>
                      {a === 'in' ? 'متوفر' : 'غير متوفر'}
                    </FilterChip>
                  ))}
                  {(minPrice > priceRange.min || maxPrice < priceRange.max) && (
                    <FilterChip
                      onRemove={() => {
                        setMinPrice(priceRange.min);
                        setMaxPrice(priceRange.max);
                      }}
                    >
                      {formatPrice(minPrice)} - {formatPrice(maxPrice)}
                    </FilterChip>
                  )}
                  <button
                    onClick={clearAll}
                    className="min-h-[32px] cursor-pointer text-xs font-semibold text-ink underline transition-colors hover:text-brand"
                  >
                    مسح الكل
                  </button>
                </div>
              )}

              <div
                className={cn(
                  'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4',
                  density === 4 ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-4 xl:grid-cols-5',
                )}
              >
                {filtered.slice(0, visible).map((p) => (
                  <ProductCard key={p.handle} product={p} />
                ))}
              </div>

              {visible < filtered.length && (
                <div className="mt-8 flex flex-col items-center gap-2">
                  <button
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="min-h-[44px] cursor-pointer rounded-full border border-black bg-white px-8 text-sm font-medium text-ink transition-colors duration-200 hover:bg-black hover:text-white"
                  >
                    عرض المزيد
                  </button>
                  <span className="text-xs text-ink-mute">
                    عرض {Math.min(visible, filtered.length).toLocaleString('ar-EG')} من{' '}
                    {filtered.length.toLocaleString('ar-EG')}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

function FilterPanel(props: {
  allBrands: string[];
  selectedBrands: string[];
  toggleBrand: (b: string) => void;
  availability: Availability[];
  toggleAvailability: (a: Availability) => void;
  availableCount: number;
  priceRange: { min: number; max: number };
  minPrice: number;
  maxPrice: number;
  setMinPrice: (n: number) => void;
  setMaxPrice: (n: number) => void;
  hasActiveFilters: boolean;
  clearAll: () => void;
}) {
  const {
    allBrands,
    selectedBrands,
    toggleBrand,
    availability,
    toggleAvailability,
    availableCount,
    priceRange,
    minPrice,
    maxPrice,
    setMinPrice,
    setMaxPrice,
    hasActiveFilters,
    clearAll,
  } = props;

  return (
    <div className="space-y-6 rounded-[10px] border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">التصفية</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="min-h-[32px] cursor-pointer text-xs font-semibold text-ink underline transition-colors duration-200 hover:text-brand"
          >
            مسح الكل
          </button>
        )}
      </div>

      {/* Availability */}
      <fieldset>
        <legend className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-ink-mute">
          التوفّر
        </legend>
        <div className="space-y-1.5">
          {(
            [
              { key: 'in' as Availability, label: 'متوفر', count: availableCount },
              { key: 'out' as Availability, label: 'غير متوفر', count: 0 },
            ]
          ).map((opt) => {
            const checked = availability.includes(opt.key);
            return (
              <label
                key={opt.key}
                className="flex min-h-[36px] cursor-pointer items-center gap-2 rounded-md px-1 text-sm text-ink-soft"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAvailability(opt.key)}
                  className="h-4 w-4 cursor-pointer accent-black"
                />
                <span className="flex-1">{opt.label}</span>
                <span className="text-xs text-ink-mute">
                  ({opt.count.toLocaleString('ar-EG')})
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Price */}
      <fieldset>
        <legend className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-ink-mute">
          السعر
        </legend>
        <p className="mb-3 text-xs text-ink-mute">
          أعلى سعر هو {formatPrice(priceRange.max)}
        </p>
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-1.5 rounded-[10px] border border-line bg-white px-2.5 py-2">
            <label htmlFor="price-from" className="text-xs text-ink-mute">
              من
            </label>
            <input
              id="price-from"
              type="number"
              inputMode="numeric"
              min={priceRange.min}
              max={maxPrice}
              value={minPrice}
              onChange={(e) =>
                setMinPrice(
                  Math.max(priceRange.min, Math.min(Number(e.target.value) || 0, maxPrice)),
                )
              }
              className="w-full bg-transparent text-center text-sm text-ink outline-none"
            />
            <span className="text-xs text-ink-mute">LE</span>
          </div>
          <div className="flex flex-1 items-center gap-1.5 rounded-[10px] border border-line bg-white px-2.5 py-2">
            <label htmlFor="price-to" className="text-xs text-ink-mute">
              إلى
            </label>
            <input
              id="price-to"
              type="number"
              inputMode="numeric"
              min={minPrice}
              max={priceRange.max}
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(
                  Math.min(priceRange.max, Math.max(Number(e.target.value) || 0, minPrice)),
                )
              }
              className="w-full bg-transparent text-center text-sm text-ink outline-none"
            />
            <span className="text-xs text-ink-mute">LE</span>
          </div>
        </div>
      </fieldset>

      {/* Brand */}
      {allBrands.length > 1 && (
        <fieldset>
          <legend className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-ink-mute">
            الماركة
          </legend>
          <div className="max-h-60 space-y-1.5 overflow-y-auto pe-1">
            {allBrands.map((brand) => {
              const checked = selectedBrands.includes(brand);
              return (
                <label
                  key={brand}
                  className={cn(
                    'flex min-h-[36px] cursor-pointer items-center gap-2 rounded-md px-1 text-sm transition-colors duration-150',
                    checked ? 'font-medium text-ink' : 'text-ink-soft',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBrand(brand)}
                    className="h-4 w-4 cursor-pointer accent-black"
                  />
                  <span className="truncate">{brand}</span>
                  {checked && <Check size={13} className="ms-auto shrink-0" aria-hidden="true" />}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
    </div>
  );
}

function FilterChip({
  children,
  onRemove,
}: {
  children: React.ReactNode;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-soft px-3 py-1 text-xs font-medium text-ink">
      {children}
      <button
        onClick={onRemove}
        aria-label="إزالة الفلتر"
        className="grid h-5 w-5 cursor-pointer place-items-center rounded-full text-ink-mute transition-colors hover:text-brand"
      >
        <X size={11} aria-hidden="true" />
      </button>
    </span>
  );
}
