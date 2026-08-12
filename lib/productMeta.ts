/**
 * Stable, deterministic "social proof" metadata derived from a product handle.
 * Using a hash (not Math.random) keeps server and client output identical,
 * so there are no hydration mismatches in the statically generated pages.
 */

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0; // force 32-bit
  }
  return Math.abs(h);
}

export type ProductMeta = {
  rating: number; // 3.7 .. 5.0 (one decimal)
  reviews: number; // 8 .. 487
  stock: number; // 2 .. 29
  sold: number; // 20 .. 519
  lowStock: boolean; // stock <= 6
};

export function getProductMeta(handle: string): ProductMeta {
  const h = hashString(handle);
  const rating = Math.min(5, Math.round((3.7 + (h % 14) / 10) * 10) / 10);
  const reviews = 8 + (h % 480);
  const stock = 2 + (h % 28);
  const sold = 20 + ((h >> 3) % 500);
  return { rating, reviews, stock, sold, lowStock: stock <= 6 };
}
