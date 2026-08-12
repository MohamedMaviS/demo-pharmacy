/* Generates lib/data.ts for the Demos S pharmacy demo from the real
 * nourpharmacies.com Shopify catalog dumps. */
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '.cache');
const OUT = path.join(__dirname, '..', 'lib', 'data.ts');

const SHOP_CDN = 'https://cdn.shopify.com/s/files/1/0667/6270/2901/files/';
const FILE_CDN = 'https://nourpharmacies.com/cdn/shop/files/';

// ---------------------------------------------------------------- load dumps
const byCol = JSON.parse(fs.readFileSync(path.join(DIR, 'collections.json'), 'utf8'));

// ---------------------------------------------------------------- menu tree
// Mirrors the live site's mega menu exactly (9 groups, same order, same children).
const MENU = [
  { h: 'makeup', en: 'Makeup', ar: 'المكياج', kids: [
    ['eye-makeup', 'Eye Makeup', 'مكياج العيون'],
    ['face-makeup', 'Face Makeup', 'مكياج الوجه'],
    ['nail-colors', 'Nail Colors', 'طلاء الأظافر'],
    ['eye-lashes', 'Eye Lashes', 'الرموش'],
    ['contact-lens', 'Contact Lens', 'العدسات اللاصقة'],
    ['makeup-tools', 'Makeup Tools', 'أدوات المكياج'],
    ['earrings', 'Earrings', 'الأقراط'],
    ['beauty-accessories', 'Beauty Accessories', 'إكسسوارات التجميل'],
  ]},
  { h: 'vitamins', en: 'Vitamins', ar: 'الفيتامينات', kids: [
    ['hair-vitamins', 'Hair Vitamins', 'فيتامينات الشعر'],
    ['skin-radiance', 'Skin Radiance', 'نضارة البشرة'],
    ['multivitamins', 'Multivitamins', 'الفيتامينات المتعددة'],
    ['weight-control', 'Weight Control', 'التحكم في الوزن'],
    ['pregnancy-care', 'Pregnancy Care', 'عناية الحمل'],
    ['kids-health', "Kids' Health", 'صحة الأطفال'],
    ['sleep-aids', 'Sleep Aids', 'مساعدات النوم'],
  ]},
  { h: 'hair-care-1', en: 'Hair Care', ar: 'العناية بالشعر', kids: [
    ['shampoo', 'Shampoo', 'الشامبو'],
    ['conditioner', 'Conditioner', 'البلسم'],
    ['hair-creams', 'Hair Creams', 'كريمات الشعر'],
    ['hair-color', 'Hair Color', 'صبغات الشعر'],
    ['hair-treatment', 'Hair Treatment', 'علاجات الشعر'],
    ['hair-styling', 'Hair Styling', 'تصفيف الشعر'],
    ['hair-styling-devices', 'Hair Styling Devices', 'أجهزة تصفيف الشعر'],
    ['oils-serums', 'Oils & Serums', 'الزيوت والسيرومات'],
    ['electrical-hair-tools', 'Electrical Hair Tools', 'أدوات الشعر الكهربائية'],
    ['hair-mask', 'Hair Mask', 'ماسكات الشعر'],
  ]},
  { h: 'personal-care', en: 'Personal Care', ar: 'العناية الشخصية', kids: [
    ['deoderant', 'Deoderant', 'مزيلات العرق'],
    ['body-splashes-and-perfumes', 'Body Splashes And Perfumes', 'البادي سبلاش والعطور'],
    ['hair-removal', 'Hair Removal', 'إزالة الشعر'],
    ['sexual-wellbeing', 'Sexual Wellbeing', 'الصحة الجنسية'],
    ['oral-care', 'Oral Care', 'العناية بالفم'],
    ['lady-care', 'Lady Care', 'العناية النسائية'],
    ['men-care', 'Men Care', 'العناية بالرجل'],
    ['bath-body', 'Bath & Body', 'الاستحمام والجسم'],
    ['hygienic-care', 'Hygienic Care', 'العناية الصحية'],
    ['blades-razors', 'Blades & Razors', 'الشفرات وأدوات الحلاقة'],
  ]},
  { h: 'baby-milk-food', en: 'Baby Milk & Food', ar: 'حليب وطعام الأطفال', kids: [
    ['baby-milk', 'Baby Milk', 'حليب الأطفال'],
    ['baby-food', 'Baby Food', 'طعام الأطفال'],
    ['bottles', 'Bottles', 'الببرونات'],
    ['milk-preparation', 'Milk Preparation', 'تحضير الحليب'],
    ['pacifiers', 'Pacifiers', 'التتينات'],
    ['meal-accessories', 'Meal Accessories', 'إكسسوارات الطعام'],
  ]},
  { h: 'mom-baby-care', en: 'Mom & Baby Care', ar: 'الأم والطفل', kids: [
    ['diapers', 'Diapers', 'الحفاضات'],
    ['baby-shampoo-and-shower', 'Baby Shampoo And Shower', 'شامبو واستحمام الأطفال'],
    ['baby-skin-care', 'Baby Skin Care', 'العناية ببشرة الطفل'],
    ['baby-wipes', 'Baby Wipes', 'مناديل الأطفال'],
    ['baby-grooming', 'Baby Grooming', 'أدوات عناية الطفل'],
    ['mom-care', 'Mom Care', 'العناية بالأم'],
    ['baby-toys', 'Baby Toys', 'ألعاب الأطفال'],
    ['baby-hair-care', 'Baby Hair Care', 'العناية بشعر الطفل'],
  ]},
  { h: 'medical-devices', en: 'Medical Devices', ar: 'الأجهزة الطبية', kids: [
    ['medical-equipment', 'Medical Equipment', 'المعدات الطبية'],
    ['blood-glucose-monitors', 'Blood Glucose Monitors', 'أجهزة قياس السكر'],
    ['blood-pressure-monitors', 'Blood Pressure Monitors', 'أجهزة قياس الضغط'],
    ['weight-scales', 'Weight Scales', 'موازين الوزن'],
    ['thermometer', 'Thermometer', 'الترمومتر'],
    ['respiratory-devices', 'Respiratory Devices', 'أجهزة التنفس'],
    ['medical-supplies', 'Medical Supplies', 'المستلزمات الطبية'],
  ]},
  { h: 'skin-care-1', en: 'Skin Care', ar: 'العناية بالبشرة', kids: [
    ['moisturizers', 'Moisturizers', 'المرطبات'],
    ['cleansers', 'Cleansers', 'الغسولات'],
    ['sun-care', 'Sun Care', 'الحماية من الشمس'],
    ['brightening', 'Brightening', 'التفتيح'],
    ['serums', 'Serums', 'السيرومات'],
    ['masks', 'Masks', 'الماسكات'],
    ['scrubs', 'Scrubs', 'المقشرات'],
    ['skin-teck-tools', 'Skin Teck Tools', 'أجهزة العناية بالبشرة'],
    ['body-care', 'Body Care', 'العناية بالجسم'],
    ['foot-care', 'Foot Care', 'العناية بالقدمين'],
    ['eye-care', 'Eye Care', 'العناية بالعين'],
    ['soap', 'Soap', 'الصابون'],
    ['makeup-removers', 'Makeup Removers', 'مزيلات المكياج'],
    ['lip-care', 'Lip Care', 'العناية بالشفاه'],
    ['nail-care', 'Nail Care', 'العناية بالأظافر'],
  ]},
  { h: 'medicines', en: 'Medicines', ar: 'الأدوية', kids: [
    ['tablets-capsules', 'Tablets & Capsules', 'الأقراص والكبسولات'],
    ['solutions-suspensions', 'Solutions & Suspensions', 'المحاليل والمعلقات'],
    ['injections', 'Injections', 'الحقن'],
    ['supposetories', 'Supposetories', 'اللبوس'],
    ['creams-ointment', 'Creams & Ointment', 'الكريمات والمراهم'],
    ['drops', 'Drops', 'القطرات'],
    ['sachets', 'Sachets', 'الأكياس'],
    ['spray-lotion', 'Spray & Lotion', 'البخاخات واللوشن'],
    ['inhalers-sprays', 'Inhalers & Sprays', 'بخاخات الاستنشاق'],
  ]},
];

