# Kerith Paul Perla — AI Engineer Portfolio

Next.js 16 (App Router) · TypeScript · Framer Motion · Lenis · Canvas 2D.
Design direction: **"Latent Space Editorial"** — ink `#0A0A0B`, bone `#EDE9E3` and a single signal accent `#FF4F1A`, with a light "paper" theme. Geist / Geist Mono / Instrument Serif.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live
| Path | What it is |
|---|---|
| `lib/site.ts` | **All content** — profile, projects, experience, skills. Edit here, not in pages. |
| `lib/rag.ts` | In-browser BM25 retriever powering "Ask my résumé" (indexes `lib/site.ts`). |
| `lib/runtime.ts` | Boot state, Lenis instance, media hooks, easings. |
| `components/shell/` | Preloader, header + HUD, ⌘K palette, curtain page transitions, cursor, footer, smooth scroll. |
| `components/fx/` | Latent-space hero canvas, ASCII portrait, split-text reveal, scramble, scroll-scrubbed words, velocity marquee, magnetic, pipeline diagram. |
| `components/sections/` | Hero, project list, pinned capabilities, Ask-my-résumé, page hero, timeline, contact form. |
| `app/globals.css` | Design tokens (both themes) and all component styles. |
| `public/resume.pdf`, `public/images/kerith.png` | Résumé (v3.2) and portrait. |

## Interactions
- First-visit boot preloader (skipped for the rest of the session).
- Hero canvas: ~700 points in 7 clusters on a rotating sphere; the cursor is a query vector linked to its k=6 nearest neighbours.
- ASCII portrait with a lens that reveals the photo (tap on touch).
- Curtain transitions on internal links; use `navigate(href)` from `components/shell/page-transition.tsx` for programmatic navigation.
- ⌘K / Ctrl+K command palette; light/dark toggle (saved to `localStorage`).
- Respects `prefers-reduced-motion` (no Lenis, static canvas, no reveals).

## Before deploying
1. Set `NEXT_PUBLIC_SITE_URL` to the production domain (used for metadata / Open Graph).
2. Keep content factual: every claim in `lib/site.ts` comes from the résumé. Don't add metrics that weren't measured.
3. `/writing` exists but is not in the navigation (and is `noindex`) until the first article is published.

## Deploy to Vercel
Import the repository into Vercel, keep the default Next.js settings, add `NEXT_PUBLIC_SITE_URL`, deploy.
