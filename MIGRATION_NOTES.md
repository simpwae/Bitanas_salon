# Migration Notes — Bitana's single-file HTML → Next.js

Source: `~/workspace/projects/bitanas-solown-site/index.html` (1,745 lines, ~8 MB,
title "Bitana's — Bridal & Salon, Peshawar · Islamabad"). The original file was
not modified. Everything below was extracted from the source verbatim — no
content, prices, phone numbers or copy were invented.

Stack: Next.js 16.5.0 (App Router, Turbopack), React 19, TypeScript.
Scaffolded with create-next-app (`--ts --app --src-dir --no-tailwind --eslint`).
Per the scaffold's AGENTS.md, the Next 16 docs in `node_modules/next/dist/docs/`
were checked before writing code (notably: `next/image`'s `priority` prop is
deprecated in 16 — plain `<img>` is used throughout, which also keeps the
ported CSS selectors working exactly as written).

## What was mapped where

| Source | Next.js |
|---|---|
| `<head>` title + description meta | `metadata` export in `src/app/layout.tsx` (verbatim) |
| viewport meta + `color-scheme: light` | `viewport` export in `src/app/layout.tsx` |
| Google Fonts `<link>` (Archivo 600–900, Manrope 400–800, Noto Nastaliq Urdu 500/700) | Same `<link>` tags in the root layout `<head>` |
| `<style>` block (~41 KB) | Split by the source's own section comments into 19 files under `src/styles/` (base tokens, topbar, hero, scaffolding, looks, datelock, slotfinder, prices, ladder, builders, results, morning, artists, proof, faq, branches, final, pitch, stickybar), imported in source order by `src/app/globals.css`. CSS text is a verbatim port — no redesign. |
| `header.topbar` + `nav.mainnav` | `src/components/layout/TopBar.tsx` |
| Hero (photo, thumbs, price ribbon/chips, bookbar form, stats, marquee ribbon, filmstrip) | `src/components/hero/Hero.tsx` |
| `#looks` look board | `src/components/looks/Looks.tsx` + `src/data/looks.ts` |
| `#datelock` + slot finder | `src/components/datelock/DateLock.tsx` + `src/lib/booking.ts` |
| `#prices` (10 cards) | `src/components/prices/Prices.tsx` + `src/data/services.ts` (card meta) + branch-varying lines in `src/data/branches.ts` |
| `#ladder` | `src/components/ladder/Ladder.tsx` + `src/data/ladder.ts` |
| `#build` | `src/components/build/Build.tsx` + `buildItems()` in `src/data/booking.ts` |
| `#bundle` | `src/components/bundle/Bundle.tsx` + `bundleItems()` in `src/data/booking.ts` |
| `#results` before/after | `src/components/results/Results.tsx` |
| `#morning` timeline + promises | `src/components/morning/Morning.tsx` + `src/data/content.ts` |
| `#artists` | `src/components/artists/Artists.tsx` + `src/data/content.ts` |
| `#proof` | `src/components/proof/Proof.tsx` |
| `#faq` (`<details>` accordion, first item open) | `src/components/faq/Faq.tsx` + `src/data/content.ts` |
| `#branches` | `src/components/branches/Branches.tsx` |
| Final booking section (`updateFinal()` summary) | `src/components/final-booking/FinalBooking.tsx` |
| Pitch section ("What we found…") | Same component, rendered after the final CTA — see below |
| `footer` | `src/components/layout/Footer.tsx` |
| `nav.stickybar` | `src/components/layout/StickyBar.tsx` (outside `.shell`, as in the source) |
| JS `BR` branch object | `src/data/branches.ts` (typed) |
| JS `LOOKS`, `LADDER`, `slotData()`, `buildItems()`, `bundleItems()`, `EVENT_LABEL` | `src/data/looks.ts`, `src/data/ladder.ts`, `src/data/booking.ts` |
| JS `fmt`, `fmtDate`, `fmtTime` | `src/lib/format.ts` (verbatim) |
| JS `waLink` / `paintWa` | `src/lib/whatsapp.ts` + `src/components/Wa.tsx` (every `[data-wa]` link now computes its href from the active branch) |
| JS global `state` + `lastBuild` | `src/components/SiteContext.tsx` (React context). The source's `state.dlBranch` was always set equal to `state.branch` by `setBranch()`, so there is one `branch` value; Date Lock's branch buttons call the same setter, as in the source. |
| JS `renderBranch()` side effects | Each component derives its prices/text from the active branch in context — hero stamp/strips/chips, filmstrip prices, branch note, price-card prices and included-lines, dynamic card WhatsApp messages, call-button hrefs/labels, sticky-bar call link all follow the switch, as in the source. |

## Images — read this before assuming a mistake

The source contains **31 `data:image` references but only 10 unique photos**
(verified by MD5 of each base64 payload). The same files are reused across the
hero, filmstrip, look board, price cards and before/after section. All 10 were
extracted byte-for-byte to `public/images/`:

