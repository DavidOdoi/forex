# Country-aware broker strips — 5 December 2026

The owner requested compact broker strips after introductions and midway through articles, with broker logos, short descriptions and an **Open** CTA. Shared article, country-guide, review, calculator, metals, prop-firm, market-hours and chart-pattern templates now contain both placements. Library pages keep their existing single placement.

## Selection and links

- Detect approximate browsing country through Vercel's trusted country header. All 249 recognised country codes can be selected manually; a DEVIN FOREX country article is not required.
- Build candidates from the current reviewed broker catalogue. Existing country research supplies preferences where available; other countries use the catalogue and recorded restriction filters. Warning subjects AAFX Trading and zForex stay outside promotion. A review excludes its own broker from both strips.
- Use existing sourced registration links, or the evidenced official broker website when no standalone signup endpoint was verified. Visible buttons say **Open**. The accessible label distinguishes an account application from a website visit.
- Preserve regional destinations, including Kenya's Exness route, UK and Australian routes, and IC Markets' European website. EEA visitors are not sent to the recorded Saint Lucia FP Markets application. US and Canadian shortlists retain their relevant reviewed providers.
- Exness's owner-provided global partner URL is used only through the existing verified account-link resolver. It is labelled as an affiliate referral and uses `rel="sponsored nofollow noopener noreferrer"`. Other destinations remain ordinary official links.
- A broker's inclusion does not establish account acceptance, local licensing, funding permission or personal suitability. The eight existing guidance-only markets remain guidance-only; no new permission to fund offshore accounts is asserted. Dated destinations expire after 90 days without a new source check.

## Rendering, location and privacy

Initial static HTML shows broker identities and links to their reviews, with no country-specific account offer. **Open** links appear after country detection or manual selection; an unavailable location is never replaced with a guessed country. Network failure drops account offers while retaining research links.

Both placements share the country preference and an in-flight lookup/cache, so one page does not issue two location requests. A manual selection updates both and is remembered in the browser tab. The endpoint remains private/no-store and noindex. No GPS, external location service, raw IP storage or tracking cookie was introduced.

The full broker research catalogue stays on the server; the browser receives small selected summaries. Logo dimensions are defined. Account links open a new tab, retain keyboard focus outlines and have at least 44-pixel touch targets. Middle strips are inserted between article sections, outside calculator forms. Editorial introductions, Quick Answers, calculator formulas, FAQ/schema content and primary page canonicals remain intact. UI strips are excluded from review editorial word-count checks.

Commercial text on the affected metals, prop-firm and About pages now acknowledges separately labelled broker affiliate strips rather than incorrectly claiming no affiliate links exist anywhere on those pages.

## Verification

Production compilation/TypeScript, ESLint and 56 targeted tests passed. Checks cover all 249 country codes, unavailable-country handling, source expiry, country restrictions, affiliate/ordinary destinations, shared lookups and manual preferences, both placements across article templates, keyboard access, all 123 indexable sitemap destinations, all 29 exact calculator intro/Quick Answer replacements, responsive calculator pages at four widths, and 36 review routes under the 1,800-word limit (maximum 1,799). Signup and affiliate destinations were inspected as links; no signup was submitted or affiliate link clicked.

Production browser checks also passed: automatic detection used one shared request; both placements updated together; Uganda displayed three Open buttons with the correct Exness partner link/disclosure; France received reviewed brokers without a country article; the choice persisted between articles; India retained guidance without account buttons; and changing the strip's country left the article canonical unchanged. No browser JavaScript errors were recorded.

The prior API text-mark and action-label fields remain populated for older clients during deployment. The new strip uses the actual logos and a consistent Open label. Seven focused tests and a fresh production build/ESLint check passed after this compatibility addition.
