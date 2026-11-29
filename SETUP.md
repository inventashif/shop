# Medusa shop — setup from another system

This repo is `inventashif/shop` (Medusa 2.22.7 DTC starter monorepo).
It contains both apps: `apps/backend` (Medusa) and `apps/storefront` (Next.js).
It is the repo behind the live store — do not confuse it with
`~/workspace/medusa`, which is the upstream Medusa source monorepo.

Live right now (2026-11-29, verified):
- Backend: https://hackerai-relay-kashif.centralindia.cloudapp.azure.com
  (Azure VM, systemd `medusa.service`, port 9001, Caddy in front)
- Storefront: https://shop-storefront-sigma.vercel.app/
- Payments: manual / test payment only — no Stripe / Adyen keys yet
- Catalogue: 50 demo products seeded; region is Europe (EUR default + USD),
  countries GB / DE / DK / SE / FR / ES / IT. No India / INR region yet.

## Prerequisites

- Node.js v22.22+
- pnpm v10.11.1 (`packageManager` field at repo root)
- PostgreSQL v15+
- Redis (backend needs `REDIS_URL`)

## 1. Clone and install

```bash
git clone https://github.com/inventashif/shop.git
cd shop
pnpm install
```

## 2. Backend

```bash
cp apps/backend/.env.template apps/backend/.env
```

Edit `apps/backend/.env` and set at minimum:

- `DATABASE_URL` — Postgres connection string, database must already exist
- `REDIS_URL` — e.g. `redis://localhost:6379`
- `JWT_SECRET`, `COOKIE_SECRET` — generate fresh secrets, never reuse another
  environment's values and never commit this file (it is gitignored)
- `STORE_CORS`, `ADMIN_CORS`, `AUTH_CORS` — must include the storefront URL
  you will actually use, e.g. `http://localhost:8000` locally, plus the
  deployed storefront URL in production

Then migrate + seed, create an admin, and start it:

```bash
cd apps/backend
pnpm medusa db:migrate   # runs migrations + initial-data seed (Europe region)
pnpm medusa user -e admin@example.com -p <choose-a-strong-password>
pnpm dev                  # backend on http://localhost:9000, admin at /app
```

Optional demo catalogue (50 products):

```bash
pnpm medusa exec ./src/scripts/seed-demo-products.ts
```

Get the publishable API key in the admin: Settings → Publishable API key.
You need it for the storefront in the next step.

Note on `medusa build`: it writes the admin to
`.medusa/server/public/admin`, but `medusa start` serves it from
`<backend>/public/admin`. After a build, copy
`.medusa/server/public` to `./public` at the backend root, or the admin
fails with "Could not find index.html".

## 3. Storefront

```bash
cp apps/storefront/.env.template apps/storefront/.env.local
```

Edit `apps/storefront/.env.local`:

- `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` — from the admin (above)
- `NEXT_PUBLIC_MEDUSA_BACKEND_URL` — e.g. `http://localhost:9000` locally,
  or the live backend URL for a deployed storefront
- `NEXT_PUBLIC_DEFAULT_REGION` — `dk` on the live store
- `NEXT_PUBLIC_BASE_URL` — the storefront's own public URL
- `NEXT_PUBLIC_STRIPE_KEY` / Adyen keys — only when a real payment
  provider is configured; leave empty for manual / test payment

```bash
cd apps/storefront
pnpm dev   # storefront on http://localhost:8000
```

Or from the repo root: `pnpm run dev` starts both apps (Turbo).

## 4. Production layout (as deployed)

- Backend runs on the Azure VM, not on Vercel. It is a systemd service
  (`medusa.service`, Restart=always), Postgres + Redis on the same VM.
  Admin password is only on the VM (`~/shop/.medusa-admin-pass.txt`,
  chmod 600) — it is not in this repo, in chat, or in memory.
- Storefront is deployed to Vercel from a standalone copy with env vars
  set in the Vercel project (`shop-storefront`): publishable key,
  backend URL, region `dk`. A redeploy from this repo's
  `apps/storefront` is equivalent, provided the same env vars are set.
- `systemctl start/restart medusa` over the sandbox SSH path can hang
  the session even though the action completes on the VM — probe the
  backend separately afterwards (`/health` should return 200).

## What is NOT in this repo

- `.env` / `.env.local` files, database credentials, JWT / cookie secrets,
  the Medusa admin password, Stripe / Adyen keys — all live only in the
  environment that uses them. Copy the `.env.template` files and fill
  them in per machine.
- `node_modules/`, `.medusa/`, `.next/`, `dist/` — build output, regenerated.
- Live database contents (products, orders, customers). A fresh clone
  gets the seed data from `db:migrate` (+ the optional demo-products
  script), not a copy of the production database.