// The 10 circular/tile categories on the live homepage, with their real tile art.
const TILES = [
  ['mom-baby-care', 'Mom & Baby Care', 'الأم والطفل', 'MOM_AND_BABY_CAT.jpg'],
  ['hair-care-1', 'Hair Care', 'العناية بالشعر', 'HAIRCARE_CAT.jpg'],
  ['skin-care-1', 'Skin Care', 'العناية بالبشرة', 'SKIN_CARE_CAT.jpg'],
  ['makeup', 'Makeup', 'المكياج', 'MAKEUP_CAT.jpg'],
  ['less-than-100le', 'Less Than 100LE', 'أقل من ١٠٠ جنيه', 'LESS_THAN_100_CAT.jpg'],
  ['vitamins', 'Vitamins', 'الفيتامينات', 'VIT_CAT.jpg'],
  ['hot-offers', 'Hot Offers', 'عروض ساخنة', 'HOT_SALE_CAT.jpg'],
  ['bundles', 'Bundles', 'باقات التوفير', 'BUNDELS_CAT.jpg'],
  ['trending', 'Trending', 'الأكثر رواجًا', 'TRENDING_NOW_CAT.jpg'],
  ['egyptian-brands', 'Egyptian Brands', 'ماركات مصرية', 'EGY_BRANDS.jpg'],
];

