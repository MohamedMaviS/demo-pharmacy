# صيدلية ديمو — Demo Pharmacy

A **static, non-commercial, educational demo** of an Arabic-first (RTL) pharmacy
storefront built with **Next.js 14 (App Router)**. The UI is a faithful clone of the
current [nourpharmacies.com](https://nourpharmacies.com) design — same palette,
section order, mega-menu tree and card anatomy — rendered in Arabic RTL instead of
the original's English LTR chrome. **Not affiliated with any real pharmacy.** No
backend, no database: the cart lives in React Context, persisted to `localStorage`.

🔗 **Live demo:** https://mavis-demo.pages.dev

> Demo only. Every form (login, newsletter, checkout, prescription…) just surfaces a
> friendly toast — no data is sent anywhere.

## Stack

- **Next.js 14** (App Router, TypeScript, `output: 'export'` — fully static)
- **Tailwind CSS** with a CSS-variable token system mirroring the live theme
- **Framer Motion** (carousels, reveals, `prefers-reduced-motion` aware)
- **Poppins** (display + Latin/numerals) + **IBM Plex Sans Arabic** (body) via `next/font`
- **lucide-react** icons · **sonner** toasts · **@vercel/analytics**

## Run locally

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` writes a static export to `out/` — 1,400+ prerendered pages.

## Design system

Tokens are lifted verbatim from the live theme (see `DESIGN_BRIEF.md` for the full
extraction):

| Token | Value | Use |
|---|---|---|
| primary | `#C4301C` | sale prices, discount badges, accents |
| button | `#000000` on `#FFFFFF` | every primary action |
| page | `#FFFFFF` | background |
| subtext | `#666666` | muted copy |
| border | `#E5E5E5` | hairlines — cards are flat and bordered, not shadowed |
| field / soft | `#EDEDED` | inputs, image wells, logo tiles |
| progress | `#0D8756` | free-shipping progress |

## Catalog

`lib/data.ts` is **auto-generated** from the live store's public Shopify JSON —
1,278 real products with real images, prices and discounts across 135 collections,
plus the real hero banners, category tiles and brand logos. Treat
it as read-only; regenerate it with the pipeline in [scripts/](scripts/README.md)
rather than hand-editing.

Product `handle` is the SKU (e.g. `/products/27789`) because the source catalog's own
handles are Arabic slugs that percent-encode badly in a static export.

## Structure

```
app/
  layout.tsx                     RTL shell, cart provider, global UI
  page.tsx                       Home — 16 sections mirroring the live homepage
  collections/[handle]/          (SSG, 135)   products/[handle]/  (SSG, 1278)
  cart · checkout · account · search · prescription
  pages/about · terms · privacy · returns · shipping · branchs · careers
  faq · sitemap.ts · robots.ts · manifest.ts · not-found.tsx
components/   Header + MegaMenu · Footer · ProductCard · the 12 homepage sections
context/      CartContext (localStorage-backed)
lib/          data.ts (generated catalog) · imageLoader.js · utils.ts · icons.tsx
scripts/      catalog fetch + generate + image audit (see scripts/README.md)
```

## Notes

- Images load over HTTPS from the source CDNs via `next/image` `remotePatterns`.
  A custom loader (`lib/imageLoader.js`) maps each request to the CDN's own
  `?width=` resizer, so a 288px product card no longer downloads a 1000px
  original — the home page went from 11.5 MB of imagery to 3.6 MB.
- Hero and sunscreen banners use `<picture>` so the desktop and mobile crops are
  genuinely different downloads, not a hidden duplicate.
- Designed & built by **MohamedMaviS** — [mohamedmavis.com](https://mohamedmavis.com).

## Deploy

Cloudflare Pages, from the static export:

```bash
npx wrangler pages deploy out --project-name mavis-demo
```
