/* Audits every product image in lib/data.ts against the live CDN.
 *
 * Shopify serves a real 200 OK "No image available" JPEG for products whose
 * asset is missing, so a naturalWidth check can't catch them — they are only
 * identifiable by payload. That placeholder is byte-identical every time. */
const fs = require('fs');
const https = require('https');
const crypto = require('crypto');

const PLACEHOLDER_BYTES = 34095;
const PLACEHOLDER_MD5 = '7a563888e1b678889b7b10b8c795de5e';
const CDN = 'https://cdn.shopify.com/s/files/1/0667/6270/2901/files/';
const CONCURRENCY = 24;

const src = fs.readFileSync(require('path').join(__dirname, '..', 'lib', 'data.ts'), 'utf8');
const rows = src
  .split('\n')
  .filter((l) => /^\s*\["\d+",/.test(l))
  .map((l) => {
    // ["sku","title","brand",price,cmp,"image","cols"],
    const m = l.match(/^\s*\["(\d+)","((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)",[\d.]+,[\d.]+,"([^"]*)"/);
    return m ? { sku: m[1], title: m[2], brand: m[3], img: m[4] } : null;
  })
  .filter(Boolean);

console.log('products to check:', rows.length);

const head = (url) =>
  new Promise((resolve) => {
    const req = https.request(url, { method: 'HEAD', timeout: 20000 }, (res) => {
      resolve({ status: res.statusCode, len: Number(res.headers['content-length'] || 0) });
      res.resume();
    });
    req.on('error', () => resolve({ status: 0, len: 0 }));
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, len: 0 }); });
    req.end();
  });

const md5 = (url) =>
  new Promise((resolve) => {
    https
      .get(url, { timeout: 25000 }, (res) => {
        const h = crypto.createHash('md5');
        res.on('data', (d) => h.update(d));
        res.on('end', () => resolve(h.digest('hex')));
        res.on('error', () => resolve(null));
      })
      .on('error', () => resolve(null));
  });

(async () => {
  const bad = [];
  const missing = [];
  let done = 0;
  let cursor = 0;

  async function worker() {
    while (cursor < rows.length) {
      const r = rows[cursor++];
      const url = CDN + r.img;
      const { status, len } = await head(url);
      if (status !== 200) {
        missing.push({ ...r, status });
      } else if (len === PLACEHOLDER_BYTES) {
        // Length matches — confirm by hash before condemning it.
        const hash = await md5(url);
        if (hash === PLACEHOLDER_MD5) bad.push(r);
      }
      if (++done % 200 === 0) console.log('  checked', done);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  console.log('\n=== RESULTS ===');
  console.log('placeholder ("No image available"):', bad.length);
  console.log('non-200 / unreachable:', missing.length);
  if (bad.length) {
    console.log('\nplaceholder SKUs:');
    bad.forEach((b) => console.log('  ' + b.sku + '  ' + b.brand + '  ' + b.title.slice(0, 45)));
  }
  if (missing.length) {
    console.log('\nunreachable SKUs:');
    missing.forEach((b) => console.log('  ' + b.sku + '  [' + b.status + ']  ' + b.title.slice(0, 45)));
  }

  fs.writeFileSync(
    require('path').join(__dirname, '.cache', 'bad-images.json'),
    JSON.stringify({ placeholder: bad.map((b) => b.sku), missing: missing.map((b) => b.sku) }, null, 2),
  );
  console.log('\nwrote bad-images.json');
})();
