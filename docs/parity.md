# Power Fit Supplements — parity checklist

Source site: https://powerfitsupplements.com/ (Shopify, theme assets `t/20`, custom `pf-*` layer)
Clone: https://mohamed202179.github.io/power-fit-clone/

Every value below was read from the live site (its HTML, its theme CSS, its Shopify JSON endpoints) or from a screenshot of it at 1440 and 390.

## Design tokens (sampled)

| Token | Source value | Clone |
|---|---|---|
| Black | `#0b0b0b` | same |
| Yellow | `#fdc500` | same |
| Yellow deep | `#f0a800` | same |
| Red | `#df2c21` | same |
| Green / WhatsApp | `#1fae5b` / `#25d366` | same |
| Radius | `14px` | same |
| Easing | `cubic-bezier(.2,.8,.2,1)` | same |
| Display font | Oswald (700, uppercase) | same, self-hosted `pf-oswald-latin.woff2` |
| Body font | Cabin 400 / 600 | same, self-hosted `cabin_n4` / `cabin_n6` |
| Page width | `1800px`, `5rem` gutter | same (`--page-width`, `--pad`) |
| Header | black, sticky, logo + icons | same |

## Home page sections

| Section | Source | Clone | Note |
|---|---|---|---|
| Announcement bar | yellow marquee, "FREE SHIPPING ON ORDERS ABOVE 4000 EGP" | pass | clone also carries the store's other lines (subscribe 30%, inspect before you pay, 2-3 day delivery) |
| Header | burger + logo + search/account/cart, no inline nav | pass | burger opens the same panel; inline nav removed to match the source |
| Mega menu | categories + brands panel | pass | opens on hover and on click, closes after 220ms, includes a promo block |
| Hero slider | 4 slides, real copy and prices, tabs 01-04, arrows | pass | all four slides reproduce the live copy, prices, compare prices and "save" amounts, linked to the same products |
| Category strip | image tiles with product counts | pass | 8 tiles, each count equal to its collection's real product count (24 / 31 / 60 / 23 / 128 / 46 / 2 / 118) |
| Shop by goal | 4 tiles (Bulk up / Get shredded / Stay lean / Train harder) with copy | pass | copy taken from the live section; product shot sits on the right of each tile |
| On Sale Now | product rail with arrows | pass | rail scrolls with arrow buttons; cards carry the real discount badges |
| Marquee band | "FREE SHIPPING / BUNDLE & SAVE" | pass | |
| Hot deals | dark panel, "up to 38% off", SHOP DEALS | pass | percentage and CTA text taken from the live section |
| Bundle & Save | product rail | pass | bundles selected from products whose names contain a "+" stack |
| Second marquee band | "SUBSCRIBE GET 30% OFF" | pass | |
| Best Sellers | product grid | pass | 8 products, chosen from the live Best Sellers list |
| Testimonials | dark cards, star row, name and handle | partial | the live section server-renders one review (Ahmed S. on Dymatize ISO 100); the rest load from an app and could not be read, so they are not invented |
| Our stores | 3 cards: map button, city, address, Directions, WhatsApp | pass | Madinaty, Zagazig, Mansoura with the live addresses |
| Newsletter modal | "YOU ARE INVITED" | pass | same copy and layout, opens after 6s once per session |
| Footer | 4 columns + payment row + region/currency | pass | columns and links rebuilt; payment badges are text chips because the source renders SVG icons |
| WhatsApp float | green bubble, bottom-left | pass | uses the store's own number |
| Scroll reveal | sections fade up | pass | IntersectionObserver, disabled under reduced-motion |

## Catalogue and product data

| Item | Source | Clone |
|---|---|---|
| Products | 429 from `/products.json` (pages 1-2) | 429 in `assets/data/catalog.json` |
| Product images | Shopify CDN | downloaded, resized to 600px, stored locally under `assets/img/products/` |
| Descriptions | `body_html` | kept as published (all 429 have one) |
| Prices / compare prices | variant price + compare_at_price | same, formatted `LE 1,234` |
| Collections | 42 collections | the 20 the store surfaces in its menu, category strip and goal tiles are mapped with their real membership, fetched per collection from `/collections/<handle>/products.json`; `assets/js/collections.js` maps each product handle to a collection bitmask |

## Shop, product, search, cart

| Surface | Source | Clone | Note |
|---|---|---|---|
| Shop grid | collection pages with filters | pass | category facets use the store's real collection membership and its own counts (All 429, Bundle 24, Special offers 337, Whey 113, Isolate 27, Mass gainer 31, Creatine 60, Amino 46, Carbs 18, Pre-workout 23, Multi-vitamin 128, Test boosters 22, Fat-burners 26), matching the counts in the store's own menu; plus brand, price band and offers-only filters; sorts: featured, price, name, discount; 12 per page with pager |
| Product page | gallery, price, compare, description, add to cart, related | pass | driven by `?id=`; shows the real description HTML |
| Search | predictive search overlay + results page | pass | overlay searches the catalogue and hands off to `search.html?q=` |
| Cart | drawer + cart page, quantity steppers | pass | localStorage cart, drawer, cart page, live count and total in the header |
| Checkout | Shopify checkout | gap | the clone states plainly that no order is placed and no payment is taken |

## Content pages

| Page | Source | Clone | Note |
|---|---|---|---|
| About us | `/pages/about-us` | pass | the store's own text |
| Contact | `/pages/contact` (a Shopify form) | pass | real phone/WhatsApp and socials; the form is a visual placeholder |
| Our stores | home section | pass | three stores, same addresses, Directions + WhatsApp |
| Shipping | `/policies/shipping-policy` | pass | verbatim policy text |
| Returns | `/policies/refund-policy` | pass | verbatim policy text |
| Terms | `/policies/terms-of-service` | pass | verbatim policy text |
| Privacy | `/policies/privacy-policy` | pass | verbatim policy text |
| FAQs | none published | gap | written from the store's own shipping, returns and announcement facts; marked as such |
| 404 | theme 404 | pass | |

## Interactions and states

| Item | Clone |
|---|---|
| Hover / focus-visible / active on buttons, cards, links | pass (single state layer in `pf.css`) |
| Escape closes drawers, search, modal, mega menu | pass |
| Scrim click closes | pass |
| Sticky header | pass |
| Breakpoints 1440 / 1280 / 1024 / 768 / 390 | pass (grid 4→3→2, hero stacks, filters stack, store grid 3→2→1) |
| Slider timing | 6s autoplay, 600ms transform (clone); source autoplay interval could not be read from the theme JS |
| Marquee timing | 30-34s linear, pauses on hover |

## Gaps, named

1. **Testimonials**: only the one server-rendered review could be read; the other carousel cards load from an app and are omitted rather than invented.
2. **Brand logos and brand pages**: the store's brand row is a link list with product images; no logo files were available, so brands are a text facet in the shop filters.
3. **Accounts and checkout**: no customer accounts, no payments. The live store runs both on Shopify.
4. **Payment icons** are text badges, not the source SVGs.
5. **Hero artwork**: the source uses its own composited art with a textured "CREATINE/WHEY" backdrop; the clone composes the same layout from the product cutouts (background flood-filled out of the catalogue photo) plus a CSS outlined word, because the original art is not redistributed.
6. **Slider interval** on the source could not be read, so the clone uses 6s.
7. **FAQ page** has no source page; its answers restate the store's published shipping, returns and announcement facts.

Closed since the first pass: the collection filters now use the store's real collection membership and its own counts instead of keyword guesses on product names.
