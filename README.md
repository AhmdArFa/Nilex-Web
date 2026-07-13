# NILEX.AI — Web (Next.js)

Marketing site + partner dashboard for NILEX.AI, built the same way as the
Flutter app: real, working code against a **mock data/auth layer**, so the
backend team can swap in live APIs later without touching any component.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** — design tokens in `src/app/globals.css` (`@theme inline`)
- **Recharts** — export volume/revenue area chart, crop-health pie chart
- **lucide-react** — icons
- **@fontsource** (Fraunces / Inter / IBM Plex Mono) — self-hosted fonts, no
  external font CDN calls at build or runtime

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Sign in at `/login` with:

- `ceo@nilex.ai` / `demo1234`
- `gov@nilex.ai` / `demo1234`

`npm run build` runs a full production build + type check — verified clean
before hand-off. `npx eslint .` is also clean.

## Structure

```
src/
├── app/
│   ├── page.tsx              # Marketing landing page
│   ├── login/page.tsx        # Mock-auth sign-in
│   ├── dashboard/
│   │   ├── layout.tsx        # Auth guard + sidebar shell
│   │   ├── page.tsx          # KPI cards + charts overview
│   │   ├── farmers/page.tsx  # Searchable farmers table
│   │   └── predictions/page.tsx
│   └── globals.css           # Design tokens (@theme inline)
├── components/                # Nav, ticker, stamp badge, KPI card
└── lib/
    ├── mock-data.ts           # All dummy data — field names mirror
    │                           the real backend schema (see the
    │                           Backend Architecture chapter) so this
    │                           file can be swapped for real fetch
    │                           calls without touching any component.
    └── auth.tsx                # Client-side mock auth (localStorage)
```

## Design system

Grounded in the export-manifest / citrus-crate world of the product rather
than a generic SaaS template:

- **Nile Teal** `#0b3d3a` — hero/dark sections
- **Papyrus** `#efe6d0` — paper-warm light surface
- **Citrus** `#e8823d` — signature accent (crate-orange, distinct from any
  default AI-generated palette)
- **Growth** `#1f6f5c` — secondary accent, success states
- Type: **Fraunces** (display), **Inter** (body), **IBM Plex Mono** (data /
  manifest-style labels — KPI figures, table headers, the ticker strip)
- Signature element: the rotated dashed-circle "AI-GRADED · EXPORT VERIFIED"
  stamp in the hero, echoing an export certificate seal.

## Swapping mock data for real APIs

Every screen reads through `src/lib/mock-data.ts` and `src/lib/auth.tsx`.
When the backend (see the Backend Architecture chapter) is ready:

1. Replace the exported arrays in `mock-data.ts` with `fetch`/API calls
   (e.g. React Server Components hitting `/api/v1/...`, or a client-side
   data-fetching library).
2. Replace `AuthProvider`'s `login`/`logout` with real `/auth/login` calls
   and swap `localStorage` for an httpOnly session cookie.
3. No page or component needs to change — they all consume the same
   shaped data (`Kpi`, `Farmer`, `PredictionRow`, etc.).

## Known scope limits (Future Work)

- Auth is mock-only (localStorage), matching the Flutter app's approach —
  not for production use as-is.
- Marketplace, FinTech/Credit, and Government-specific dashboard views are
  designed in the Analytics/Backend chapters but not yet built here.
- No test suite yet (see the Flutter chapter's testing strategy for the
  pattern this project should follow: unit tests for `mock-data`/`auth`,
  component tests for dashboard widgets).
