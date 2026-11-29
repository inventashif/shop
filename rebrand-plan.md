# Storefront rebrand plan (2026-11-29, awaiting user's name choice)

Current state: plain Medusa DTC starter template branding.
Options offered to the user 2026-11-29 14:00 IST:
1. "Inventashif Store — clean, budget picks under ₹500" (recommended default)
2. "Inventashif Shop"
3. Keep the Medusa-style name, only change colours and logo

## Files to change (all in apps/storefront/src)

| File | Now | Change to (option 1) |
|---|---|---|
| modules/home/components/hero/index.tsx | "Ecommerce Starter Template / Powered by Medusa and Next.js" + GitHub button | "Inventashif Store" / "Budget picks under ₹500 — delivered across India. COD available." + "Shop now" button to /in/store; remove GitHub link |
| modules/layout/templates/nav/index.tsx:35 | "Medusa Store" | Brand name |
| modules/layout/templates/footer/index.tsx:26,208 | "Medusa Store", "© {year} Medusa Store. All rights reserved." | Brand name |
| modules/layout/templates/footer/index.tsx:210 | `<MedusaCTA />` (Powered by Medusa) | Remove, or replace with "Powered by inventashif" |
| modules/layout/components/medusa-cta/index.tsx | Medusa CTA block | Delete or repurpose |
| modules/common/icons/medusa.tsx | Medusa logo mark in nav | Replace with a simple text/initial mark, or the user's logo if he sends one |
| app/layout.tsx | metadata title/description (check) | "Inventashif Store — Budget picks under ₹500" |

## Colours
Template uses Medusa UI tokens (ui-bg-base etc.). A light rebrand keeps the token system and only changes the hero + copy; a full colour change means editing tailwind.config.js theme tokens. Ask the user before a full palette change; default is copy + name only.

## Deploy after the change
- Code lives in the git repo inventashif/shop (apps/storefront). The deployed copy is ~/workspace/shop-storefront (Vercel project shop-storefront, prj_1hTWY8LlNRgVlYNn5OkgMFfrlNNT).
- After editing, sync files to ~/workspace/shop-storefront, push to GitHub (snapshot push via GitHub connector, as with SETUP.md), then redeploy via Vercel MCP create_deployment with the current deploymentId (redeploy inherits env vars incl. NEXT_PUBLIC_DEFAULT_REGION=in).
- Verify /in/store shows the new hero + name before telling the user it is live.
