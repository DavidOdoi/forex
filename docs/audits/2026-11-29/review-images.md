# Review images — 29 November 2026

All 21 selected main broker reviews now have a broker-specific editorial image beside the Quick Answer. The existing Exness, Pepperstone, Fusion Markets and eToro assets are retained; 17 images were added in two batches. Archived Afterprime and ADSS assets remain available to their existing evidence scopes.

Images come from official broker/platform pages, with one deliberate exception: the warning-led AAFX Trading review shows an excerpt of the CFTC RED List record. Its caption credits the CFTC and preserves the regulator's limitation that listing does not establish a legal violation. No broker account was opened or tested, and no image was generated.

Each image is stored locally as WebP, has explicit natural dimensions, descriptive alt text, an official source credit and a full-size link. Product images have not been cropped, retouched or upscaled. The CFTC image is a browser screenshot of the article heading, entity details, warning and limitation paragraph. OANDA and Trading.com previews are explicitly identified as US product illustrations; these images do not establish regional eligibility.

Source URLs, retrieval times, redirects, dimensions and original/local hashes are recorded in:

- `docs/research/review-images-2026-11-29-batch-1.json`
- `docs/research/review-images-2026-11-29-batch-2.json`

The shared renderer supports a publisher credit and caption override for regulatory records. The opening's alternative-broker card stacks its heading and button to avoid overlap in the narrower image layout. Affiliate destinations, editorial copy and broker data are unchanged.

Validation completed before the final batch was pushed:

- Production webpack build, ESLint and TypeScript check passed.
- All 23 registered image files decode and match their declared dimensions.
- Eight Playwright tests passed (`review-rollout.spec.ts` and `exness-affiliate.spec.ts`). They cover all 21 selected reviews, image loading without JavaScript, publisher credits, image alt text and source links, 320/390/1440-pixel layouts, warning-card spacing, existing calculator behavior and Exness affiliate destinations/disclosures.
- Desktop openings and a mobile opening were inspected visually; the AAFX alternative-card layout was rechecked after its spacing fix.

The review-media evidence guard still restricts assets by broker, source publisher and editorial scope. Country-specific variants do not automatically inherit unrelated product images.
