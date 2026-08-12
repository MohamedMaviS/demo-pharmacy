'use client';

import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { useState } from 'react';

import { getDiscount, type Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { cn, formatPrice, BLUR_DATA_URL } from '@/lib/utils';

type Props = {
  product: Product;
  className?: string;
};

export default function ProductCard({ product, className }: Props) {
  const { add } = useCart();
  const [imgError, setImgError] = useState(false);
  const discount = getDiscount(product);
  const onSale = discount > 0;

  return (
    <div data-product-card className={cn('group h-full', className)}>
      {/* Image well — white, 1px border, radius 10px, flat */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px] border border-line bg-white">
        <Link
          href={`/products/${product.handle}`}
          aria-label={`عرض تفاصيل ${product.title}`}
          className="block h-full w-full cursor-pointer"
        >
          {!imgError ? (
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="object-contain p-4 transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-3 text-center text-xs text-ink-mute">
              {product.title}
            </div>
          )}
        </Link>

        {/* Discount badge — physical top-left in both directions */}
        {onSale && (
          <span
            className="absolute left-2 top-2 z-10 rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold leading-5 text-white"
            aria-label={`خصم ${discount}%`}
          >
            -{discount}%
          </span>
        )}

        {/* Add to cart — slides up on hover/focus, always visible on touch */}
        <button
          type="button"
          onClick={() => {
            add(product, 1);
            toast.success('تمت الإضافة إلى السلة');
          }}
          aria-label={`إضافة ${product.title} إلى السلة`}
          className="absolute inset-x-0 bottom-0 z-10 flex min-h-[44px] translate-y-full cursor-pointer items-center justify-center bg-black px-3 py-2.5 text-sm font-medium text-white transition-transform duration-200 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0 motion-reduce:transition-none"
        >
          أضف للسلة
        </button>
      </div>

      {/* Info */}
      <div className="pt-3">
        <span className="block truncate text-[11px] uppercase tracking-wide text-ink-mute">
          {product.brand}
        </span>
        <Link
          href={`/products/${product.handle}`}
          className="clamp-2 mt-1 block min-h-[2.5rem] cursor-pointer text-sm font-normal leading-snug text-ink transition-colors duration-200 hover:text-brand"
        >
          {product.title}
        </Link>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span
            className={cn(
              'text-sm font-medium',
              onSale ? 'text-brand' : 'text-ink',
            )}
          >
            {formatPrice(product.price)}
          </span>
          {onSale && product.compareAt && (
            <span className="text-xs text-ink-mute line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
