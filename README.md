# Elias Author Hero — integrated

No existing shadcn/Tailwind/TypeScript codebase was present in the workspace, so this is a fresh
Next.js (App Router) + TypeScript + Tailwind CSS v4 project with the shadcn structure:

- `components/ui/elias-author-hero.tsx` — the component (default shadcn UI path, `@/components/ui/...`)
- `app/page.tsx` — demo usage with the original Elias Monroe props
- `app/layout.tsx` — loads Inter (900), Figtree (300–600), IBM Plex Mono (400)
- `app/globals.css` — Tailwind v4 + shadcn theme tokens
- `components.json` — shadcn config (`ui` alias = `@/components/ui`)
- `lib/utils.ts` — shadcn `cn()` helper

Why `components/ui`: shadcn's CLI and aliases expect UI primitives there, so
`npx shadcn@latest add button` etc. land beside this component and imports stay `@/components/ui/*`.

## Run

```bash
npm install
npm run dev
```

Dependencies installed: `motion`, `lucide-react` (component), plus `next`, `react`,
`react-dom`, `clsx`, `tailwind-merge`; dev: `typescript`, `@types/*`, `tailwindcss`,
`@tailwindcss/postcss`.

## From scratch (equivalent setup)

```bash
npx create-next-app@latest my-app --ts --tailwind --app --eslint
cd my-app
npx shadcn@latest init
npm install motion lucide-react
# copy elias-author-hero.tsx into components/ui/
```

## Notes

- The component is a client component (`'use client'`); no context provider is needed —
  it creates its own internal context. All content is passed via props (see `EliasProps`).
- Portrait: the demo's embedded cut-out was not copied. Add a transparent, waist-cropped
  image at `public/portrait.webp` and uncomment the `portrait` prop in `app/page.tsx`.
  A normal rectangular stock photo will not match the cut-out composition.
- Responsive: wide landscape (≥1024px, ≥5/4) gets the full composition with ink spotlight
  and custom cursor; smaller screens stack figure → intro → letter → book → socials.
  `prefers-reduced-motion` disables the splash and entrance motion.
