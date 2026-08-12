# Redesign brief — match nourpharmacies.com

**Status: executed.** This is the spec the 2026-08-11 rebuild was carried out
against, kept as the record of what was cloned and why. Everything below was
extracted from the live HTML/CSS of `https://nourpharmacies.com` on that date —
it is the source of truth for the current design, so read it before changing
tokens, section order, or the menu tree.

**Language stays Arabic-first RTL** (`<html lang="ar" dir="rtl">`). Only the
*visual design* is being cloned, not the English copy. Product titles come from
the catalog and are already Arabic.

---

## 1. Design tokens (exact values from the live theme)

```
--color-background            #FFFFFF      page background (pure white, not off-white)
--color-secondary-background  #EDEDED      soft grey panels / image wells
--color-primary               #C4301C      brand red — sale prices, badges, accents
--color-text-heading          #000000      headings
--color-foreground            #000000      body text
--color-subtext               #666666      muted text
--color-border                #E5E5E5      hairline borders
--color-button                #000000      primary button background
--color-button-text           #FFFFFF      primary button text
--color-secondary-button      #EDEDED      secondary button background
--color-secondary-button-text #000000
--color-field                 #EDEDED      input background
--color-product-price-sale    #C4301C
--color-progress-bar          #0D8756      green (free-shipping progress)
```

Accent section backgrounds used by alternating "color schemes" on the live site:
`#F0F2FF`, `#1D349A` (deep blue), `#F4F691` (chartreuse), `#F5E2E2` (blush),
`#E0EFE4` (mint), `#DBE1FF` (periwinkle).

**Typography:** the live theme is Poppins for everything. Since the UI is
Arabic, use **Poppins for Latin/numerals + IBM Plex Sans Arabic for Arabic**
(already wired via `next/font`). Headings are Poppins-weight-600/700, tight
letter-spacing, **not** the current 800-weight condensed look.

**Shape language:**
- Buttons: fully rounded pills, black fill, white text.
- Cards: `border-radius: 10px`, 1px `#E5E5E5` border, **no drop shadow** at rest.
  The live theme is flat and bordered, not the current floating-shadow style.
- Hero slideshow wrapper: `border-radius: 60px 60px 0 0`.
- Section spacing is generous; content max-width ~1440px.

---

## 2. Page structure — homepage, in this exact order

Section names are the live Shopify section types; build the Arabic equivalent.

| # | Section | What it is | Data source in `lib/data.ts` |
|---|---------|-----------|------------------------------|
| 1 | `slideshow` | Full-bleed hero carousel, 22 slides, autoplay 6s, arrows + dots, desktop aspect-ratio **3.2**, mobile **1.0**, zoom-out motion on the active slide, wrapper radius `60px 60px 0 0` | `HERO_SLIDES` (`{desktop, mobile, href}`) |
| 2 | `collection_list_slider` | Horizontal strip of 10 category tiles with the real tile artwork + label under each | `CATEGORY_TILES` |
| 3 | `portrait_gallery` | Heading **"عروض حصرية"**; 10 tall portrait cards, horizontally scrollable, each links to a promo collection | `EXCLUSIVE_OFFERS` |
| 4 | `shop_by_brands` | Heading **"تسوّق حسب الماركة"**; 10 circular/rounded logo tiles on `#EDEDED` | `BRAND_CHIPS` |
| 5 | `collection_tabs` | La Roche-Posay block: brand heading, 3 tabs (واقيات الشمس / المرطبات / الغسولات), large lifestyle image beside a product grid, "تسوّق المجموعة" button | `LRP_TABS` + `getProductsByCollection` |
| 6 | `favorite_products` | Product carousel, no heading eyebrow — the "picked for you" row | `getProductsByCollection('trending')` |
| 7 | `featured_collection` | Heading **"المرطبات"** + "تسوّق الآن" link, product carousel | `moisturizers` |
| 8 | `banner_with_tabs` | Heading **"أفضل واقيات الشمس"**; 4 brand tabs (La Roche-Posay / Kolagra / Melatime / Bioderma) each swapping a full-width banner (separate desktop + mobile crops) | `SUNSCREEN_TABS` |
| 9 | `featured_collection` | Heading **"الحماية من الشمس"** + carousel | `sun-care` |
| 10 | `buttons_with_icon` | Heading **"أساسيات العناية بالشعر"**; row of 5 pill links | `HAIR_ESSENTIALS` |
| 11 | `featured_collection` | Heading **"فيتامينات الشعر"** + carousel | `hair-vitamins` |
| 12 | `featured_collection` | Heading **"علاجات الشعر"** + carousel | `hair-treatment` |
| 13 | `image_with_text` | "Meet Our Team" block: a vertically-animated marquee of the letters `GET EXPERT PHARMACY ADVICE -` down one side, portrait image, and copy — Arabic: **"فريقنا"** / **"العقول الطبية وراء صحتك"**, with two bullets: *رعاية قريبة منك وسهلة الوصول* and *خبرة موثوقة تعتمد عليها كل يوم* | static |
| 14 | `custom_content` | **"الأم والطفل"** — two side-by-side image cards (العناية بالأم / العناية بالطفل) with a "وفّر ١١٪" ribbon on the second | `mom-care`, `mom-baby-care` |
| 15 | `prescription_upload` | **"ارفع روشتتك"** — dark panel; the live art is a grey-gradient render with a cyan accent that fights the palette, so the sheet is drawn in markup instead. Copy *"سريع وآمن واحترافي. ارفع صورة الروشتة وفريق الصيادلة هيتولى الباقي."*, two feature chips (مراجعة صيدلي مرخّص / توصيل سريع للمنزل), "ابدأ الآن" CTA | static |
| ~~16~~ | ~~`video_testimonial_gallery`~~ | **Not shipped.** The live section plays customer videos of identifiable real people, owned by the real pharmacy — not ours to re-host on a demo. Built, then deliberately removed. | — |