// "Shop by brands" strip — real logos from the live site.
const BRANDS = [
  ['laroche-posay', 'La Roche-Posay', '1-removebg-preview_7c74aec1-1b9d-4ac2-ab0b-ef18a737256d.png'],
  ['sheglam-1', 'SHEGLAM', '1pwDRe3Ofun4GPUcBuOuX0SL0VnLeWjto-removebg-preview.png'],
  ['avene', 'Avène', 'download_f64a3c69-335d-4d93-99a5-af548f72eba8-removebg-preview.png'],
  ['hayah', 'Hayah', '1h-Q4rz_yxKYSm7Begj6v48513AmJhpk7-removebg-preview.png'],
  ['capixy', 'Capixy', '1ATYRwGT4-PnIxYBnw_EDLR_SzgaB6kKA-removebg-preview.png'],
  ['cerave', 'CeraVe', '1GLDTE_ECUqDyb0vy2tG9pK_ZwQTOMG_b-removebg-preview.png'],
  ['twist-go', 'Twist & Go', 'download_7d128056-7e62-4e06-bec9-0dad38b470df-removebg-preview.png'],
  ['vichy', 'Vichy', 'download_dc05065a-d620-4737-9a9b-5ffb0ccbb72d-removebg-preview.png'],
  ['glamy-lab', 'Glamy Lab', 'download_ddda851f-d923-4db2-bb8a-ac86e228e586-removebg-preview.png'],
  ['beesline', 'Beesline', '16mf4pKR48X9WFVV5G_Xe0ZDpQyJzCUNS-removebg-preview.png'],
];

// Hero slideshow — real banner art, desktop + mobile crops, in live order.
const HERO = JSON.parse(fs.readFileSync(path.join(__dirname, 'hero-slides.json'), 'utf8'))
  .filter((s) => s.desktop && s.mobile)
  .map((s) => ({
    desktop: s.desktop.replace(/&amp;width=\d+/, '').replace(/&width=\d+/, ''),
    mobile: s.mobile,
    href: s.href || '/search',
  }));

// "Exclusive Offers" portrait gallery from the live homepage.
// NOTE: the live site's third card links to `brilliance-50`, which 404s there —
// the real collection is `briliance-50` (one L). Pointing at the working one.
const OFFERS = [
  ['kolagra-50', 'Kolagra', '2605e278deea5f063a3692dcb9eb5eb2_5a6e4df3-5fd4-4abc-a902-21b1637aade7.jpg'],
  ['sheglam-10', 'SHEGLAM', '48607b11f60b4d3f8596ce504ec51447_9c17e6e0-86cd-494c-8aa6-b06f7728c3c1.jpg'],
  ['briliance-50', 'Brilliance', '4508ae563cd5ab5e4cb184d33e834f45_b67524f1-1db0-4c21-87c9-11b5acefda41.jpg'],
  ['voila-50', 'Voila', '5f72e5b4b4588d478c2208a40c17b7a8_584ef14c-d3fc-4a6e-8504-6f3e15090c8f.jpg'],
  ['per-te-50', 'Per Te', '1abc7cf0f721c31a22ae9ebb510802fd.jpg'],
  ['laylor-50', 'Laylor', '6e4b97db9bd967d5dcdd05c15f0b740b.jpg'],
  ['dear-60', 'Dear', 'a6c0a22157d1d2a35f9ebe27d8dfdb25.jpg'],
  ['twist-go-60', 'Twist & Go', 'b9a6604172295a93254c7a9c2f0a0932.jpg'],
  ['root-to-end-60', 'Root To End', '60_63ebad1f-ad6a-4858-93f2-f7f353386bb6.jpg'],
  ['milatime-60', 'Melatime', '757dc5cfe36c97ed12db6b8ba4646dad.jpg'],
];

// "Sunscreens Best Sellers" tabbed banner from the live homepage.
const SUN_TABS = [
  ['laroche-posay-sun-care', 'La Roche-Posay', 'BEST_SALLER_SUN_SCREEN_LAROCHE_WEB.jpg', 'BEST_SALLER_SUN_SCREEN_LAROCHE_PHONE.jpg'],
  ['kolagra-sunscreens', 'Kolagra', 'BEST_SALLER_SUN_SCREENKOLAGRA_WEB.jpg', 'BEST_SALLER_SUN_SCREEN_KOLAGRA.jpg'],
  ['melatime-sunscreens', 'Melatime', 'BEST_SALLER_SUN_SCREEN_MELATIME_WEB.jpg', 'BEST_SALLER_SUN_SCREEN_MELATIME_PHONE.jpg'],
  ['bioderma-sunscreen', 'Bioderma', 'BEST_SALLER_SUN_SCREEN_xdence_WEB.jpg', 'BEST_SALLER_SUN_SCREEN_xdefence_1aacb994-7bc7-480b-9cea-70e976df854a.jpg'],
];

