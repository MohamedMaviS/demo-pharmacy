# Catalog pipeline

`lib/data.ts` is generated, not hand-written. Three scripts produce and verify it.

```bash
node scripts/fetch-catalog.mjs
```

```bash
node scripts/gen-data.js
```

```bash
node scripts/audit-images.js
```

## What each one does

**`fetch-catalog.mjs`** pulls the 135 collections that back the storefront from
the source store's public Shopify JSON into `scripts/.cache/collections.json`
(~27 MB, gitignored — it is fully reproducible). The storefront rate-limits
hard, so this runs 2 workers with a 250 ms gap and exponential backoff; it takes
a couple of minutes and that is deliberate. Rerun it to retry any failures.

**`gen-data.js`** turns that cache plus `hero-slides.json` into `lib/data.ts`:
products as compact tuples, collections, the mega-menu tree, hero slides,
category tiles, brand logos and the promo rails. It also:

- skips products whose only image is Shopify's placeholder (see below),
- keeps products with a real brand and a sale price at the front of each
  collection, so the shelves read like the real ones rather than a raw export,
- rewrites any link pointing at a collection that came back empty to `/search`,
  because a static export has no 404 recovery.

**`audit-images.js`** checks every product image against the CDN. This exists
because Shopify answers **200 OK with a real "No image available" JPEG** when a
product has no photo — a broken-image check in the browser cannot see it. The
script identifies those by payload hash and prints the offending SKUs.

## After a catalog refresh

Run the audit. If it reports placeholders, add their image filenames to
`PLACEHOLDER_IMAGES` in `gen-data.js`, regenerate, and audit again until it
reports zero. The list is not decorative — new placeholder products appear
whenever the source store adds a SKU before its photo.
