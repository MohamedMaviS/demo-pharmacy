'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ChevronLeft, Minus, Plus, ShoppingBag } from 'lucide-react';

import type { Product } from '@/lib/data';
import { getDiscount } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { getProductMeta } from '@/lib/productMeta';
import { cn, formatPrice } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';
import ProductGallery from '@/components/ProductGallery';
import StickyAddToCart from '@/components/StickyAddToCart';
import FrequentlyBoughtTogether from '@/components/FrequentlyBoughtTogether';
import ProductInfoTabs from '@/components/ProductInfoTabs';

type Props = {
  product: Product;
  related: Product[];
};

export default function ProductDetail({ product, related }: Props) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  // Reset the quantity when navigating between products.
  useEffect(() => {
    setQty(1);
  }, [product.handle]);

  const discount = getDiscount(product);
  const onSale = discount > 0;
  const meta = getProductMeta(product.handle);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6">
      <nav aria-label="فتات الخبز" className="mb-5 flex items-center gap-1 text-xs text-ink-mute">
        <Link href="/" className="cursor-pointer rounded transition-colors duration-200 hover:text-brand">
          الرئيسية
        </Link>
        <ChevronLeft size={12} aria-hidden="true" />
        <Link href="/search" className="cursor-pointer rounded transition-colors duration-200 hover:text-brand">
          كل المنتجات
        </Link>
        <ChevronLeft size={12} aria-hidden="true" />
        <span className="line-clamp-1 text-ink-soft">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <ProductGallery image={product.image} title={product.title} />

        {/* Buy box */}
        <div>
          <p className="text-sm text-ink-mute">
            الماركة: <span className="font-medium text-ink">{product.brand}</span>
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className={cn('text-2xl font-semibold', onSale ? 'text-brand' : 'text-ink')}>
              {formatPrice(product.price)}
            </span>
            {onSale && product.compareAt && (
              <span className="text-base text-ink-mute line-through">
                {formatPrice(product.compareAt)}
              </span>
            )}
            {onSale && (
              <span
                className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-white"
                aria-label={`خصم ${discount}%`}
              >
                -{discount}%
              </span>
            )}
          </div>

          <p className="mt-3 text-sm text-ink-mute">الشحن يُحسب عند الدفع.</p>

          {meta.lowStock && (
            <p className="mt-3 text-sm font-semibold text-brand">
              اسرع، باقي {meta.stock} قطع فقط.
            </p>
          )}

          <div className="mt-6 flex items-center gap-3">
            <div
              className="flex items-center rounded-full border border-line bg-white"
              role="group"
              aria-label="تحديد الكمية"
            >
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="تقليل الكمية"
                className="grid h-12 w-12 cursor-pointer place-items-center text-ink-soft transition-colors duration-200 hover:text-ink disabled:opacity-40"
                disabled={qty <= 1}
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span className="min-w-8 text-center text-sm font-semibold" aria-live="polite">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="زيادة الكمية"
                className="grid h-12 w-12 cursor-pointer place-items-center text-ink-soft transition-colors duration-200 hover:text-ink"
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>

            <button
              onClick={() => add(product, qty, true)}
              className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90"
            >
              <ShoppingBag size={18} aria-hidden="true" />
              أضف إلى السلة
            </button>
          </div>
        </div>
      </div>

      <ProductInfoTabs product={product} />

      <FrequentlyBoughtTogether product={product} />

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-4 text-lg font-semibold tracking-tight text-ink sm:text-xl">
            منتجات ذات صلة
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {related.map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </section>
      )}

      <StickyAddToCart product={product} />
    </div>
  );
}
