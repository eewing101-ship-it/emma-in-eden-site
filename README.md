# Emma in Eden

Next.js (App Router) shopping site for `emma-in-eden-site`, built from `docs/site-copy.md` and `docs/brand-voice.md`.

## Routes

| Page | Path |
|---|---|
| Links (landing) | `/` |
| Shop by video | `/videos` |
| Products from one video | `/videos/[video-name]` |
| Shop all | `/shop` |
| Affiliate disclosure | `/disclosure` |
| Page not found | Any broken link (`src/app/not-found.tsx`) |
| Health check | `GET /api/health` |

## Where to Edit Content

- `src/lib/site.ts` - Site name, tagline, disclosures, email, TikTok/Instagram URLs, profile photo path, and copyright year.
- `src/lib/catalog.ts` - Videos and products arrays (newest videos are automatically ordered first).

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production server
- `npm run lint` - run ESLint
