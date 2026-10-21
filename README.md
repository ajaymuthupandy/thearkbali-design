# The Ark Ubud Bali — site redesign

Next.js 15 (App Router) site for The Ark, a retreat venue in Penestanan, Ubud. Seven pages (Home, The Reason, Host, Calendar, Team, Gallery, Reviews), all statically generated. Calendar and The Reason regenerate daily so past dates drop off.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Images

Photos in `public/img` are WebP, already resized to the largest size each one is shown at (heroes 1600px, room viewer and wide tiles 1280px, everything else 1000px). `next/image` then serves each visitor a resized copy. `next.config.ts` limits the widths and caches them for 31 days, so Vercel's image optimisation stays small. Keep full-resolution originals out of this repo and add new photos in the same format and sizes.

## Deploy

Pushing to `main` deploys to Vercel (project `thearkbali-design`). Share links, canonical URLs and the sitemap use the project's production domain automatically. Set `NEXT_PUBLIC_SITE_URL` in Vercel to override it.