// La Roche-Posay collection-tabs section.
const LRP_TABS = [
  ['laroche-posay-sun-care', 'Sunscreens', 'واقيات الشمس', 'differnt_proudcts_types_section_-_laroche_sun_screen.jpg'],
  ['laroche-posay-moisturizers', 'Moisturizers', 'المرطبات', 'differnt_proudcts_types_section_-_laroche_moist.jpg'],
  ['laroche-posay-cleansers', 'Cleansers', 'الغسولات', null],
];

// --------------------------------------------------------------- collections
const EXTRA = [
  ['less-than-100le', 'Less than 100LE', 'أقل من ١٠٠ جنيه'],
  ['hot-offers', 'Hot Offers', 'عروض ساخنة'],
  ['bundles', 'Bundles', 'باقات التوفير'],
  ['trending', 'Trending', 'الأكثر رواجًا'],
  ['egyptian-brands', 'Egyptian Brands', 'ماركات مصرية'],
  ['laroche-posay', 'La Roche-Posay', 'لاروش بوزيه'],
  ['cerave', 'CeraVe', 'سيرافي'],
  ['vichy', 'Vichy', 'فيشي'],
  ['avene', 'Avène', 'أفين'],
  ['bioderma', 'Bioderma', 'بيوديرما'],
  ['sheglam-1', 'SHEGLAM', 'شيجلام'],
  ['beesline', 'Beesline', 'بيزلين'],
  ['hayah', 'Hayah', 'حياة'],
  ['capixy', 'Capixy', 'كابيكسي'],
  ['twist-go', 'Twist & Go', 'تويست آند جو'],
  ['glamy-lab', 'Glamy Lab', 'جلامي لاب'],
  ['laroche-posay-sun-care', 'La Roche-Posay Sun Care', 'لاروش — واقيات الشمس'],
  ['laroche-posay-moisturizers', 'La Roche-Posay Moisturizers', 'لاروش — المرطبات'],
  ['laroche-posay-cleansers', 'La Roche-Posay Cleansers', 'لاروش — الغسولات'],
  // Promo collections the hero slides, offer gallery and sunscreen tabs link to.
  // Without these the homepage's most prominent links would 404 on a static export.
  ['melatime60', 'Melatime 60%', 'ميلاتايم — خصم ٦٠٪'],
  ['milatime-60', 'Melatime 60%', 'ميلاتايم — عرض ٦٠٪'],
  ['bioderma-1-51', 'Bioderma', 'بيوديرما'],
  ['vacation-1-2', 'Vacation Picks', 'مختارات الإجازة'],
  ['vinci-50', 'Vinci 50%', 'فينشي — خصم ٥٠٪'],
  ['laylor', 'Laylor', 'لايلور'],
  ['laylor-50', 'Laylor 50%', 'لايلور — خصم ٥٠٪'],
  ['solumart-15', 'Solumart 15%', 'سولومارت — خصم ١٥٪'],
  ['briliance-50', 'Brilliance 50%', 'بريليانس — خصم ٥٠٪'],
  ['essiz-50', 'Essiz 50%', 'إيسيز — خصم ٥٠٪'],
  ['evelia', 'Evelia', 'إيفيليا'],
  ['voila-50', 'Voila 50%', 'فوالا — خصم ٥٠٪'],
  ['restorex-50', 'Restorex 50%', 'ريستوركس — خصم ٥٠٪'],
  ['per-te-50', 'Per Te 50%', 'بير تي — خصم ٥٠٪'],
  ['soralone-30', 'Soralone 30%', 'سورالون — خصم ٣٠٪'],
  ['sheglam-10', 'SHEGLAM 10%', 'شيجلام — خصم ١٠٪'],
  ['biotherm-35', 'Biotherm 35%', 'بيوثيرم — خصم ٣٥٪'],
  ['root-to-end-61', 'Root To End', 'روت تو إند'],
  ['root-to-end-60', 'Root To End 60%', 'روت تو إند — خصم ٦٠٪'],
  ['dear-60', 'Dear 60%', 'دير — خصم ٦٠٪'],
  ['twist-go-60', 'Twist & Go 60%', 'تويست آند جو — خصم ٦٠٪'],
  ['noush-50', 'Noush 50%', 'نوش — خصم ٥٠٪'],
  ['kolagra-50', 'Kolagra 50%', 'كولاجرا — خصم ٥٠٪'],
  ['kolagra-sunscreens', 'Kolagra Sunscreens', 'كولاجرا — واقيات الشمس'],
  ['melatime-sunscreens', 'Melatime Sunscreens', 'ميلاتايم — واقيات الشمس'],
  ['bioderma-sunscreen', 'Bioderma Sunscreens', 'بيوديرما — واقيات الشمس'],
  ['offer-7', 'Baby Care Offer', 'عرض العناية بالطفل'],
];

