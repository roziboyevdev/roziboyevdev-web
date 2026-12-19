# roziboyevdev-web

Promotion website for **roziboyevdev**: mobile apps for Android & iOS, designed with Material 3 Expressive.

## Stack

- Next.js 16 (App Router, static export to `out/`)
- Tailwind CSS v4 with M3 colour tokens in `src/app/globals.css` (light + dark via `prefers-color-scheme`)
- [Motion](https://motion.dev) for springs, scroll-linked and pointer animations
- Google Sans Flex (self-hosted by `next/font`, `ROND` axis for the rounded look)

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
| --- | --- |
| Site text, links, contact email, apps list | `src/lib/site.ts` |
| M3 shape library + morphing (polar shapes, same point count) | `src/lib/shapes.ts` |
| Auto-morphing shape | `src/components/motion/MorphShape.tsx` |
| Page sections | `src/components/sections/*` |
| Favicon / Apple icon / OG image | `src/app/icon.png`, `apple-icon.png`, `opengraph-image.png` |
| Brand source files (logo, banners) | `logo/final/` |

## Deploy

The site is a **static export** (`output: "export"` in `next.config.ts`): `npm run build` writes plain files to `out/`.

Cloudflare Workers Builds (project `roziboyevdev-web`, domain roziboyevdev.com):

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` — uploads `out/` as static assets per `wrangler.jsonc`

Every push to `master` redeploys. Set `SITE_URL` at build time (e.g. `https://roziboyevdev.com`) so Open Graph links are absolute.
To show the email button in the contact section, fill `contactEmail` in `src/lib/site.ts`.

## Performance notes

- Hero headline animates with pure CSS (paints before hydration).
- All motion uses `transform`/`opacity` or SVG path updates of one element; shapes pause when off-screen.
- `prefers-reduced-motion` turns morphing, parallax and CSS animations off.
