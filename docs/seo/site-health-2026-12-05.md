# Site health audit — 5 December 2026

## Public site checks

- All 123 sitemap content URLs returned HTTP 200 with one H1, one matching canonical and indexable metadata. No orphan sitemap pages or exact duplicate main-content hashes were found.
- Checked 70 additional internal URL destinations, 97 image URLs and 6,797 fragment-link occurrences. No broken internal destinations, undecodable images, missing anchor targets, duplicate HTML IDs or sampled text-encoding corruption were found.
- Ran 83 live browser page/viewport checks across 65 distinct routes: all 21 global broker reviews, all 30 calculator routes, principal libraries, selected country guides, articles and the two metals dashboards. Checks covered JavaScript errors, missing visible images, horizontal page overflow and invalid default numeric output on mobile, with representative desktop coverage.
- Mobile navigation, broker-finder completion/restart and lot-size calculation/zero-stop validation passed on the live site. No signup/affiliate destination was clicked.
- All 190 existing calculator mathematics tests passed. These are numerical regression checks, not evidence of real trading or broker-account testing.

## Fixed: stale metadata after a review scope change

A fresh global review document had the correct single canonical. However, changing the country through client routing intermittently retained the old global canonical beside the regional canonical. The issue reproduced in four of twelve isolated live browser runs; duplicates persisted after an additional six seconds. This is separate from the six historical Search Console duplicate-article reports and does not establish their cause.

Both review-country selectors now use document navigation. The entity-source scope links use ordinary anchors as well. This replaces the document's metadata and entity content together while preserving the existing URL helper, layout, text, source dates, affiliate rules and server eligibility guards.

The scope regression check now covers repeated changes between global, Seychelles and British Virgin Islands profiles, one matching canonical and description, country-specific titles, and returning through an entity-source link.

The production build, TypeScript compilation, ESLint and all 16 targeted navigation, indexing and affiliate regression tests passed before pushing the fix.

## Outstanding production configuration

`/api/metals/history` returned HTTP 200 with `status: "not-configured"` and no historical points for both XAU and XAG. The API route is dynamic with `Cache-Control: no-store`; this is the runtime configuration state, not a stale static error page. Quote and FX-reference endpoints returned data during the audit. Historical-chart availability must not be described as complete.

The server already accepts `GOLD_API_KEY` or the legacy `gold_api` variable. The active custom-domain deployment is the Vercel project **devin_forex** in the owner's team. Add the historical-data key to that project's **Production** environment, then redeploy. A variable saved only on the older **devinforex** project does not configure **devin_forex**. No secret value was requested, read or changed during this audit.

No new broad content rewrite, financial claim, publication approval or third-party rating was introduced. Detailed working results and screenshots remain in `/workspace/site-health-2026-12-05/` outside the public repository.