// Every collection we ship, in a stable order: 9 groups, then their children,
// then the promo/brand collections.
const COLS = [];
const seenCol = new Set();
const push = (h, en, ar, group) => {
  if (seenCol.has(h)) return;
  seenCol.add(h);
  COLS.push({ h, en, ar, group: group || null });
};
for (const g of MENU) {
  push(g.h, g.en, g.ar, null);
  for (const [kh, ken, kar] of g.kids) push(kh, ken, kar, g.h);
}
for (const [h, en, ar] of EXTRA) push(h, en, ar, null);

// ------------------------------------------------------------------ products
const PER_COLLECTION = 14;

// Shopify answers 200 OK with a real "No image available" JPEG when a product
// has no photo, so these can't be caught by a broken-image check in the browser
// — they render as a grey placeholder card. The source store has no alternate
// shot for any of them (each has exactly one image, and it is this one), so the
// products are dropped rather than shipped image-less.
// Regenerate this list with scripts/audit-images.js after a catalog refresh.
const PLACEHOLDER_IMAGES = new Set([
  'product-image_b5b77aef-6983-4ca2-9a11-16a6acd00e16.jpg', // Max Wax سيشوار اسود
  'product-image_43e0665d-5efc-4b9a-81d2-388c5a6f1951.jpg', // Max Wax سيشوار ازرق
  'product-image_7f1d98f2-3958-4f21-b4a0-1842ceff197e.jpg', // Sonata فرشة متوسطه
  'product-image_d7266736-3d4a-4b27-9f57-f467c5b7e687.jpg', // Sonata فرشة مجداف
  'product-image_72949370-bb81-4168-a7a7-68a97229a8c3.jpg', // Lafruta بلاستر اطفال
  'product-image_837bc5ab-df51-4775-a453-851e493ba529.jpg', // Pura كريم ترطيب
  'product-image_e7540b2b-40bd-460f-bb57-a56c70c55bbb.jpg', // Sonata ابرة رؤوس
  'product-image_218292bc-cc27-4215-814a-c099877e0dbd.jpg', // Purederm Deep Cleansing
  'product-image_91e17b71-7637-4381-8886-87624dbbf58a.jpg', // Sonata فرشة جيتار
]);

const pool = new Map(); // sku -> product record
const colMembers = new Map(); // collection handle -> [sku]

// Shopify paths look like /s/files/1/0667/6270/2901/files/<name>?v=<ver> — the
// filename lives after the LAST /files/, not the first.
const cleanImg = (src) => {
  const i = src.lastIndexOf('/files/');
  if (i < 0) return null;
  const rest = src.slice(i + 7);
  return rest.includes('/') ? null : rest;
};

