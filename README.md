# Kigali Convention Centre — website

Editorial, hospitality-grade website for Kigali Convention Centre (KCC), Rwanda.

**Stack:** Next.js 16 (App Router, Turbopack, Cache Components) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · `next/image`.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

> If `next build` fails with a missing SWC binary on Windows, run `npm i --no-save @next/swc-win32-x64-msvc@16.4.6`.

## Structure

| Path | Purpose |
| --- | --- |
| `content/` | All editorial content and facts (CMS-ready, typed). `site.ts`, `venues.ts`, `events.ts`, `editorial.ts`, `hospitality.ts`, `media.ts` (image register). |
| `lib/content.ts` | Async data accessors — swap these for CMS queries without touching pages. |
| `lib/types.ts` | Content model types (each fact carries a verification level and source). |
| `app/` | Routes: home, about, venues (+ `[slug]`), host-an-event, events, hospitality, visit, gallery, news (+ fact-sheet), contact, credits, sitemap, robots, `api/inquiry`. |
| `components/` | UI primitives, decor (dome, imigongo, basket motifs), sections, forms, gallery. |
| `public/assets/` | Openly licensed photographs (see `content/media.ts` and `/credits`). |
| `docs/RESEARCH.md` | Research document: sources, verified facts, conflicts, items requiring confirmation, image gaps. |

## Configuration required before launch

| Variable / item | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph. Defaults to `https://kcc.example`. |
| `INQUIRY_WEBHOOK_URL` | Receives event inquiries and contact messages as JSON (`POST`). Without it, forms show an honest "not sent" state with a copy-to-clipboard summary. |
| `content/site.ts → contact` | Official phone numbers and emails per department are `null` until verified by KCC. |
| Photography | Interior venue photos, floor plans, guest rooms and leisure are labelled placeholders — see `docs/RESEARCH.md`. |
| Capacities marked *reported* | Confirm with the KCC events team, then set `status: "verified"`. |