`hero-bride.jpg`, `before-no-makeup.jpg`, `after-occasion-makeup.jpg`,
`baraat-bride.jpg`, `nikkah-bride.jpg`, `mehndi-hands.jpg`, `hair-colour.jpg`,
`keratin-hair.jpg`, `nail-art.jpg`, `party-makeup.jpg` (1.7 MB total, vs ~8 MB
of repeated base64 in the source).

Every usage site references the same file the source used at that site —
checked per `<img>` tag / `LOOKS` entry, in document order. Consequences of the
source's own reuse, preserved faithfully (not "fixed"):

- The Walima look, Walima filmstrip tile and Walima price card use the same
  photo as the hero "After" thumb and the before/after "After" image
  (`after-occasion-makeup.jpg`).
- The Eid look uses the hero photo (`hero-bride.jpg`).
- The Hydra Facial & Lashes card uses the Party look photo (`party-makeup.jpg`),
  and the Nail Art card uses the nail-art photo also used in the filmstrip.

## "What we found on the current site" — what it is

It is a **visible section of the page**, not a comment, hidden block or script
artefact. In the source it is the last `<section>` before `</main>`, styled as
`.pitch`, tagged "For the Bitana's team · the pitch". It is a sales-pitch strip
addressed to the salon's owners about their *old* WordPress site (unsearchable
image-slide prices, no booking route, and an "Urgent" item claiming the current
site is flooded with casino spam). It has been ported faithfully, in the same
position with the same copy, as part of `FinalBooking.tsx`. **Decision for
Naqash/the client to make before launch:** this section speaks to the Bitana's
team, not to customers — if this Next.js version becomes the public site, this
section probably should be removed. It was not silently dropped.

## Behaviour preserved exactly (including quirks)

- `statusFor()` date availability is the source's deterministic hash of
  `date|event` (not a live feed) — ported verbatim to `src/lib/booking.ts`, so
  any date+event shows the same Open / Few left / Taken result as the original.
- Date Lock default date = today + 21 days; date input `min` = today (set on
  mount via ref — Next 16 prerendering forbids reading the current time during
  render, so the default is applied in an effect; the visible behaviour is the
  same).
- The past-date and empty-date states suppress the availability rows and the
  price breakdown, exactly as the source's `renderDl()` early-returns did.
- Build My Look defaults: Party makeup + Mehndi design selected
  (Peshawar total Rs. 5,700, 1 hr 45 min — matching the source's hard-coded
  final-summary defaults). Bundle defaults: Mehndi + Baraat-with-services +
  Walima, with the source's 10% (3 events) / 5% (2 events) bundle maths.
- Bundle Baraat options are mutually exclusive, as in the source's click handler.
- Marquee ribbon: the source duplicated the track's innerHTML in JS for a
  seamless loop; here the items are rendered twice in JSX — same result.
- The branch cards' two WhatsApp links are hard-coded URLs in the source
  (including the unencoded apostrophe in `Hi%20Bitana's…`); kept as-is.
- FAQ answers and branch "included" lines contain `<b>` markup in the source
  and are stored as HTML strings and rendered with `dangerouslySetInnerHTML` —
  content is static, authored data only.

## Gaps / things that could NOT be ported 1:1

1. **Dead CSS:** the source `<style>` ends with `.sheet` / `.sheet-card`
   "call sheet" styles, but no sheet markup or JS exists anywhere in the
   source — the feature was never finished. The styles are preserved in
   `src/styles/stickybar.css`; there is no component for it because there is
   nothing in the source to port.
2. **Hero form date:** the source's hero bookbar date input has no default and
   no `min`; kept that way.
3. **Lint:** `npm run lint` passes with 0 errors and 1 warning
   (`@next/next/no-page-custom-font`) for the Google Fonts `<link>` in the root
   layout — the link is in the App Router root layout and loads for the whole
   (single-page) app; the warning is a Pages-Router-oriented rule.
4. No other features were dropped. Every interactive element in the source —
   branch switcher, lookbook tabs, Date Lock (events, slots, availability,
   breakdown, lock result), slot finder, hair ladder, Build My Look, bundle
   builder, before/after slider, FAQ accordion, hero bookbar, sticky bar — is
   implemented and wired to the same WhatsApp message logic.

## Verification (run 2026-12-03)

- `npm install` ✓ · `npm run build` ✓ (static `/` route) · `npx tsc --noEmit` ✓ ·
  `npm run lint` ✓ (0 errors, 1 warning — see gap 3)
- `grep -rn "data:image" src/` → 0 matches (favicon `data:,` in metadata is the
  source's own empty icon).
- Spot-check, source vs new code — all present in both: `923709931504`,
  `923339950513`, `0370 993 1504`, `0333 995 0513`, Baraat 30000/35000,
  with-services 45000/50000, Walima 25000, Nikkah 20000, Mehndi 15000,
  `Rs. 15,000–32,000`, `Rs. 12,000–25,000`, `Rs. 18,000–35,000`,
  Zangal Market address, Embassy Gardens Plaza address, FAQ `Rs. 7,500`
  advance example, `10:30 am – 7:30 pm`, 4.8 rating. (19/19 checks passed.)
- Production server smoke test: all 12 section headings + pitch section render
  in the served HTML, WhatsApp links resolve to the Peshawar number by default,
  and extracted images serve with HTTP 200.
