# Daily Dose — parity notes

Template: the base template in this repository's root, re-skinned and re-filled for Daily Dose.
Structure, layout, section order and interactions are unchanged. What changes is the theme
layer (colour, type, logo), the catalogue, the copy and the policy facts.

Source of every fact here: the Daily Dose store itself — `daily-dose-store.vercel.app`
(same deployment as `dailydosegroup.com`), English pages under `/en/`.

## Identity, sampled from the live store

| Token | Value | Where it came from |
| --- | --- | --- |
| brand-600 | `#2a28a0` | the store's own CSS variable, used for buttons |
| brand-500 / accent | `#3532c7` / `#7e8cff` | store CSS variables |
| brand-dark / darker | `#14123a` / `#090820` | store CSS variables; header and footer background |
| brand-50 / 100 | `#eef1fe` / `#dee3fd` | store CSS variables |
| ink | `#171717` | computed body colour |
| button | solid `#2a28a0`, white text, 8px radius | computed on the store's "Add to cart" |
| card | 12px radius | computed on the store's product card |
| display type | Cairo, 800 | the store's font stack |
| body type | IBM Plex Sans Arabic 400/500/700 | the store's font stack |
| logo | `/brand/dd-mark-white.png` | the store's own file, byte-identical |

## Content

| Section | Source | Note |
| --- | --- | --- |
| Announcement bar | store | "Free shipping over LE 3,000 · Cash on delivery coming soon" |
| Hero | store | slide 1 uses the store's own hero line; slides 2-4 are real products with their real prices |
| Category strip | store | 8 tiles, counts equal to the real category counts |
| Trust row | store | 100% authentic / Nationwide delivery / Special prices / WhatsApp support |
| Best sellers | store | the same 8 products in the same order as the store's Best sellers |
| In stock now | catalogue | 8 in-stock products |
| Shop by goal | store | Build muscle, Fat loss, Energy & performance, General health, Recovery |
| Bundles for less | store | the store's one bundle: Bulking packages, LE 2,650 instead of LE 3,225, save LE 575 |
| Why Daily Dose | store | the three pillars from the store's About page, plus the 14-day return fact |
| Our stores | store | the two published stores with their published addresses and phones |
| Footer | store | contact, hours, links, "cash on delivery coming soon" |

## Catalogue

- 102 products, all with real names, brands, categories, prices in EGP and product images.
- 16 categories with real counts: Creatine 21, Multivitamins 18, Whey protein 13, ISO protein 8,
  Omega3 6, Fat burner 5, Accessories 5, Mass gainers 5, L-Glutamine 4, Pre workout 4,
  Carbohydrates 3, L-carnitine 3, Amino acids 3, L-citrulline 2, Beta-Alanine 1, L-Arginine 1.
- 68 in stock, 34 out of stock, taken from each product page.
- Products with more than one flavour show "From" before the price, as the store does.

## Gaps, named

1. **No product descriptions.** The store publishes no written description for any product, only
   brand and category. The product page shows the facts the store does publish and says so instead
   of inventing copy.
2. **No sale or compare-at prices.** Nothing in the catalogue is discounted, so the base template
   template's discount surfaces (Hot deals, percentage badges, "on sale only") are gone. The bundle
   block carries the one real saving the store has.
3. **No privacy page.** The store has no `/en/privacy` (404), so this template has none either.
4. **Placeholder contact details in the source.** The store itself publishes store phone numbers
   like +20 100 000 0001 and the email hello@dailydose.example, and its shipping page says the
   numbers are placeholders to be set per brand. They are reproduced as published.
5. **Payment methods undecided.** The store's FAQ says methods are still being decided, so the
   footer says "cash on delivery coming soon" rather than showing payment marks.
6. **No reviews.** Every product shows 0 reviews on the store; no testimonial section is invented.
7. **Accounts.** The live store has its own account system; this template keeps the base template
   placeholder form and says it submits nothing.
