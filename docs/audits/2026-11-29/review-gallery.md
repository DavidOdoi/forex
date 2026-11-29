# Broker review gallery — 29 November 2026

Replaced the public `/reviews` directory's repeated text-heavy cards with a three-column review-cover gallery, following the supplied reference's layout. Covers use original HTML/CSS artwork: a teal dotted background, the review's documented year, broker name, broker logo and Devin Forex branding. Each cover and its visible title form a single crawlable review link. No competitor images, branding or article copy are reused.

The gallery includes all 21 selected reviews, search by broker/researched country, alphabetical sorting, clear empty results and a persistent A–Z index. It uses two columns on tablets and one on phones. The page has a white background and black body text. Repeated per-card status notices are replaced by a single research-method explanation. Country suggestions remain available in a collapsible panel after the introduction. Account eligibility, review findings, ratings and affiliate destinations are unchanged.

Twenty logos were retrieved from official broker sites, with provenance in `docs/research/review-gallery-logos-2026-11-29.json`. AAFX uses its plain text name because an official logo could not be retrieved. Combined logo assets total 54,460 bytes; the cover backgrounds require no separate image downloads. Decorative cover text/logos are hidden from assistive technology because the linked heading already names the review. All cards render without JavaScript; JavaScript adds search and sorting.

Validation: production webpack build, TypeScript compilation and ESLint passed. Three Playwright checks passed for all 21 server-rendered review links, logo loading, search/clearing/country matching/sorting and layouts at 320, 390, 768, 1024 and 1440 px. The layout check verifies that long broker names clear the cover's brand line. Desktop and phone layouts were also inspected visually. The phone cover width was corrected to prevent its minimum height from transferring into an oversized width through the aspect ratio.

The existing owner-only research preview still uses its original directory component.
