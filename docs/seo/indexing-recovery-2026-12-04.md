# Indexing recovery — 4 December 2026

## Evidence and scope

The owner supplied six Search Console Page Indexing exports covering 113 excluded URLs. Their charts end on 30 November; this audit checks the deployed site on 4 December. Search Console history and the current response are different observations. There is no authenticated Search Console integration in this workspace.

Before these changes, all 123 unique canonical content URLs in the production sitemap already returned HTTP 200, allowed indexing, and supplied one matching self-canonical. Their titles were unique, no exact duplicate main-content hashes were found, and every sitemap page had an incoming link from another sitemap page after normalizing equivalent query encoding. This does not measure every aspect of content quality or guarantee Google inclusion.

| Search Console reason | URLs | Current finding and action |
| --- | ---: | --- |
| Excluded by `noindex` | 9 | All examples were last crawled on 11 November, before the earlier site-wide indexing change. All nine are currently indexable. Request fresh inspection and validate the historical issue in Search Console. |
| Page with redirect | 3 | HTTP/non-www versions consolidate on HTTPS www. These aliases should stay excluded; their final destinations are the indexable pages. |
| Alternate page with proper canonical | 3 | Two article/tool destinations now return self-canonical HTTP 200 pages. The old profit-calculator route permanently redirects to its canonical calculator. Do not index the redirect alias separately. |
| Discovered, currently not indexed | 54 | Current pages are reachable and indexable. Exported `1970-01-01` crawl dates represent missing/placeholder dates, not evidence of an actual crawl then. Sitemap discovery and incoming links were verified. Google still decides when to crawl and index. |
| Crawled, currently not indexed | 38 | Current pages are indexable. Recorded crawls are from 11–28 November, before the 29 November review improvements. Re-inspection can show whether Google has fetched the current version. Technical eligibility does not establish an indexing entitlement. |
| Duplicate, Google chose another canonical | 6 | Current pages each have their own canonical. The old public Vercel host was serving indexable HTTP 200 copies; production alias redirects strengthen consolidation. The actual Google-selected canonicals were not supplied, so their precise cause remains unconfirmed. Do not merge the six distinct articles speculatively. |

## Changes

- Production `.vercel.app` aliases permanently redirect to the configured custom domain, preserving paths and query strings. Preview/development deployments keep their existing `noindex` behavior and remain available. A Vercel canonical origin is exempt to prevent redirect loops.
- Global broker links use `/reviews/{slug}` directly. Redundant `?country=Global` and empty-country review URLs return HTTP 308, preserving unrelated tracking parameters. Regional profiles keep their distinct URLs and facts; unsupported jurisdictions remain HTTP 404. Data endpoints are not redirected by this rule.
- Review navigation, canonical metadata and sitemap entries share the same query encoder. Spaces in regional scope values consistently use `+`.
- Review modification dates now reflect the actual substantive shared-template update of 29 November (commit `5ec99af`), or a later recorded broker update. Visible update dates and sitemap dates agree. Underlying source-check dates, approval status and testing claims are unchanged; dates are not reset to today to imply freshness.
- The retired-review response no longer incorrectly says the site contains only four broker reviews.

Robots permissions were already correct. Intentional exclusions remain for duplicate demonstration templates, JSON/API responses, retired profiles and non-production deployments. Crawl blocking is not used to conceal `noindex` or canonical instructions.

## Verification

- Production Webpack compilation and TypeScript checks.
- ESLint and whitespace checks.
- Targeted production-host, canonical, crawlability and Exness affiliate tests, including all 123 sitemap content URLs.
- Review word-cap verification: 36 global/regional/demo routes, maximum 1,799 words; no article rewrite was required.
- Browser scope navigation settles to one matching canonical after the route transition.
- Post-deployment checks must confirm old-host redirects, canonical production responses and the full sitemap inventory on the public site.

Raw customer Search Console exports and the URL-by-URL working report remain outside the public repository.

## Account actions after deployment

1. In Search Console → Sitemaps, submit or resubmit `https://www.devinforex.com/sitemap.xml`.
2. Inspect one former `noindex` example, run **Test live URL**, then use **Validate fix** on the historical `noindex` report when the live test confirms eligibility.
3. Request indexing for a small selection of priority canonical URLs, such as `/reviews/exness`, `/tools`, `/calculators/forex-lot-size-calculator` and `/insights/how-to-send-usdc`.
4. Revisit the reports after Google recrawls. Correct redirect/alternate exclusions do not need to reach zero. If the six different-canonical cases persist, obtain **Page indexing → Google-selected canonical** for an affected URL before choosing an additional remedy.

These account actions have not been performed by the coding agent. No indexing or ranking outcome is promised.