---

## 3. Header

Live structure, top to bottom:

1. **Announcement bar** — thin, single rotating line.
2. **Main bar**: hamburger (mobile) · logo (right in RTL) · full-width search
   field with a submit button · **"ارفع روشتتك"** link · **"تسجيل الدخول / حساب جديد"** ·
   cart icon with count.
   - Search field is a rounded pill on `#EDEDED`, placeholder
     **"عن إيه بتدوّر؟"** (the live placeholder is "What are you looking for?").
3. **Nav row**: the 9 mega-menu groups **all visible, none truncated**, plus a
   **فروعنا** link on the far side. Hovering a group opens a full-width mega
   panel listing that group's children in columns.

The 9 groups and their children are already modelled exactly in `MENU_TREE`
(`lib/data.ts`). Render them from that — do not hand-write the list.

> The current header caps the nav at 8 items with an edge-fade and adds a "كل
> الأقسام" escape hatch. The live site shows all 9. Drop the cap and the fade.

---

## 4. Footer

Four columns + a bottom bar:

- **Join Our Newsletter** → **"اشترك في نشرتنا"**, email field + "اشتراك" button.
- **Policics** *(sic on the live site)* → **"السياسات"**: من نحن · الشروط والأحكام ·
  سياسة الخصوصية · سياسة الاسترجاع · سياسة الشحن · معلومات التواصل.
- **Contact Information** → **"معلومات التواصل"**: العنوان (الفلكي — الإسكندرية),
  البريد, الهاتف `15805`.
- **About** → socials: Facebook, Instagram, TikTok.
- Bottom bar: `© 2026, صيدلية ديمو` + payment logos.

Use `SITE`, `QUICK_LINKS` and `SITE.socials` from `lib/data.ts`.

---

## 5. Product card (this is the highest-traffic component — get it exact)

Live card, top to bottom:

- Square image well on `#FFFFFF` with a 1px `#E5E5E5` border, radius 10px.
- Discount badge **top-left**, e.g. `-60%`, white text on `#C4301C`, small pill.
- On hover: an **"أضف للسلة"** (Add To Cart) button slides up over the bottom of
  the image. On touch it is always visible.
- **Vendor/brand in uppercase**, small, `#666666`, above the title.
- Title: 2 lines max, `#000000`, regular weight — *not* bold.
- Price row: sale price in `#C4301C` **followed by** the struck-through
  `compareAt` in `#666666`. When not on sale, a single black price.
- Prices render as `LE 1,050.00` on the live site; keep the Arabic demo's
  existing `formatPrice` but match the same "currency then amount" order.

No wishlist heart, no quick-view eye, no rating stars on the card — the live
cards have none of these.

---

## 6. Features removed (the live site has none of them)

Delete the code, the routes, the providers, and every reference:

- **Dark mode** — `components/ThemeToggle.tsx`, `components/ThemeScript.tsx`,
  the `.dark` block in `app/globals.css`, `darkMode: 'class'` in
  `tailwind.config.ts`, and all `dark:` utility classes.
