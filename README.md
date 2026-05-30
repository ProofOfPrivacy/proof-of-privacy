# Proof. — Starknet Accelerator

Next.js site for the **Proof.** accelerator brand and its first cohort, **Proof of Privacy**.

- `/` — Proof master brand (Direction 1: black + cream + mint ripple + coral accent)
- `/privacy` — Proof of Privacy, Cohort 1 (Direction 2: cream + light green + coral)

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19, TypeScript 5
- Tailwind CSS 4
- Poppins (display) + JetBrains Mono (small caps/labels) via `next/font/google`

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, both routes prerender as static pages
npm run start    # serve the production build
```

## Brand tokens

Defined in `app/globals.css` as CSS variables. The page-level data-theme attribute switches the active palette:

- Default (root) → Proof master (dark)
- `data-theme="privacy"` → Proof of Privacy (light)

Tailwind utility names available: `bg-proof-black`, `bg-proof-cream`, `bg-proof-light-green`, `bg-proof-green`, `bg-proof-blue`, `text-proof-coral`, `bg-bg`, `text-fg`, `border-border`, `text-muted`, `bg-surface`.

## Where to drop assets

| Type | Path | Naming |
|---|---|---|
| VC / partner logos | `public/partners/` | `<slug>.png` matching the slugs in `lib/config.ts` (e.g. `animoca-ventures.png`). Missing logos fall back to the partner's name in Poppins, so the grid still looks intentional. |
| Founder photos (future) | `public/founders/` | `<slug>.jpg` — not wired into a section yet; reserved for a future "Meet our Founders" block on `/privacy`. |
| Favicon | `app/favicon.ico` | Replace the placeholder when the brand favicon is finalised. |

## The Airtable application form

The "Apply" CTA on both pages opens an external URL. Replace the placeholder in `lib/config.ts`:

```ts
export const APPLY_URL = "https://airtable.com/<your-form-url>";
export const APPLY_URL_PRIVACY = "https://airtable.com/<cohort-1-form-url>"; // optional
```

Or, without touching code, set environment variables before running:

```bash
NEXT_PUBLIC_APPLY_URL=https://airtable.com/...
NEXT_PUBLIC_APPLY_URL_PRIVACY=https://airtable.com/...
```

## Project structure

```
app/
  layout.tsx          Root layout, fonts, metadata
  page.tsx            "/" — Proof master (dark)
  privacy/page.tsx    "/privacy" — Proof of Privacy (light)
  globals.css         Tailwind import + brand tokens + ripple motif
components/
  Nav.tsx             Sticky nav, dark/light variants
  Footer.tsx          Site footer, dark/light variants
  Wordmark.tsx        "PROOF." inline wordmark with coral period
  Ripple.tsx          Mint ripple motif (hero block)
  PartnerGrid.tsx     Server component for the partner grid
  PartnerLogo.tsx     Client component with image fallback
lib/
  config.ts           Apply URL + PARTNERS list
public/
  partners/           Drop VC logo PNGs here
  founders/           Reserved for founder photos
```

## Brand notes

- **Wordmark**: PROOF in Poppins Black; the period is rendered in coral as the "source dot" of the ripple motif.
- **Ripple**: The dot → ripple → outward signal pattern is rendered as CSS/SVG (`components/Ripple.tsx`), so it scales cleanly across screen sizes.
- **Typography**: Poppins for display, weights 300–900. JetBrains Mono only for small mono labels (kickers, captions, footer).
- **Coral is the single accent.** Use sparingly — period dot, single CTA, one or two highlighted words. Never as a body colour.

## Deploy

Vercel-ready. Push to a Git remote and import as a Next.js project in Vercel; no extra config needed. Set `NEXT_PUBLIC_APPLY_URL` (and optionally `NEXT_PUBLIC_APPLY_URL_PRIVACY`) as environment variables in the Vercel project settings.

---

Internal — Starknet Foundation. External-facing content should be reviewed before publication.