const prettyBrand = (v) => {
  if (!v) return 'Nour';
  return v
    .split(/[\s-]+/)
    .map((w) => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join(' ')
    .replace(/^Nour Pharmacies$/i, 'Nour');
};

let skipped = { noImg: 0, noSku: 0, dupSku: 0, badPrice: 0, placeholder: 0 };

// The live homepage rows lead with recognisable brands (CeraVe, La Roche-Posay,
// Vichy…) rather than the store's own unbranded SKUs, and sale items carry the
// red "-60%" badge that gives the grid its rhythm. Rank candidates the same way
// so the demo's shelves read like the real ones instead of like a raw export.
const GENERIC_VENDOR = /^nour[\s-]?pharmacies?$/i;
const score = (p) => {
  const v = (p.variants || [])[0] || {};
  let s = 0;
  if (p.vendor && !GENERIC_VENDOR.test(p.vendor)) s += 4;
  if (v.compare_at_price && parseFloat(v.compare_at_price) > parseFloat(v.price)) s += 2;
  if ((p.images || []).length > 1) s += 1;
  return s;
};

for (const { h } of COLS) {
  const list = (byCol[h] || [])
    .map((p, i) => ({ p, i, s: score(p) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.p);
  const picked = [];
  for (const p of list) {
    if (picked.length >= PER_COLLECTION) break;
    const img = (p.images || [])[0];
    if (!img) { skipped.noImg++; continue; }
    const v = (p.variants || [])[0];
    if (!v) continue;
    const price = parseFloat(v.price);
    if (!isFinite(price) || price <= 0) { skipped.badPrice++; continue; }
    const sku = String(v.sku || '').trim();
    if (!/^\d{2,10}$/.test(sku)) { skipped.noSku++; continue; }

    if (pool.has(sku)) {
      const rec = pool.get(sku);
      if (!rec.cols.includes(h)) rec.cols.push(h);
      picked.push(sku);
      continue;
    }
    const imgFile = cleanImg(img.src);
    if (!imgFile) { skipped.noImg++; continue; }
    if (PLACEHOLDER_IMAGES.has(imgFile.split('?')[0])) { skipped.placeholder++; continue; }
    const cmp = v.compare_at_price ? parseFloat(v.compare_at_price) : 0;
    pool.set(sku, {
      sku,
      title: String(p.title || '').replace(/\s+/g, ' ').trim(),
      brand: prettyBrand(p.vendor),
      price,
      cmp: cmp > price ? cmp : 0,
      img: imgFile,
      gallery: (p.images || []).slice(1, 4).map((i) => cleanImg(i.src)).filter(Boolean),
      cols: [h],
      available: v.available !== false,
    });
    picked.push(sku);
  }
  colMembers.set(h, picked);
}

// Collections with too few products still need something to render; top them up
// from any product that already carries the collection's parent group.
for (const c of COLS) {
  const cur = colMembers.get(c.h) || [];
  if (cur.length >= 4 || !c.group) continue;
  const sibs = (colMembers.get(c.group) || []).filter((s) => !cur.includes(s));
  colMembers.set(c.h, cur.concat(sibs.slice(0, 6 - cur.length)));
  for (const s of sibs.slice(0, 6 - cur.length)) {
    const rec = pool.get(s);
    if (rec && !rec.cols.includes(c.h)) rec.cols.push(c.h);
  }
}

const products = [...pool.values()];
console.log('products:', products.length, 'collections:', COLS.length, 'skipped:', JSON.stringify(skipped));
const empty = COLS.filter((c) => (colMembers.get(c.h) || []).length === 0).map((c) => c.h);
if (empty.length) console.log('EMPTY COLLECTIONS:', empty.join(', '));

// A collection banner: reuse the tile art when we have it, else the first
// product shot in that collection.
const tileByHandle = Object.fromEntries(TILES.map(([h, , , f]) => [h, f]));

// A static export has no 404-recovery: every href we emit must resolve to a
// collection page we actually generate. Anything pointing at a collection that
// came back empty gets demoted to /search rather than shipped as a dead link.
const dead = [];
const safeHref = (href, label) => {
  const m = /^\/collections\/([a-z0-9-]+)$/.exec(href || '');
  if (!m) return href || '/search';
  const h = m[1];
  if ((colMembers.get(h) || []).length > 0) return href;
  dead.push(`${label} -> ${href}`);
  return '/search';
};

// -------------------------------------------------------------------- output
const q = (s) => JSON.stringify(String(s));

const rows = products.map((p) => {
  const parts = [q(p.sku), q(p.title), q(p.brand), p.price, p.cmp || 0, q(p.img), q(p.cols.join('|'))];
  return `  [${parts.join(',')}],`;
});

const colRows = COLS.map((c) => {
  const members = colMembers.get(c.h) || [];
  const first = members.length ? pool.get(members[0]) : null;
  const tile = tileByHandle[c.h] ? 'F+' + q(tileByHandle[c.h]) : first ? 'P+' + q(first.img) : q('');
  return `  { handle: ${q(c.h)}, title: ${q(c.ar)}, titleEn: ${q(c.en)}, group: ${c.group ? q(c.group) : 'null'}, banner: ${tile} },`;
});

const ts = `/* eslint-disable */
// AUTO-GENERATED from the live nourpharmacies.com catalog. Regenerate rather
// than hand-editing: scripts/gen-data.js reads the Shopify JSON dumps and
// rewrites this file.
//
// Products are stored as compact tuples and expanded at module load so the
// client bundle carries the data once, without repeating field names ~${products.length} times.

export type Product = {
  handle: string;
  title: string;
  brand: string;
  price: number;
  compareAt?: number;
  image: string;
  collection: string;
  collections: string[];
  tags?: string[];
};

export type Collection = {
  handle: string;
  title: string;
  titleEn: string;
  subtitle?: string;
  banner: string;
  group: string | null;
};

export type MenuGroup = {
  handle: string;
  label: string;
  labelEn: string;
  href: string;
  children: { handle: string; label: string; labelEn: string; href: string }[];
};

/** Shopify product-image CDN. */
const P = ${q(SHOP_CDN)};
/** Theme/marketing asset CDN (banners, tiles, brand logos). */
const F = ${q(FILE_CDN)};

export const SITE = {
  name: 'Demo Pharmacy',
  nameAr: 'صيدلية ديمو',
  url: 'https://mavis-demo.pages.dev',
  tagline: 'صيدليتك أونلاين — نسخة ديمو للعرض فقط',
  email: 'mohamedmavis79@gmail.com',
  emailDisplay: 'mohamedmavis79@gmail.com',
  whatsapp: 'https://wa.me/+201017790091',
  whatsappLabel: '+20 101 779 0091 (ديمو)',
  phone: '15805 (ديمو)',
  phoneTel: '15805',
  address: 'الفلكي — الإسكندرية (عنوان ديمو)',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/pharmaciesnour/?locale=ar_AR' },
    { label: 'Instagram', href: 'https://www.instagram.com/nourpharmacies/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@nourpharmacies?lang=da' },
  ],
};

export const DEVELOPER = {
  name: 'MohamedMaviS',
  fullName: 'Mohamed Mavi S',
  role: 'AI Content Creator & Web Developer',
  location: 'Cairo, Egypt',
  website: 'https://mohamedmavis.com/',
  email: 'mohamedmavis79@gmail.com',
  tagline: "I don't just create content. I craft experiences.",
  socials: [
    { label: 'Website', href: 'https://mohamedmavis.com/', kind: 'website' as const, color: '#C4301C' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/mohamedmavis/', kind: 'linkedin' as const, color: '#0A66C2' },
    { label: 'Behance', href: 'https://behance.net/MohamedMaviS1', kind: 'behance' as const, color: '#1769FF' },
    { label: 'Instagram', href: 'https://instagram.com/mohamedmavis/', kind: 'instagram' as const, color: '#E4405F' },
    { label: 'TikTok', href: 'https://tiktok.com/@mohamedmavis', kind: 'tiktok' as const, color: '#111827' },
    { label: 'Facebook', href: 'https://facebook.com/MohamedMaviS/', kind: 'facebook' as const, color: '#1877F2' },
  ],
};

// ---------------------------------------------------------------- navigation

export const MENU_TREE: MenuGroup[] = [
${MENU.map((g) => `  {
    handle: ${q(g.h)}, label: ${q(g.ar)}, labelEn: ${q(g.en)}, href: '/collections/${g.h}',
    children: [
${g.kids.map(([kh, ken, kar]) => `      { handle: ${q(kh)}, label: ${q(kar)}, labelEn: ${q(ken)}, href: '/collections/${kh}' },`).join('\n')}
    ],
  },`).join('\n')}
];

// ------------------------------------------------------------------ homepage

export const HERO_SLIDES: { desktop: string; mobile: string; href: string }[] = [
${HERO.map((s, i) => `  { desktop: ${q(s.desktop)}, mobile: ${q(s.mobile)}, href: ${q(safeHref(s.href, 'hero#' + i))} },`).join('\n')}
];

/** The 10 tile categories on the live homepage, with their real tile art. */
export const CATEGORY_TILES = [
${TILES.map(([h, en, ar, f]) => `  { handle: ${q(h)}, label: ${q(ar)}, labelEn: ${q(en)}, image: F + ${q(f)}, href: ${q(safeHref('/collections/' + h, 'tile ' + h))} },`).join('\n')}
];

/** "Exclusive Offers" portrait gallery. */
export const EXCLUSIVE_OFFERS = [
${OFFERS.map(([h, t, f]) => `  { handle: ${q(h)}, title: ${q(t)}, image: F + ${q(f)}, href: ${q(safeHref('/collections/' + h, 'offer ' + h))} },`).join('\n')}
];

/** "Shop by brands" logo strip. */
export const BRAND_CHIPS = [
${BRANDS.map(([h, t, f]) => `  { handle: ${q(h)}, label: ${q(t)}, logo: F + ${q(f)}, href: ${q(safeHref('/collections/' + h, 'brand ' + h))} },`).join('\n')}
];

/** "Sunscreens Best Sellers" tabbed banner. */
export const SUNSCREEN_TABS = [
${SUN_TABS.map(([h, t, w, m]) => `  { handle: ${q(h)}, label: ${q(t)}, desktop: F + ${q(w)}, mobile: F + ${q(m)}, href: ${q(safeHref('/collections/' + h, 'sun ' + h))} },`).join('\n')}
];

/** La Roche-Posay collection tabs. */
export const LRP_TABS = [
${LRP_TABS.map(([h, en, ar, f]) => `  { handle: ${q(h)}, label: ${q(ar)}, labelEn: ${q(en)}, image: ${f ? 'F + ' + q(f) : 'null'}, href: ${q(safeHref('/collections/' + h, 'lrp ' + h))} },`).join('\n')}
];

/** One-off artwork for the editorial homepage sections (all verified 200 OK). */
export const SECTION_ART = {
  team: F + 'Gemini_Generated_Image_mvnhysmvnhysmvnh.png',
  prescription: F + 'ChatGPT_Image_May_31_2026_01_04_00_PM.png',
  momCare: F + 'happy-mother-and-baby-scaled-e1683560144487_78c4ad74-a2b7-4f91-ba83-e5e9f310f3f7.jpg',
  babyCare: F + 'Untitled_-_1_of_1_1600x_ec7ba835-0982-464b-822a-d72cf720a935.webp',
  moisturizersBadge: F + 'Gemini_Generated_Image_k0r8fgk0r8fgk0r8.png',
  sunCareBadge: F + 'Gemini_Generated_Image_ip92qiip92qiip92.png',
  hairVitaminsBadge: F + 'Gemini_Generated_Image_2idn942idn942idn.png',
  hairTreatmentBadge: F + 'Gemini_Generated_Image_4b4hf04b4hf04b4h.png',
  logo: F + 'Web_Logo_491a3f4a-df62-4232-93da-ef3391ae37be.png',
};

/** "Hair Care Essentials" pill row. */
export const HAIR_ESSENTIALS = [
  { handle: 'hair-vitamins', label: 'فيتامينات الشعر', labelEn: 'Hair Vitamins', href: '/collections/hair-vitamins' },
  { handle: 'hair-treatment', label: 'علاجات الشعر', labelEn: 'Hair Treatment', href: '/collections/hair-treatment' },
  { handle: 'hair-styling', label: 'تصفيف الشعر', labelEn: 'Hair Styling', href: '/collections/hair-styling' },
  { handle: 'hair-mask', label: 'ماسكات الشعر', labelEn: 'Hair Mask', href: '/collections/hair-mask' },
  { handle: 'baby-hair-care', label: 'شعر الأطفال', labelEn: 'Baby Hair Care', href: '/collections/baby-hair-care' },
];

export const QUICK_LINKS = [
  { label: 'من نحن', href: '/pages/about' },
  { label: 'الشروط والأحكام', href: '/pages/terms' },
  { label: 'سياسة الخصوصية', href: '/pages/privacy' },
  { label: 'سياسة الاسترجاع', href: '/pages/returns' },
  { label: 'سياسة الشحن', href: '/pages/shipping' },
  { label: 'فروعنا', href: '/pages/branchs' },
];

// --------------------------------------------------------------- collections

export const COLLECTIONS: Collection[] = [
${colRows.join('\n')}
];

// ------------------------------------------------------------------ products

type Row = [string, string, string, number, number, string, string];

const ROWS: Row[] = [
${rows.join('\n')}
];

export const PRODUCTS: Product[] = ROWS.map(([handle, title, brand, price, compareAt, image, cols]) => {
  const collections = cols.split('|');
  return {
    handle,
    title,
    brand,
    price,
    compareAt: compareAt || undefined,
    image: P + image,
    collection: collections[0],
    collections,
  };
});

const BY_HANDLE = new Map(PRODUCTS.map((p) => [p.handle, p]));
const BY_COLLECTION = new Map<string, Product[]>();
for (const p of PRODUCTS) {
  for (const c of p.collections) {
    const arr = BY_COLLECTION.get(c);
    if (arr) arr.push(p);
    else BY_COLLECTION.set(c, [p]);
  }
}
const COLLECTION_BY_HANDLE = new Map(COLLECTIONS.map((c) => [c.handle, c]));

// -------------------------------------------------------------------- lookups

export function getProductsByCollection(handle: string): Product[] {
  return BY_COLLECTION.get(handle) ?? [];
}

export function getProductByHandle(handle: string): Product | undefined {
  return BY_HANDLE.get(handle);
}

export function getCollection(handle: string): Collection | undefined {
  return COLLECTION_BY_HANDLE.get(handle);
}

export function getCollectionCount(handle: string): number {
  return getProductsByCollection(handle).length;
}

/** Tile art for a collection, falling back to its first product shot. */
export function getCategoryImage(handle: string): string {
  const c = COLLECTION_BY_HANDLE.get(handle);
  if (c?.banner) return c.banner;
  return getProductsByCollection(handle)[0]?.image ?? '';
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  const sameCollection = getProductsByCollection(product.collection).filter(
    (p) => p.handle !== product.handle,
  );
  const sameBrand = PRODUCTS.filter(
    (p) => p.brand === product.brand && p.handle !== product.handle,
  );
  const out: Product[] = [];
  const seen = new Set<string>();
  for (const p of [...sameBrand, ...sameCollection]) {
    if (seen.has(p.handle)) continue;
    seen.add(p.handle);
    out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}

/** Discount percentage, or 0 when the product is not on sale. */
export function getDiscount(p: Product): number {
  if (!p.compareAt || p.compareAt <= p.price) return 0;
  return Math.round(((p.compareAt - p.price) / p.compareAt) * 100);
}
`;

fs.writeFileSync(OUT, ts, 'utf8');
console.log('wrote', OUT, (ts.length / 1024).toFixed(1) + ' KB');
if (dead.length) console.log('demoted to /search (empty collection):\n  ' + dead.join('\n  '));
else console.log('all emitted collection links resolve');
