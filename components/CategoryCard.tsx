'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

import type { Collection } from '@/lib/data';
import { getCategoryImage, getCollectionCount } from '@/lib/data';
import { getCategoryIcon } from '@/lib/icons';

export default function CategoryCard({ collection }: { collection: Collection }) {
  const [imgError, setImgError] = useState(false);
  const Icon = getCategoryIcon(collection.handle);
  const image = getCategoryImage(collection.handle);
  const count = getCollectionCount(collection.handle);

  return (
    <Link
      href={`/collections/${collection.handle}`}
      className="group block h-full overflow-hidden rounded-[10px] border border-line bg-white transition-colors duration-200 hover:border-black"
      aria-label={`${collection.title} (${count} منتج)`}
    >
      {/* Visual */}
      <div className="relative aspect-[5/4] overflow-hidden bg-surface-soft">
        {image && !imgError ? (
          <Image
            src={image}
            alt={collection.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-contain p-6 transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="grid h-full place-items-center">
            <Icon size={48} strokeWidth={1.4} className="text-ink-mute" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Label */}
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-ink sm:text-base">
            {collection.title}
          </div>
          <div className="text-[11px] text-ink-mute sm:text-xs">{count} منتج</div>
        </div>
        <ArrowLeft
          size={18}
          aria-hidden="true"
          className="shrink-0 -translate-x-1 text-ink-mute opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
        />
      </div>
    </Link>
  );
}