- **Wishlist** — `context/WishlistContext.tsx`, `app/wishlist/page.tsx`, the
  header heart, the card heart, the bottom-nav entry.
- **Quick View** — `context/QuickViewContext.tsx`,
  `components/QuickViewModal.tsx`, and its triggers.
- **Track order** — `app/track/page.tsx` and links to it.
- **Ask a pharmacist** — `app/ask-pharmacist/page.tsx` and links to it.

Keep everything else, including `/prescription`, `/pages/branchs`, `/account`,
`/cart`, `/checkout`, `/search`, `/faq`, and the policy pages — the live site
has equivalents for all of them.

After deleting, make sure `app/layout.tsx` no longer wraps the tree in the
removed providers and that `app/sitemap.ts` / `MobileBottomNav` / `Footer` no
longer link to removed routes.

---

## 7. Data layer — already rebuilt, do not regenerate

`lib/data.ts` was regenerated from the live Shopify catalog and is
**auto-generated**; treat it as read-only input. It exports:

| Export | Shape |
|---|---|
| `PRODUCTS` | 1275 real products — `{handle, title, brand, price, compareAt?, image, collection, collections}` |
| `COLLECTIONS` | 135 collections — `{handle, title, titleEn, banner, group}` |
| `MENU_TREE` | 9 groups × children, mirrors the live mega menu |
| `HERO_SLIDES` | 22 slides, `{desktop, mobile, href}` |
| `CATEGORY_TILES` | 10 tiles with real artwork |
| `EXCLUSIVE_OFFERS` | 10 portrait promos |
| `BRAND_CHIPS` | 10 brand logos |
| `SUNSCREEN_TABS` | 4 tabbed banners, desktop + mobile crops |
| `LRP_TABS` | 3 La Roche-Posay tabs |
| `HAIR_ESSENTIALS` | 5 pill links |
| `SECTION_ART` | one-off artwork: `team`, `momCare`, `babyCare`, the four section badges, `logo` |
| `QUICK_LINKS`, `SITE`, `DEVELOPER` | site chrome |
| helpers | `getProductsByCollection`, `getProductByHandle`, `getCollection`, `getCollectionCount`, `getCategoryImage`, `getRelatedProducts`, `getOnSaleProducts`, `getFeaturedProducts`, `getBrandsInCollection`, `getPriceRange`, `getDiscount` |

**Breaking changes from the old shape** — these three call sites currently fail
`tsc` and must be updated to the new data:

- `components/HeroBannerSlider.tsx` — slides no longer have `id`, `image`, `alt`;
  they now have `desktop`, `mobile`, `href`.
- `app/search/page.tsx:87` — `BRAND_CHIPS` entries have `logo`, not `image`.

Product `handle` is now the real SKU (numeric, e.g. `"27789"`), so product URLs
are `/products/27789`. That is deliberate: the live catalog's own handles are
Arabic slugs that percent-encode badly in a static export.

Every `href` inside `HERO_SLIDES`, `CATEGORY_TILES`, `EXCLUSIVE_OFFERS`,
`BRAND_CHIPS`, `SUNSCREEN_TABS` and `LRP_TABS` is guaranteed to resolve to a
collection page we actually generate — the generator demotes any link to an
empty collection to `/search`. Render `href` as given; do not reconstruct URLs
from `handle`, or you will reintroduce the dead links.

---

## 8. Constraints

- Next.js 14 App Router, `output: 'export'` — **no server-only APIs**, no
  `next/headers`, no route handlers, no ISR. Every route must prerender.
- Images: `next/image` through the custom loader in `lib/imageLoader.js`, which
  appends the CDN's `?width=` param so each viewport downloads only what it
  renders. Remote hosts are already
  allowlisted in `next.config.js` (`cdn.shopify.com`, `nourpharmacies.com`).
  Hero and banner images need `sizes` set, and above-the-fold hero slides need
  `priority`.
- Tailwind only — no new CSS-in-JS or component libraries. `framer-motion`,
  `lucide-react` and `sonner` are already dependencies and may be used.
- RTL: use logical properties / `ms-*` `me-*` `start-*` `end-*` rather than
  hard-coded left/right wherever direction matters.
- Accessibility: keep the skip link, keep visible focus rings (restyle the ring
  to `#C4301C`), keep 44px minimum touch targets, keep `aria-label`s.
- The build must pass `npx tsc --noEmit`, `npm run lint`, and `npm run build`
  with zero errors and zero warnings.
