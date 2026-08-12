/**
 * Downloads the public Shopify catalog that backs lib/data.ts.
 *
 *   node scripts/fetch-catalog.mjs
 *
 * Writes one JSON file per collection into scripts/.cache/ (gitignored — it is
 * ~27 MB and reproducible). Run this before scripts/gen-data.js.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CACHE = join(dirname(fileURLToPath(import.meta.url)), '.cache');
const ORIGIN = 'https://nourpharmacies.com';

/** Every collection lib/data.ts ships, in the order the generator expects. */
const HANDLES = [
  // Mega-menu groups
  'makeup', 'vitamins', 'hair-care-1', 'personal-care', 'baby-milk-food',
  'mom-baby-care', 'medical-devices', 'skin-care-1', 'medicines',
  // Their children
  'eye-makeup', 'face-makeup', 'nail-colors', 'eye-lashes', 'contact-lens',
  'makeup-tools', 'earrings', 'beauty-accessories', 'hair-vitamins',
  'skin-radiance', 'multivitamins', 'weight-control', 'pregnancy-care',
  'kids-health', 'sleep-aids', 'shampoo', 'conditioner', 'hair-creams',
  'hair-color', 'hair-treatment', 'hair-styling', 'hair-styling-devices',
  'oils-serums', 'electrical-hair-tools', 'hair-mask', 'deoderant',
  'body-splashes-and-perfumes', 'hair-removal', 'sexual-wellbeing', 'oral-care',
  'lady-care', 'men-care', 'bath-body', 'hygienic-care', 'blades-razors',
  'baby-milk', 'baby-food', 'bottles', 'milk-preparation', 'pacifiers',
  'meal-accessories', 'diapers', 'baby-shampoo-and-shower', 'baby-skin-care',
  'baby-wipes', 'baby-grooming', 'mom-care', 'baby-toys', 'baby-hair-care',
  'medical-equipment', 'blood-glucose-monitors', 'blood-pressure-monitors',
  'weight-scales', 'thermometer', 'respiratory-devices', 'medical-supplies',
  'moisturizers', 'cleansers', 'sun-care', 'brightening', 'serums', 'masks',
  'scrubs', 'skin-teck-tools', 'body-care', 'foot-care', 'eye-care', 'soap',
  'makeup-removers', 'lip-care', 'nail-care', 'tablets-capsules',
  'solutions-suspensions', 'injections', 'supposetories', 'creams-ointment',
  'drops', 'sachets', 'spray-lotion', 'inhalers-sprays',
  // Promo + brand collections the homepage links to
  'less-than-100le', 'hot-offers', 'bundles', 'trending', 'egyptian-brands',
  'laroche-posay', 'cerave', 'vichy', 'avene', 'bioderma', 'sheglam-1',
  'beesline', 'hayah', 'capixy', 'twist-go', 'glamy-lab',
  'laroche-posay-sun-care', 'laroche-posay-moisturizers', 'laroche-posay-cleansers',
  'melatime60', 'milatime-60', 'bioderma-1-51', 'vacation-1-2', 'vinci-50',
  'laylor', 'laylor-50', 'solumart-15', 'briliance-50', 'essiz-50', 'evelia',
  'voila-50', 'restorex-50', 'per-te-50', 'soralone-30', 'sheglam-10',
  'biotherm-35', 'root-to-end-61', 'root-to-end-60', 'dear-60', 'twist-go-60',
  'noush-50', 'kolagra-50', 'kolagra-sunscreens', 'melatime-sunscreens',
  'bioderma-sunscreen', 'offer-7',
];

// The storefront rate-limits hard: 8 parallel workers earns a wall of 429s.
// Two workers with a short gap and exponential backoff finishes cleanly.
const CONCURRENCY = 2;
const GAP_MS = 250;
const MAX_ATTEMPTS = 5;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await mkdir(CACHE, { recursive: true });

const out = {};
let cursor = 0;
let failures = 0;

async function worker() {
  while (cursor < HANDLES.length) {
    const handle = HANDLES[cursor++];
    let lastErr = null;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        const res = await fetch(`${ORIGIN}/collections/${handle}/products.json?limit=250`);
        if (res.status === 429) throw new Error('HTTP 429');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { products } = await res.json();
        out[handle] = products;
        if (!products.length) console.warn(`  ${handle}: empty`);
        lastErr = null;
        break;
      } catch (err) {
        lastErr = err;
        if (attempt < MAX_ATTEMPTS) await sleep(500 * 2 ** (attempt - 1));
      }
    }

    if (lastErr) {
      out[handle] = [];
      failures++;
      console.warn(`  ${handle}: FAILED (${lastErr.message})`);
    }
    await sleep(GAP_MS);
  }
}

console.log(`fetching ${HANDLES.length} collections…`);
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const total = Object.values(out).reduce((n, l) => n + l.length, 0);
await writeFile(join(CACHE, 'collections.json'), JSON.stringify(out), 'utf8');

console.log(`\ndone: ${total} product rows across ${HANDLES.length} collections`);
if (failures) console.log(`${failures} collection(s) failed — rerun to retry`);
console.log(`wrote ${join(CACHE, 'collections.json')}`);
console.log('next: node scripts/gen-data.js');
