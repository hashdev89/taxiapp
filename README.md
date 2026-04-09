# TaxiGo — standalone Next.js + Node

Single Next.js 15 app: **App Router UI** + **Route Handlers** (`src/server/handler.ts`) for the taxi API. No separate workspace packages.

## Setup

```bash
cd /Volumes/HashSSD/soft/taxiwebsitenew   # or your clone path
cp .env.example .env.local
# Edit .env.local: NEXT_PUBLIC_MAPBOX_TOKEN (pk.*) and MAPBOX_ACCESS_TOKEN (server; can be sk.* or same pk.* for dev)
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development (webpack)
- `npm run dev:turbo` — Turbopack (often faster)
- `npm run build` / `npm start` — production

## Features (same as monorepo TaxiGo)

- Home, **Book** (Mapbox map, fare, schedule, OTP), **Track ride**, **Rider** app, **Dashboard**
- API under `/api/*` (geocode, reverse, rides, riders, OTP, …)
- In-memory store (demo); replace with a database for production

## Env vars

| Variable | Where | Purpose |
|----------|--------|---------|
| `NEXT_PUBLIC_MAPBOX_TOKEN` | client | Map GL — must be `pk.*` |
| `MAPBOX_ACCESS_TOKEN` | server | Geocoding + Directions |
| `NEXT_PUBLIC_API_URL` | client | Leave empty for same-origin `/api` |
| `SHOW_OTP_IN_RESPONSE` | server | `1` = return demo OTP in JSON (dev only) |

## Deploy (e.g. Vercel)

- **Root directory:** project root (this folder)
- Set the same env vars in the dashboard
- Build: `npm run build`
