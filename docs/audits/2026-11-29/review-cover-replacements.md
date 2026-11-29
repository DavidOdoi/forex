# Review cover replacements — 29 November 2026

Replaced the platform previews on all 21 selected review pages with the same branded broker covers used in `/reviews`, as requested by the owner. The covers are browser exports of the existing gallery artwork, captured at 1200 × 630 and encoded as WebP. Each is below 31 KB. No new photo or competitor artwork was generated or reused.

The review image lookup keeps its existing broker, evidence-source and jurisdiction checks. Existing image scopes are preserved. The shared renderer now labels these as Devin Forex covers and links the broker logo to its official source where a logo is available. AAFX retains its plain-text name treatment. Regulatory notices, review copy, ratings, account buttons and affiliate destinations are unchanged.

Open Graph and Twitter images automatically use the replacement assets through the existing review metadata helper. The static downloadable Exness HTML was updated only in its image block and matching image references. Previous platform files remain available for existing historical links but are no longer selected as the main images for these reviews.

Provenance, capture details and file hashes are in `docs/research/review-covers-2026-11-29.json`; broker logo provenance is in `docs/research/review-gallery-logos-2026-11-29.json`.

Validation completed before pushing:

- Production webpack build (including TypeScript) and ESLint passed.
- All 21 exported covers decode at the declared 1200 × 630 dimensions.
- Nine review-rollout, affiliate and on-page SEO checks passed, covering all 21 review images, source/brand isolation, mobile layout, FAQ structure, image metadata and affiliate buttons.
- The standalone HTML check initially found its older static image. After replacing that block, the targeted standalone check passed, bringing all 10 relevant checks to passing.
- Desktop Exness, phone Exness and desktop AAFX openings were inspected visually.
