# Rebrand patch — ready to apply (option 1: "Inventashif Store")

Prepared 2026-11-29 ~14:50 IST, research stage. NOT applied — the user was
asked to pick a name in the side chat ("Work on inventashif.tech") at
14:11 IST and has not picked yet. If he picks option 1, apply exactly this;
if he picks option 2 ("Inventashif Shop"), swap the name string only;
option 3 (keep name, colours/logo only) needs a different patch.

Verified against the files on disk 2026-11-29: every old string below was
read from the file named. Base: ~/workspace/shop-build/apps/storefront/src
(deployed copy ~/workspace/shop-storefront/src is identical for regions.ts /
products.ts; re-verify the files below match before applying, then sync +
push + redeploy per rebrand-plan.md).

## 1. Central name constant — one change covers JSON-LD / metadata consumers
File: `src/lib/util/site.ts`
- Old: `export const STORE_NAME = "Medusa Store"`
- New: `export const STORE_NAME = "Inventashif Store"`

Note: DEFAULT_COUNTRY_CODE already reads NEXT_PUBLIC_DEFAULT_REGION (set to
`in` in Vercel); no change needed there.

## 2. Hero (homepage)
File: `src/modules/home/components/hero/index.tsx`
- Old H1: `Ecommerce Starter Template`
- New H1: `Inventashif Store`
- Old H2: `Powered by Medusa and Next.js`
- New H2: `Budget picks under ₹500 — delivered across India. COD available.`
- Old button: `<a href="https://github.com/medusajs/dtc-starter" …>View on GitHub <Github /></a>`
- New button: link to `/in/store`, label `Shop now` (drop the Github import
  if it becomes unused).

## 3. Nav
File: `src/modules/layout/templates/nav/index.tsx` (~line 35)
- Old: `Medusa Store`
- New: `Inventashif Store`

## 4. Footer
File: `src/modules/layout/templates/footer/index.tsx`
- Old (~line 26): `Medusa Store`
- New: `Inventashif Store`
- Old (~line 208): `© {new Date().getFullYear()} Medusa Store. All rights reserved.`
- New: `© {new Date().getFullYear()} Inventashif Store. All rights reserved.`
- Old (~line 210): `<MedusaCTA />`
- New: remove it (or replace with a "Powered by inventashif" line). Also
  delete/repurpose `src/modules/layout/components/medusa-cta/index.tsx` and
  the logo mark in `src/modules/common/icons/medusa.tsx` (replace with a
  simple text/initial mark, or the user's logo if he sends one).

## 5. Side menu
File: `src/modules/layout/components/side-menu/index.tsx` (~line 134)
- Old: `© {new Date().getFullYear()} Medusa Store. All rights`
- New: `© {new Date().getFullYear()} Inventashif Store. All rights`

## 6. Page metadata
File: `src/app/layout.tsx` — has only `metadataBase`, no title/description
to change. Homepage title comes from the hero; no edit needed. (If a
title is added later: "Inventashif Store — Budget picks under ₹500".)

## After applying
1. Sync the changed files to ~/workspace/shop-storefront, push to GitHub
   (snapshot push, as with SETUP.md), redeploy via Vercel (inherits env,
   incl. NEXT_PUBLIC_DEFAULT_REGION=in).
2. Verify in a live browser (products render client-side via Algolia, so
   plain curl cannot confirm them): /in/store shows the 12 Meesho products
   with ₹ prices AND the header/footer say "Inventashif Store".
3. Only then post the ads from ~/workspace/shop-build/meesho-ads-2026-11-29.md.

## Shop-link status at preparation time (2026-11-29 ~14:40 IST)
- `https://shop.inventashif.tech/in/store` returns HTTP 200 (39.8 KB), twice
  incl. a cache-buster — the 404 the side chat saw at ~14:11 IST is gone.
- LIVE-BROWSER CHECK DONE 14:39–14:42 IST (read-only, no sign-in/cart):
  the page shell loads ("All products", sort controls, footer) but the
  product grid NEVER renders — grey skeleton placeholders only, after 30 s,
  a reload + 60 s more, an on-page search for "Keratin", and opening the
  Sweatshirts category. Zero product cards, names or prices; no ₹, $ or €
  anywhere; rendered text only 472 chars. Brand still "Medusa Store"
  (header + footer + "© 2026 Medusa Store. All rights reserved.").
- This does NOT prove the 12 products are absent from the backend catalogue
  (the side chat reported the Store API returning all 12 for the India
  region) — it proves a real visitor sees an empty store. Do NOT post the
  ads until the grid renders.
- Code lead for the fix: the store page is a client component loading
  products via Medusa InstantSearch against the backend `/store/search`
  endpoint (src/lib/search-client.ts). And `SEARCH_PRICE_CURRENCIES =
  ["eur", "usd"]` there — INR is NOT an indexed currency (backend
  src/search/product.ts `PRICE_CURRENCIES` must stay in sync), so even once
  search answers, ₹ pricing needs that list extended. First check: the
  /store/search response for the India region and whether the 12 products
  are in the search index at all.
