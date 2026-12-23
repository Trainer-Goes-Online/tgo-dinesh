# tgo-dinesh · PENDING

VSL funnel for Dinesh Vernekar (Diabetes Mukkt Bharat): ₹91 consultation into the
90-Day Diabetes & Weight Management Programme, with a one-time ₹497 add-on (4 guides)
on the checkout. Built by LAUNCH (VSL mode) on 2026-12-01 as a mirror of tgo-somya.
Copy sources (Atul's final, verbatim): `funnel-copy/01-landing.md`, `02-refund.md`,
`03-checkout.md`.

Surfaces: `/` landing · `/checkout` · `/book-a-call` · `/thank-you` ·
`/privacy` · `/terms` · `/refund` · one `SiteFooter` on every surface.

Nothing below is invented. Every open item is UNKNOWN until Atul or the client supplies it.

---

## 1 · Client facts (`lib/legal.ts`), DONE 2026-12-07

- Filled from Atul: entity and trading name "i Like Fitness", Belagavi address, +91 99869 92966, diabetesmukktbharat@gmail.com, jurisdiction Karnataka. `legalName` = Dinesh Vernekar, `effectiveDate` = 1 December 2026 (change to go-live date if different).
- Trading name equals the entity, so `TRADING_AS` is empty and no "trading as" line renders.
- Footer disclaimer is the house standard (client supplied none), with a diabetes medication line.

## 2 · Offer (`lib/offer.ts`, `lib/addons.ts`)

- Add-on price is `NEXT_PUBLIC_ADDON_GUIDES_RUPEES` (default 497). The server prices the basket from ids only.

## 3 · Booking

- [x] Cal.com link: `dineshvernekar/1-on-1-clarity-call` (2026-12-07).
- In Cal's dashboard leave the event type's own redirect EMPTY, or `Schedule` never fires and the buyer skips `/thank-you`.

## 4 · Brand

- Theme built from the logo (`assets-source/logo/`), only its three hexes: green `#0E6B38` = brand on light bands (eyebrows, ticks, icons, timer, announcement bar; also the Razorpay sheet and Cal accent), saffron `#F26728` = action (CTA fill, stars, accents on dark bands), black = dark bands, ink and CTA text. Headline accents are solid colours with a hierarchy: saffron = the result numbers, green = the health markers, bold ink = the timeframe; section-heading accents green. Accent stripes run saffron → green (flag order, never reversed). Type: Plus Jakarta Sans only (clinical, sans serif), self-hosted from app/fonts (latin + latin-ext for ₹); levels split by weight and tracking. Token block in `app/globals.css` only (`--dmb-*`).
- Logo derivatives in `public/brand/`: `dmb-logo.webp` (colour), `dmb-logo-white.webp`, `dmb-square.png` (Razorpay sheet image).

## 5 · Assets

All four Drive folders are mirrored in `assets-source/drive/` (gitignored); shipped WebP in `public/`. Bump `ASSET_V` in `app/_landing/asset-version.ts` on any swap.

- [x] B/A 1 to 8: `public/before-after/ba-01..08.webp` (720 square; faces already blurred by the client).
- [x] Reports 1 to 8: `public/reports/report-01..08.webp` (client's own before/after collages; report 2 is portrait).
- [x] Media: 3 distinct features (Sakal, Indian Express, Marathi "Fitness Funda"); the Drive's 4th file is a second crop of the Indian Express page. Row is 3-up.
- [x] Coach photo + checkout chip: no solo portrait in Drive, so `public/dinesh/dinesh-stage.webp` (speaking at an event) and a side-profile crop `dinesh-chip.webp`. Swap when a portrait arrives.
- [x] Video testimonials: 5 on Vimeo, wired in `Stories.tsx` (Anil's removed; Sushma, Seema, Nadeem, Deepak, Bhavesh), posters = Vimeo thumbnails in `public/video-testimonials/`.
- [x] `TrustRow.tsx` `AVATARS`: 3 face crops (Sushma, Nadeem, Bhavesh) from the video posters, the only unblurred faces.

## 6 · Copy / build flags (not edited, for Atul)

- Hero shows the small colour logo AND the "DIABETES MUKKT BHARAT" text line (the logo's lettering is unreadable at hero size). Delete `.sdp-hero-brand-name` in `Hero.tsx` if the line only meant "this is the logo".
- CTA ink is black on saffron (white on `#F26728` is 3.1:1). No hex was altered.
- Extra CTA lockups (after reports, Included, Guarantee, finale) kept from somya, label verbatim. The finale repeats the hero headline (the copy has no closing line).
- What's Included drops the copy's 1 to 6 numbering (one icon per card, house rule). Media features are a static 3-up row (no movement note in the copy; only 3 distinct features supplied).

- 2026-12-07: "You are currently" occupation select and the `qualified_form` Meta event both removed (Atul). The webhook still reads an `oc` order note for `Purchase`; it is always empty now.
- Pay button reads "Book My Consultation Now - ₹91" (hyphen, house rule, the copy has an en dash). With the add-on ticked it shows the basket, "- ₹588", as do the docked bar and the order-summary Total.
- 2026-12-07: Meta events switched to standard names per `funnel-commerce.md` §1 (Atul): `ViewContent`, `AddToCart` (checkout arrival), `InitiateCheckout` (pay tap), `Purchase` (webhook), `Schedule` (Cal booking). The somya custom names (`atc_event`, `ic_event`, `sales`, `call_booked`) are gone; any Meta custom conversion built on them will stop receiving events.
- Meta `InitiateCheckout` value is the ₹91 fee (set server-side); GA4 `add_payment_info` and both GA4 `purchase` copies carry the basket.

## 7 · Env (`.env.example` → `.env.local`)

14 vars, verified both directions: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_PRICE_RUPEES`, `NEXT_PUBLIC_ADDON_GUIDES_RUPEES`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `NEXT_PUBLIC_META_PIXEL_ID`, `META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN`, `META_CAPI_TEST_EVENT_CODE`, `NEXT_PUBLIC_GA4_ID`, `GA4_API_SECRET`, `NEXT_PUBLIC_CLARITY_ID`, `PABBLY_WEBHOOK_URL`. 2026-12-07 `.env.local` has `GA4_API_SECRET` and `NEXT_PUBLIC_CLARITY_ID`; `NEXT_PUBLIC_GA4_ID=GTM-WN6TVFD7` (Analytics loads gtm.js for GTM- ids). Server-side GA4 purchase stays off until a `G-` measurement ID is supplied (Measurement Protocol only takes G-). Still needed: Razorpay, Meta, Pabbly, domain.

## 8 · To go live

1. `npm install`, then `npx tsc --noEmit --incremental false` and `npm run build` (none run by LAUNCH).
2. Domain: apex as Vercel's primary, then `curl -sS -o /dev/null -D - https://<domain> | grep -iE '^HTTP/|^location:'`; `NEXT_PUBLIC_SITE_URL` = the host returning 200, no trailing slash.
3. Fill `.env.local` and Vercel env.
4. Razorpay → Settings → Webhooks: register `https://<domain>/api/razorpay/webhook` for `payment.captured`; its secret is `RAZORPAY_WEBHOOK_SECRET` (not the API keys). The webhook only acts on `notes.kind = 'dinesh_start'` and returns 200 for anything else.
5. Meta: test purchase with `META_CAPI_TEST_EVENT_CODE`, check `Purchase` (and `Schedule` after a test booking) in Test Events, then **delete the test code**. Optimise on the standard `Purchase` event directly (set `Purchase` and `Schedule` as AEM priority events); no custom conversion needed.
6. Pabbly: POST a sample with `is_test: true` (include `addons: "guides"`, `bundle: "base_guides"`), map every column, then one with `is_test: false`.
7. GA4 + Clarity ids into env (Clarity script id is `ms-clarity`).
8. Clear every `[TODO]` in §1 to §3.
9. Two real payments end to end: ₹91 alone and ₹91 + ₹497 add-on: checkout → Razorpay → `/book-a-call` → Cal → `/thank-you`.
