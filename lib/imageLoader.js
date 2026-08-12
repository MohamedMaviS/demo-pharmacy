/**
 * next/image loader for the Shopify-backed catalog.
 *
 * The site is a static export, so Next has no image server of its own. Both
 * CDNs we pull from — cdn.shopify.com and nourpharmacies.com/cdn/shop — resize
 * on demand via a `width` query param, which is dramatically cheaper than
 * shipping originals: a product shot goes 233 KB -> 50 KB at width=400, a
 * category tile 77 KB -> 16 KB at width=340.
 *
 * Wiring this as a custom loader (rather than `unoptimized: true`) is what lets
 * next/image emit a real srcset, so each viewport downloads only the size it
 * actually renders.
 */
export default function shopifyImageLoader({ src, width }) {
  // Anything we host ourselves (e.g. /icon.svg) has no resize endpoint.
  if (!src.startsWith('http')) return src;

  const q = src.includes('?') ? '&' : '?';
  return `${src}${q}width=${width}`;
}
