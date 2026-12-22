# Emma in Eden

Next.js (App Router) links page and shop for `emmaineden.com`, built from `design/pages.html`, `docs/design-handoff.md`, `docs/site-copy.md`, and `docs/brand-voice.md`.

## Repository Structure

```text
emma-in-eden-site/
├── design/                         # Reference mock-ups and design HTML
├── docs/                           # Brand voice, site copy, design handoff
├── public/
│   ├── logo-eie.svg                # Extracted eie tulip logo
│   └── images/
│       ├── products/               # Transparent cut-out product images
│       └── videos/                 # Tall close-up video cover screenshots
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── go/[id]/route.ts    # Safe affiliate redirect + click hook
    │   │   ├── health/route.ts     # Health check
    │   │   ├── products/           # GET /api/products, /api/products/[id]
    │   │   └── videos/             # GET /api/videos, /api/videos/[slug]
    │   ├── disclosure/page.tsx     # /disclosure
    │   ├── shop/page.tsx           # /shop
    │   ├── videos/
    │   │   ├── page.tsx            # /videos
    │   │   └── [video-name]/page.tsx # /videos/[video-name]
    │   ├── globals.css             # Sanzo Wada 271 tokens & motion styles
    │   ├── layout.tsx              # Playfair Display & Unbounded fonts
    │   ├── not-found.tsx           # 404 page
    │   └── page.tsx                # / links landing page
    ├── components/ui/
    │   ├── BrandLogo.tsx
    │   ├── ProductPick.tsx
    │   ├── SideMenu.tsx
    │   └── VideoCover.tsx
    ├── lib/
    │   ├── repositories/
    │   │   └── catalog-repository.ts # Async data layer (swap store here)
    │   ├── api-response.ts
    │   ├── catalog.ts              # Local videos & products source
    │   ├── click-tracker.ts        # Privacy-safe outbound click hook
    │   ├── site.ts                 # Site copy, email, social links
    │   └── validation.ts           # Category, URL, and payload validators
    └── types/
        └── index.ts
```

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production server
- `npm run lint` - run ESLint
